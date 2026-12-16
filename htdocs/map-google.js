// Reasonable defaults, will be overriden by server
var retention_time = 2 * 60 * 60 * 1000;
var call_retention_time = 15 * 60;
var max_calls = 5;

// Our Google Map
var map = null;

// Receiver location marker
var receiverMarker = null;

// Information bubble window
var infoWindow = null;

// Updates are queued here
var updateQueue = [];

// Web socket connection management, message processing
var mapManager = new MapManager();

var query = window.location.search.replace(/^\?/, '').split('&').map(function(v){
    var s = v.split('=');
    var r = {};
    r[s[0]] = s.slice(1).join('=');
    return r;
}).reduce(function(a, b){
    return a.assign(b);
});

var expectedCallsign = query.callsign? decodeURIComponent(query.callsign) : null;
var expectedLocator  = query.locator? query.locator : null;

// Get information bubble window
function getInfoWindow(name = null) {
    if (!infoWindow) {
        infoWindow = new google.maps.InfoWindow();
        google.maps.event.addListener(infoWindow, 'closeclick', function() {
            delete infoWindow.name;
        });
    }
    infoWindow.name = name;
    return infoWindow;
};

// Show information bubble for a locator
function showLocatorInfoWindow(locator, pos) {
    var iw = getInfoWindow(locator);

    iw.setContent(mapManager.lman.getInfoHTML(locator, pos, receiverMarker));
    iw.setPosition(pos);
    iw.open(map);
};

// Show information bubble for a marker
function showMarkerInfoWindow(name, pos) {
    var marker = mapManager.mman.find(name);
    var iw = getInfoWindow(name);

    iw.setContent(marker.getInfoHTML(name, receiverMarker));
    iw.open(map, marker);
};

// Show information bubble for the receiver location
function showReceiverInfoWindow(marker) {
    var iw = getInfoWindow();
    iw.setContent(
        '<h3>' + marker.config['receiver_name'] + '</h3>' +
        '<div>Receiver Location</div>'
    );
    iw.open(map, marker);
};

//
// GOOGLE-SPECIFIC MAP MANAGER METHODS
//

MapManager.prototype.setReceiverName = function(name) {
    if (receiverMarker) receiverMarker.setOptions({ title: name });
}

MapManager.prototype.removeReceiver = function() {
    if (receiverMarker) receiverMarker.setMap();
}

MapManager.prototype.initializeMap = function(receiver_gps, api_key, weather_key) {
    var receiverPos = { lat: receiver_gps.lat, lng: receiver_gps.lon };

    if (map) {
        receiverMarker.setOptions({
            map      : map,
            position : receiverPos,
            config   : this.config
        });
    } else {
        var self = this;

        // After Google Maps API loads...
        $.getScript("https://maps.googleapis.com/maps/api/js?key=" + api_key).done(function() {
            // Create a map instance
            map = new google.maps.Map($('.openwebrx-map')[0], {
                zoomControl:       true,
                cameraControl:     false,
                mapTypeControl:    true,
                scaleControl:      true,
                streetViewControl: true,
                rotateControl:     true,
                fullscreenControl: true,
                center : receiverPos,
                zoom   : 5,
            });

            // Load and initialize day-and-night overlay
            $.getScript("static/lib/nite-overlay.js").done(function() {
                nite.init(map);
                setInterval(function() { nite.refresh() }, 10000); // every 10s
            });

            // Load and initialize OWRX-specific map item managers
            $.getScript('static/lib/GoogleMaps.js').done(function() {
                // Process any accumulated updates
                self.processUpdates(updateQueue);
                updateQueue = [];
            });

            // Create map legend selectors
            var $legend = $(".openwebrx-map-legend");
            self.setupLegendFilters($legend);
            map.controls[google.maps.ControlPosition.LEFT_BOTTOM].push($legend[0]);

            // Create receiver marker
            if (!receiverMarker) {
                receiverMarker = new google.maps.Marker();
                receiverMarker.addListener('click', function() {
                    showReceiverInfoWindow(receiverMarker);
                });
            }

            // Set receiver marker position, name, etc.
            receiverMarker.setOptions({
                map      : map,
                position : receiverPos,
                title    : self.config['receiver_name'],
                config   : self.config
            });
        });
    }
};

MapManager.prototype.processUpdates = function(updates) {
    var self = this;

    if (typeof(GMarker) === 'undefined') {
        updateQueue = updateQueue.concat(updates);
        return;
    }

    updates.forEach(function(update) {
        // Process caller-callee updates
        if ('caller' in update) {
            var call = new GCall();
            call.create(update, map);
            self.cman.add(call);
            return;
        }

        // Process position updates
        switch (update.location.type) {
            case 'latlon':
                var marker = self.mman.find(update.callsign);

                // If new item, create a new marker for it
                if (!marker) {
                    switch(update.mode) {
                        case 'HFDL': case 'VDL2': case 'ADSB':
                        case 'ACARS': case 'UAT':
                            marker = new GAircraftMarker();
                            break;
                        case 'APRS': case 'AIS': case 'HDR': case 'SONDE': case 'Meshtastic':
                            marker = new GAprsMarker();
                            break;
                        case 'KiwiSDR': case 'WebSDR': case 'OpenWebRX':
                        case 'Stations': case 'Repeaters':
                            marker = new GFeatureMarker();
                            // If no symbol or color supplied, use defaults by type
                            if (!update.location.symbol) update.location.symbol = self.mman.getSymbol(update.mode);
                            if (!update.location.color)  update.location.color  = self.mman.getColor(update.mode);
                            break;
                        default:
                            marker = new GSimpleMarker();
                            break;
                    }

                    self.mman.add(update.callsign, marker);
                    marker.addListener('click', function() {
                        showMarkerInfoWindow(update.callsign, marker.position);
                    });
                }

                // Keep track of new marker types as they may change
                self.mman.addType(update.mode);

                // Update marker attributes and age
                marker.update(update);

                // Keep a simple position history for aircraft markers
                if (TRAIL_MODES.indexOf(update.mode) >= 0) {
                    self.updateTrail(update.callsign, marker, update.location);
                }

                // Assign marker to map
                marker.setMap(self.mman.isEnabled(update.mode)? map : null);

                // Apply marker options
                if (marker instanceof GFeatureMarker) {
                    marker.setMarkerOptions({
                        symbol : update.location.symbol,
                        color  : update.location.color
                    });
                } else if (update.location.symbol) {
                    marker.setMarkerOptions({
                        symbol : update.location.symbol,
                        course : update.location.course,
                        speed  : update.location.speed
                    });
                }

                if (expectedCallsign && expectedCallsign === update.callsign) {
                    map.panTo(marker.position);
                    showMarkerInfoWindow(update.callsign, marker.position);
                    expectedCallsign = false;
                }

                if (infoWindow && infoWindow.name && infoWindow.name === update.callsign) {
                    showMarkerInfoWindow(update.callsign, marker.position);
                }
            break;

            case 'locator':
                var rectangle = self.lman.find(update.location.locator);

                // If new item, create a new locator for it
                if (!rectangle) {
                    rectangle = new GLocator();
                    self.lman.add(update.location.locator, rectangle);
                    rectangle.rect.addListener('click', function() {
                        showLocatorInfoWindow(update.location.locator, rectangle.center);
                    });
                }

                // Update locator attributes, center, age
                self.lman.update(update.location.locator, update, map);

                if (expectedLocator && expectedLocator === update.location.locator) {
                    map.panTo(rectangle.center);
                    showLocatorInfoWindow(update.location.locator, rectangle.center);
                    expectedLocator = false;
                }

                if (infoWindow && infoWindow.locator && infoWindow.locator === update.location.locator) {
                    showLocatorInfoWindow(update.location.locator, rectangle.center);
                }
            break;
        }
    });
};

//
// Simple aircraft tracks: remember recent positions and draw a polyline
//
// Trail history lives in trailStore (keyed by callsign), NOT on the marker:
// the marker manager is cleared whenever the map websocket reconnects, so
// marker-attached history would silently vanish ("planes stay, lines gone").
// History is also mirrored to localStorage so a page reload keeps the lines.
//
var TRAIL_MODES = ['HFDL', 'VDL2', 'ADSB', 'ACARS', 'UAT'];
var TRAIL_MAX_POINTS = 24;
var TRAIL_MIN_STEP = 0.005; // degrees (~500 m): ignore repeated/near-identical reports
var TRAIL_STORE_KEY = 'openwebrx-map-trails';
var TRAIL_STORE_TTL = 4 * 3600 * 1000;
var TRAIL_JUMP_RESET = 1.0; // degrees: gap > ~110 km means a new leg, drop old points
var trailStore = {};        // callsign -> { pts: [[lat, lon], ...], line, last }

(function() {
    try {
        var saved = JSON.parse(localStorage.getItem(TRAIL_STORE_KEY) || '{}');
        var cutoff = Date.now() - TRAIL_STORE_TTL;
        for (var cs in saved) {
            if (saved[cs] && saved[cs].pts && saved[cs].pts.length && saved[cs].last > cutoff) {
                trailStore[cs] = {
                    pts: saved[cs].pts.slice(-TRAIL_MAX_POINTS),
                    last: saved[cs].last
                };
            }
        }
    } catch (e) { /* ignore broken storage */ }
})();

function saveTrails() {
    try {
        var out = {};
        for (var cs in trailStore) {
            out[cs] = { pts: trailStore[cs].pts, last: trailStore[cs].last };
        }
        localStorage.setItem(TRAIL_STORE_KEY, JSON.stringify(out));
    } catch (e) { /* storage unavailable */ }
}

// Periodically drop stale history and make sure every line is attached
// exactly when its marker is (self-heals after zoom/re-render oddities).
setInterval(function() {
    var cutoff = Date.now() - TRAIL_STORE_TTL;
    var changed = false;
    for (var cs in trailStore) {
        var tr = trailStore[cs];
        if (!tr.last || tr.last < cutoff) {
            if (tr.line) tr.line.setMap(null);
            delete trailStore[cs];
            changed = true;
        }
    }
    if (changed) saveTrails();

    var ms = mapManager.mman.markers;
    for (var id in ms) {
        var mk = ms[id];
        if (mk.trail && mk.trail.line) {
            var want = mk.getMap() ? map : null;
            if (mk.trail.line.getMap() !== want) mk.trail.line.setMap(want);
        }
    }
}, 5000);

MapManager.prototype.updateTrail = function(callsign, marker, loc) {
    var lat = loc.lat, lon = loc.lon;
    if (typeof lat !== 'number' || typeof lon !== 'number') return;

    var tr = trailStore[callsign];
    if (!tr) tr = trailStore[callsign] = { pts: [], last: 0 };
    tr.last = Date.now();

    if (!tr.line) {
        tr.line = new google.maps.Polyline({
            path: tr.pts.map(function(p) { return { lat: p[0], lng: p[1] }; }),
            strokeColor: '#00d0ff',
            strokeOpacity: 0.85,
            strokeWeight: 2,
            clickable: false
        });
    }

    var pts = tr.pts;
    var last = pts.length ? pts[pts.length - 1] : null;
    if (last && (Math.abs(last[0] - lat) > TRAIL_JUMP_RESET || Math.abs(last[1] - lon) > TRAIL_JUMP_RESET)) {
        pts.length = 0; // teleport: start a fresh leg
    }
    if (!last || Math.abs(last[0] - lat) > TRAIL_MIN_STEP || Math.abs(last[1] - lon) > TRAIL_MIN_STEP) {
        pts.push([lat, lon]);
        if (pts.length > TRAIL_MAX_POINTS) pts.shift();
        tr.line.setPath(pts.map(function(p) { return { lat: p[0], lng: p[1] }; }));
        saveTrails();
    }

    if (marker.trail !== tr) {
        // Wrap setMap() so the polyline follows the marker's visibility/removal
        marker.trail = tr;
        var origSetMap = marker.setMap;
        marker.setMap = function(m) {
            origSetMap.call(this, m);
            if (this.trail && this.trail.line) this.trail.line.setMap(m ? m : null);
        };
    }
};

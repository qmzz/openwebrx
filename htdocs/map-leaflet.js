var mapSources = [
    {
        name: '高德地图',
        url: 'https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}',
        options: {
            subdomains: '1234',
            maxZoom: 18,
            attribution: '地图数据 &copy; 高德地图',
            gcj: true
        }
    },
    {
        name: '高德卫星',
        url: 'https://webst0{s}.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}',
        options: {
            subdomains: '1234',
            maxZoom: 18,
            attribution: '影像 &copy; 高德地图',
            gcj: true
        }
    },
    {
        name: 'OpenStreetMap',
        url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        options: {
            maxZoom: 19,
            attribution: '© OpenStreetMap'
        },
    },
    {
        name: 'OpenTopoMap',
        url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
        options: {
            maxZoom: 17,
            attribution: 'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)'
        }
    },
    {
        name: 'Esri WorldTopo',
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
        config: {
            attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, Intermap, iPC, USGS, FAO, NPS, NRCAN, GeoBase, Kadaster NL, Ordnance Survey, Esri Japan, METI, Esri China (Hong Kong), and the GIS User Community'
        }
    },
    {
        name: 'Esri WorldStreet',
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
        options: {
            attribution: 'Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), TomTom, 2012'
        }
    },
    {
        name: 'Esri WorldImagery',
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        options: {
            attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
        }
    },
    {
        name: 'Esri NatGeoWorld',
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}',
        options: {
            attribution: 'Tiles &copy; Esri &mdash; National Geographic, Esri, DeLorme, NAVTEQ, UNEP-WCMC, USGS, NASA, ESA, METI, NRCAN, GEBCO, NOAA, iPC',
            maxZoom: 16
        }
    },
    {
        name: 'Esri WorldGray',
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
        options: {
            attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
            maxZoom: 16
        }
    },
    {
        name: 'CartoDB Positron',
        url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
        options: {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }
    },
    {
        name: 'CartoDB DarkMatter',
        url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
        options: {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }
    },
    {
        name: 'CartoDB Voyager',
        url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
        options: {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }
    },
    {
        name: 'Stadia Alidade',
        url: 'https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png',
        config: {
            maxZoom: 20,
            noWrap: true,
            attribution: '&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>, &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors',
        },
        info: 'In order to use Stadia maps, you must register. Once registered, you can whitelist your domain within your account settings.'
    },
    {
        name: 'Stadia AlidadeDark',
        url: 'https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png',
        config: {
            maxZoom: 20,
            noWrap: true,
            attribution: '&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>, &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors'
        },
        info: 'In order to use Stadia maps, you must register. Once registered, you can whitelist your domain within your account settings.'
    },
];

var mapExtraLayers = [
    {
        name: 'OpenWeatherMap',
        url: 'https://tile.openweathermap.org/map/{layer}/{z}/{x}/{y}.png?appid={apikey}',
        options: {
            layer: 'clouds_new',
            attribution: 'Map data: &copy; OpenWeatherMap'
        },
        depends: "weather_key"
    },
    {
        name: 'OpenWeatherMap',
        url: 'https://tile.openweathermap.org/map/{layer}/{z}/{x}/{y}.png?appid={apikey}',
        options: {
            layer: 'precipitation_new',
            attribution: 'Map data: &copy; OpenWeatherMap'
        },
        depends: "weather_key"
    },
    {
        name: 'WeatherRadar-USA',
        url: 'http://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/{z}/{x}/{y}.png',
        options: {
            attribution: 'Map data: &copy; Iowa State University'
        },
        depends: "!weather_key"
    },
    {
        name: 'OpenSeaMap',
        url: 'https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png',
        options: {
            attribution: 'Map data: &copy; <a href="http://www.openseamap.org">OpenSeaMap</a> contributors'
        },
    },
    {
        name: 'Maidenhead-QTH',
        createLayer: async function () {
            await $.when($.getScript('https://ha8tks.github.io/Leaflet.Maidenhead/src/L.Maidenhead.js'));
            return L.maidenhead({ color: 'rgba(100, 100, 100, 0.6)' });
        }
    },
];

//
// GCJ-02 coordinate support:
// 高德/腾讯等国内底图用 GCJ-02 坐标，与 GPS (WGS-84) 有数百米偏移。
// 当选中带 gcj:true 的底图时，所有画到地图上的点先做 WGS-84 → GCJ-02 转换。
//
var USE_GCJ02 = false;

function _gcjOutOfChina(lat, lon) {
    return lon < 72.004 || lon > 137.8347 || lat < 0.8293 || lat > 55.8271;
}
function _gcjTransformLat(x, y) {
    var r = -100.0 + 2.0 * x + 3.0 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
    r += (20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0 / 3.0;
    r += (20.0 * Math.sin(y * Math.PI) + 40.0 * Math.sin(y / 3.0 * Math.PI)) * 2.0 / 3.0;
    r += (160.0 * Math.sin(y / 12.0 * Math.PI) + 320.0 * Math.sin(y * Math.PI / 30.0)) * 2.0 / 3.0;
    return r;
}
function _gcjTransformLon(x, y) {
    var r = 300.0 + x + 2.0 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
    r += (20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0 / 3.0;
    r += (20.0 * Math.sin(x * Math.PI) + 40.0 * Math.sin(x / 3.0 * Math.PI)) * 2.0 / 3.0;
    r += (150.0 * Math.sin(x / 12.0 * Math.PI) + 300.0 * Math.sin(x / 30.0 * Math.PI)) * 2.0 / 3.0;
    return r;
}
function wgs2gcj(lat, lon) {
    if (_gcjOutOfChina(lat, lon)) return [lat, lon];
    var dLat = _gcjTransformLat(lon - 105.0, lat - 35.0);
    var dLon = _gcjTransformLon(lon - 105.0, lat - 35.0);
    var radLat = lat / 180.0 * Math.PI;
    var magic = Math.sin(radLat);
    magic = 1 - 0.00669342162296594323 * magic * magic;
    var sqrtMagic = Math.sqrt(magic);
    dLat = (dLat * 180.0) / ((6378245.0 * (1 - 0.00669342162296594323)) / (magic * sqrtMagic) * Math.PI);
    dLon = (dLon * 180.0) / (6378245.0 / sqrtMagic * Math.cos(radLat) * Math.PI);
    return [lat + dLat, lon + dLon];
}
// 把 WGS-84 的 [lat, lon] 映射到当前底图的坐标体系
function mapPos(lat, lon) {
    return USE_GCJ02 ? wgs2gcj(lat, lon) : [lat, lon];
}
// 同上，作用于 [[lat, lon], ...] 列表（航迹）
function mapPts(pts) {
    if (!USE_GCJ02) return pts;
    return pts.map(function (p) { return wgs2gcj(p[0], p[1]); });
}

// Reasonable defaults, will be overriden by server
var retention_time = 2 * 60 * 60 * 1000;
var call_retention_time = 15 * 60;
var max_calls = 5;

// Our Leaflet Map and layerControl
var map = null;
var layerControl;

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

// https://stackoverflow.com/a/46981806/420585
function fetchStyleSheet(url, media = 'screen') {
    let $dfd = $.Deferred(),
        finish = () => $dfd.resolve(),
        $link = $(document.createElement('link')).attr({
            media,
            type: 'text/css',
            rel: 'stylesheet'
        })
        .on('load', 'error', finish)
        .appendTo('head'),
        $img = $(document.createElement('img'))
            .on('error', finish); // Support browsers that don't fire events on link elements
    $link[0].href = $img[0].src = url;
    return $dfd.promise();
}

// Get information bubble window
function getInfoWindow(name = null) {
    // If no bubble...
    if (!infoWindow || (infoWindow.name !== name)) {
        if (infoWindow) delete infoWindow;
        infoWindow = L.popup();
        infoWindow.on('remove', function() { infoWindow.name = null; });
        infoWindow.name = name;
    }
    return infoWindow;
};

// Show information bubble for a locator
function showLocatorInfoWindow(locator, rectangle) {
    // Bind information bubble to the rectangle
    infoWindow = getInfoWindow(locator);
    rectangle._rect.unbindPopup().bindPopup(infoWindow).openPopup();

    // Update information inside the bubble
    var p = new posObj(rectangle.center);
    infoWindow.setContent(
        mapManager.lman.getInfoHTML(locator, p, receiverMarker)
    );
};

// Show information bubble for a marker
function showMarkerInfoWindow(name) {
    var marker = mapManager.mman.find(name);
    if (!marker) return;

    // Bind information bubble to the marker
    infoWindow = getInfoWindow(name);
    marker._marker.unbindPopup().bindPopup(infoWindow).openPopup();

    // Update information inside the bubble
    infoWindow.setContent(marker.getInfoHTML(name, receiverMarker));
};

//
// Leaflet-SPECIFIC MAP MANAGER METHODS
//

MapManager.prototype.setReceiverName = function(name) {
    if (receiverMarker) receiverMarker.setTitle(name);
}

MapManager.prototype.removeReceiver = function() {
    if (receiverMarker) receiverMarker.setMap();
}

MapManager.prototype.initializeMap = async function(receiver_gps, api_key, weather_key) {
    // 选定底图决定坐标体系（高德等 gcj:true 的底图需要 GCJ-02）
    var _map_idx = LS.loadInt('leaflet_map_idx');
    var _selSource = mapSources[_map_idx] || mapSources[0];
    USE_GCJ02 = !!(_selSource && _selSource.options && _selSource.options.gcj);

    if (map) {
        receiverMarker.setLatLng(receiver_gps.lat, receiver_gps.lon);
        receiverMarker.setMarkerOptions(this.config);
        receiverMarker.setMap(map);
    } else {
        var self = this;

        // load Leaflet CSS first
        await fetchStyleSheet('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css');
        // now load Leaflet JS
        await $.getScript('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js');
        // load geodesic and textpath plugins
        await $.getScript('https://cdn.jsdelivr.net/npm/leaflet.geodesic');
        await $.getScript('https://cdn.jsdelivr.net/npm/leaflet-textpath@1.2.3/leaflet.textpath.min.js');

        // create map
        map = L.map('openwebrx-map', { zoomControl: false, worldCopyJump: true }).setView(mapPos(receiver_gps.lat, receiver_gps.lon), 5);

        // add zoom control
        new L.Control.Zoom({ position: 'bottomright' }).addTo(map);

        // add night overlay
        $.getScript('https://unpkg.com/@joergdietrich/leaflet.terminator@1.1.0/L.Terminator.js').done(function () {
            var pane = map.createPane('nite');
            pane.style.zIndex = 201;
            pane.style.pointerEvents = 'none !important';
            pane.style.cursor = 'grab !important';
            var t = L.terminator({ fillOpacity: 0.2, interactive: false, pane });
            t.addTo(map);
            setInterval(function () { t.setTime(); }, 60000); // refresh every 60 secs
            map.addEventListener('zoomstart movestart popupopen', function (e) { t.setTime(); }); // refresh on zoom and move
        });

        // create layerControl and add more maps
        if (!layerControl) {
            // used to open or collapse the layerControl by default
            // function isMobile () {
            //     try { document.createEvent("TouchEvent"); return true; }
            //     catch (e) { return false; }
            // }

            layerControl = L.control.layers({}, null, {
                collapsed: false, //isMobile(), // we have collapsing already made in the utc clock
                hideSingleBase: true,
                position: 'bottomleft'
            }).addTo(map);

            // move legend div to our layerControl
            layerControl.legend = $('.openwebrx-map-legend')
                .css({'padding': '0', 'margin': '0'})
                .insertAfter(layerControl._overlaysList);
        } // layerControl

        // Load and initialize OWRX-specific map item managers
        $.getScript('static/lib/Leaflet.js').done(function() {
            // Process any accumulated updates
            self.processUpdates(updateQueue);
            updateQueue = [];

            if (!receiverMarker) {
                receiverMarker = new LSimpleMarker();
                receiverMarker.setMarkerPosition(self.config['receiver_name'], receiver_gps.lat, receiver_gps.lon);
                receiverMarker.addListener('click', function () {
                    L.popup(receiverMarker.getPos(), {
                        content: '<h3>' + self.config['receiver_name'] + '</h3>' +
                            '<div>Receiver location</div>'
                    }).openOn(map);
                });
                receiverMarker.setMarkerOptions(this.config);
                receiverMarker.setMap(map);
            }
        });

        var map_idx = LS.loadInt('leaflet_map_idx'); // should return 0 if not found
        $.each(mapSources, function (idx, ms) {
            $('#openwebrx-map-source').append(
                $('<option></option>')
                    .attr('selected', idx == map_idx ? true : false)
                    .attr('value', idx)
                    .attr('title', ms.info)
                    .text(ms.name)
            );
            ms.layer = L.tileLayer(ms.url, ms.options);
            if (idx == map_idx) ms.layer.addTo(map);
        });

        var apiKeys = {};
        if (weather_key) {
            apiKeys['weather_key'] = weather_key;
        }

        function isMapEligible (m) {
            if (!m) return false;
            if (!m.depends || !m.depends.length) return true; // if no depends -> true
            var looking = m.depends;
            var invert = false;
            if (looking.charAt(0) === '!') {
                invert = true;
                looking = looking.slice(1);
            }
            var eligible = false; // we have deps, so default is false until we find the dep keys
            Object.keys(apiKeys).forEach(function (k) {
                if (looking === k) eligible = true; // if we have the key and depend on it -> true
            });
            return invert ? !eligible : eligible;
        }

        function addMapOverlay (name) {
            $.each(mapExtraLayers, async function (idx, mel) {
                if (mel.name === name) {
                    if (!mel.layer) {
                        if (apiKeys[mel.depends]) mel.options.apikey = apiKeys[mel.depends];
                        if (typeof mel.url !== 'undefined') {
                            mel.layer = L.tileLayer(mel.url, mel.options);
                        } else if (typeof mel.createLayer === 'function') {
                            mel.layer = await mel.createLayer();
                        } else {
                            console.error('Cannot create layer for ' + mel.name);
                        }
                    }
                    if (map.hasLayer(mel.layer))
                        map.removeLayer(mel.layer);
                    map.addLayer(mel.layer);
                }
            });
        }
        function removeMapOverlay (name) {
            $.each(mapExtraLayers, function (idx, mel) {
                if (mel.name === name) {
                    if (map.hasLayer(mel.layer))
                        map.removeLayer(mel.layer);
                }
            });
        }
        $('#openwebrx-map-source').on('change', function (e) {
            var id = this.value;
            var m = mapSources[id];
            LS.save('leaflet_map_idx', id);
            // 换了坐标体系（WGS-84 ↔ GCJ-02）→ 刷新页面，让所有标记按新体系重新投影
            if (!!(m.options && m.options.gcj) !== USE_GCJ02) {
                window.location.reload();
                return;
            }
            $.each(mapSources, function (idx, ms) {
                if (map.hasLayer(ms.layer))
                    map.removeLayer(ms.layer);
            });
            map.addLayer(m.layer);
            $('#openwebrx-map-extralayers').find('input').each(function (idx, inp) {
                if ($(inp).is(':checked')) {
                    addMapOverlay($(inp).attr('name'));
                }
            });
        });
        $.each(mapExtraLayers, function (idx, mel) {
            if (!isMapEligible(mel)) return;
            if ($('#openwebrx-map-layer-' + mel.name).length)
                return; // checkbox with that name exists already
            var enabled = LS.loadBool('leaflet-layer-' + mel.name); // should return false if not found
            if (enabled) addMapOverlay(mel.name);
            $('#openwebrx-map-extralayers').append(
                $('<label><input type="checkbox" ' +
                    'name="' + mel.name + '" ' +
                    'idx="' + idx + '" ' +
                    'id="openwebrx-map-layer-' + mel.name + '"' +
                    (enabled ? ' checked ' : '') +
                    '>' + mel.name + '</label>'
                ).on('change', function (e) {
                    LS.save('leaflet-layer-' + mel.name, e.target.checked);
                    if (e.target.checked) {
                        addMapOverlay(mel.name);
                    } else {
                        removeMapOverlay(mel.name);
                    }
                })
            );
        });

        // Create map legend selectors
        self.setupLegendFilters(layerControl.legend);
    }
};

MapManager.prototype.processUpdates = function(updates) {
    var self = this;

    if (typeof(LMarker) === 'undefined') {
        updateQueue = updateQueue.concat(updates);
        return;
    }

    updates.forEach(function(update) {
        // Process caller-callee updates
        if ('caller' in update) {
            var call = new LCall();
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
                            marker = new LAircraftMarker();
                            break;
                        case 'APRS': case 'AIS': case 'HDR': case 'SONDE': case 'Meshtastic':
                            marker = new LAprsMarker();
                            break;
                        case 'KiwiSDR': case 'WebSDR': case 'OpenWebRX':
                        case 'Stations': case 'Repeaters':
                            marker = new LFeatureMarker();
                            // If no symbol or color supplied, use defaults by type
                            if (!update.location.symbol) update.location.symbol = self.mman.getSymbol(update.mode);
                            if (!update.location.color)  update.location.color  = self.mman.getColor(update.mode);
                            break;
                        default:
                            marker = new LAprsMarker();
                            break;
                    }

                    self.mman.add(update.callsign, marker);
                    marker.addListener('click', function() {
                        showMarkerInfoWindow(update.callsign);
                    });

                    // If displaying a symbol, create it
                    if (update.location.symbol) marker.onAdd();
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
                if (marker instanceof LFeatureMarker) {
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
                    map.setView(marker.getPos());
                    showMarkerInfoWindow(update.callsign);
                    expectedCallsign = false;
                }

                if (infoWindow && infoWindow.name && infoWindow.name === update.callsign) {
                    showMarkerInfoWindow(update.callsign);
                }
            break;

            case 'locator':
                var rectangle = self.lman.find(update.callsign);

                // If new item, create a new locator for it
                if (!rectangle) {
                    rectangle = new LLocator();
                    self.lman.add(update.location.locator, rectangle);
                    rectangle.addListener('click', function() {
                        showLocatorInfoWindow(update.location.locator, rectangle);
                    });
                }

                // Update locator attributes, center, age
                self.lman.update(update.location.locator, update, map);

                if (expectedLocator && expectedLocator === update.location.locator) {
                    map.setView(rectangle.center);
                    showLocatorInfoWindow(update.location.locator, rectangle);
                    expectedLocator = false;
                }

                if (infoWindow && infoWindow.name && infoWindow.name === rectangle.locator) {
                    showMarkerInfoWindow(update.location.locator, rectangle);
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
            if (tr.line) tr.line.remove();
            delete trailStore[cs];
            changed = true;
        }
    }
    if (changed) saveTrails();

    var ms = mapManager.mman.markers;
    for (var id in ms) {
        var mk = ms[id];
        if (mk.trail && mk.trail.line) {
            var onMap = !!(mk._marker && map.hasLayer(mk._marker));
            var has = map.hasLayer(mk.trail.line);
            if (onMap && !has) mk.trail.line.addTo(map);
            else if (!onMap && has) mk.trail.line.remove();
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
        tr.line = L.polyline(mapPts(tr.pts), { color: '#00d0ff', weight: 2, opacity: 0.85, interactive: false });
    }

    var pts = tr.pts;
    var last = pts.length ? pts[pts.length - 1] : null;
    if (last && (Math.abs(last[0] - lat) > TRAIL_JUMP_RESET || Math.abs(last[1] - lon) > TRAIL_JUMP_RESET)) {
        pts.length = 0; // teleport: start a fresh leg
    }
    if (!last || Math.abs(last[0] - lat) > TRAIL_MIN_STEP || Math.abs(last[1] - lon) > TRAIL_MIN_STEP) {
        pts.push([lat, lon]);
        if (pts.length > TRAIL_MAX_POINTS) pts.shift();
        tr.line.setLatLngs(mapPts(pts));
        saveTrails();
    }

    if (marker.trail !== tr) {
        // Wrap setMap() so the polyline follows the marker's visibility/removal
        marker.trail = tr;
        var origSetMap = marker.setMap;
        marker.setMap = function(m) {
            origSetMap.call(this, m);
            if (this.trail && this.trail.line) {
                if (m) this.trail.line.addTo(m); else this.trail.line.remove();
            }
        };
    }
};

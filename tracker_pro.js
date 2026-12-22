/* tracker_pro.js v5.1 - Parte 1: Estilos, UI Vertical e IndexedDB */
(function () {
  if (window._trackerProLoaded) return;
  window._trackerProLoaded = true;

  const TOMTOM_API_KEY = ""; // Opcional: clave gratuita TomTom para alerta a 2 km

  const style = document.createElement('style');
  style.textContent = [
    '#limit-sign { width:152px !important; height:152px !important; border-width:14px !important; top:76px !important; left:12px !important; }',
    '#limit-number { font-size:70px !important; letter-spacing:-3px !important; }',
    '#radar-alert { left:174px !important; top:76px !important; }',
    '#bottom-card { flex-direction:column !important; padding:10px 10px 12px 10px !important; gap:10px !important; }',
    '#tp-metrics-row { display:flex; width:100%; align-items:stretch; }',
    '#col-speed, #col-odo { flex:1; min-width:0; }',
    '#speed-val { font-size:clamp(40px, 11.5vw, 54px) !important; font-variant-numeric:tabular-nums; }',
    '#odo-val { font-size:clamp(36px, 10.5vw, 48px) !important; font-variant-numeric:tabular-nums; }',
    '#reset-odo-btn { display:none !important; }',
    '#tp-btn-bar { display:grid; grid-template-columns:repeat(4, 1fr); gap:6px; width:100%; }',
    '.tp-action-btn { height:40px; border-radius:12px; border:1px solid rgba(255,255,255,0.2); background:#1e293b; color:#f8fafc; font-size:clamp(11px, 3.1vw, 13px); font-weight:800; display:flex; align-items:center; justify-content:center; gap:4px; cursor:pointer; white-space:nowrap; overflow:hidden; padding:0 4px; }',
    '.tp-action-btn:active { transform:scale(0.95); }',
    '#tp-btn-poi { background:#0f766e; border-color:#5eead4; }',
    '#tp-btn-rec.recording { background:#dc2626; border-color:#fca5a5; animation:pulseRec 1.4s infinite; }',
    '#tp-btn-reset.confirm { background:#dc2626; border-color:#facc15; }',
    '.rec-dot { width:8px; height:8px; border-radius:50%; background:#94a3b8; flex-shrink:0; }',
    '#tp-btn-rec.recording .rec-dot { background:#fff; }',
    '@keyframes pulseRec { 0%,100%{box-shadow:0 0 0 0 rgba(220,38,38,.7)} 50%{box-shadow:0 0 0 6px rgba(220,38,38,0)} }',
    '.tp-modal { position:fixed; inset:0; z-index:1200; background:rgba(2,6,23,.86); display:none; padding:14px; }',
    '.tp-modal.open { display:flex; }',
    '.modal-box { background:#0f172a; border:1px solid rgba(255,255,255,.2); border-radius:20px; width:100%; max-width:500px; margin:auto; max-height:86vh; display:flex; flex-direction:column; overflow:hidden; }',
    '.modal-header { padding:14px 16px; border-bottom:1px solid rgba(255,255,255,.12); display:flex; justify-content:space-between; align-items:center; }',
    '.tp-tabs { display:flex; border-bottom:1px solid rgba(255,255,255,.12); background:#1e293b; }',
    '.tp-tab { flex:1; padding:11px; text-align:center; font-size:13px; font-weight:800; color:#94a3b8; border:none; background:none; cursor:pointer; }',
    '.tp-tab.active { color:#fff; border-bottom:3px solid #38bdf8; background:#0f172a; }',
    '#tp-toolbar { padding:10px 14px; background:#1e293b; border-bottom:1px solid rgba(255,255,255,.1); display:none; justify-content:space-between; align-items:center; gap:8px; }',
    '#tp-list { padding:12px; overflow-y:auto; flex:1; display:flex; flex-direction:column; gap:10px; }',
    '.trip-card { background:#1e293b; border-radius:12px; padding:12px; border:1px solid rgba(255,255,255,.1); }',
    '.trip-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:4px; }',
    '.trip-date { font-size:12px; font-weight:700; color:#38bdf8; }',
    '.trip-km { font-size:13px; font-weight:800; color:#f8fafc; }',
    '.trip-route { font-size:13px; color:#cbd5e1; margin-bottom:8px; }',
    '.trip-btns { display:flex; gap:6px; align-items:center; }',
    '.t-btn { flex:1; padding:8px 6px; border-radius:8px; border:none; font-size:12px; font-weight:700; color:#fff; cursor:pointer; }',
    '.chk-wrap { display:flex; align-items:center; gap:6px; font-size:12px; font-weight:700; color:#e2e8f0; cursor:pointer; user-select:none; }',
    '.chk-wrap input { width:18px; height:18px; accent-color:#38bdf8; }',
    '#poi-input { width:100%; padding:12px; border-radius:10px; border:1px solid #38bdf8; background:#1e293b; color:#fff; font-size:16px; font-weight:700; margin:12px 0; user-select:text; }',
    '.poi-pin { width:22px; height:22px; background:#0d9488; border:3px solid #fff; border-radius:50% 50% 50% 0; transform:rotate(-45deg); box-shadow:0 2px 6px rgba(0,0,0,.6); }',
    '#jam-banner { position:fixed; top:74px; left:50%; transform:translateX(-50%); z-index:990; background:#b91c1c; border:2px solid #facc15; color:#fff; padding:8px 14px; border-radius:14px; font-size:13px; font-weight:800; display:none; box-shadow:0 6px 20px rgba(0,0,0,.6); }'
  ].join('\n');
  document.head.appendChild(style);

  const bottomCard = document.getElementById('bottom-card');
  const colSpeed = document.getElementById('col-speed');
  const colOdo = document.getElementById('col-odo');
  if (bottomCard && colSpeed && colOdo) {
    const metricsRow = document.createElement('div');
    metricsRow.id = 'tp-metrics-row';
    metricsRow.appendChild(colSpeed);
    metricsRow.appendChild(colOdo);
    bottomCard.innerHTML = '';
    bottomCard.appendChild(metricsRow);
    bottomCard.insertAdjacentHTML('beforeend',
      '<div id="tp-btn-bar">' +
        '<button id="tp-btn-poi" class="tp-action-btn">📍 POI</button>' +
        '<button id="tp-btn-trips" class="tp-action-btn">📁 Viajes</button>' +
        '<button id="tp-btn-rec" class="tp-action-btn"><span class="rec-dot"></span><span id="tp-rec-lbl">REC</span></button>' +
        '<button id="tp-btn-reset" class="tp-action-btn">↻ 0.0</button>' +
      '</div>'
    );
  }

  document.body.insertAdjacentHTML('beforeend',
    '<div id="jam-banner">⚠️ Embotellamiento a 2 km</div>' +
    '<div id="trips-modal" class="tp-modal"><div class="modal-box">' +
      '<div class="modal-header"><h3>Guardados</h3><button id="btn-close-modal" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;">✕</button></div>' +
      '<div class="tp-tabs"><button id="tab-trips" class="tp-tab active">Recorridos</button><button id="tab-pois" class="tp-tab">POIs</button></div>' +
      '<div id="tp-toolbar"><label class="chk-wrap"><input type="checkbox" id="chk-show-pois"> Mostrar POIs en el mapa</label><button id="btn-export-csv" class="t-btn" style="background:#16a34a;flex:0 0 auto;padding:7px 12px;">📤 CSV</button></div>' +
      '<div id="tp-list"></div>' +
    '</div></div>' +
    '<div id="poi-modal" class="tp-modal"><div class="modal-box" style="padding:16px;">' +
      '<div class="modal-header" style="padding:0 0 10px 0;"><h3>Guardar Punto (POI)</h3><button id="btn-close-poi" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;">✕</button></div>' +
      '<div id="poi-meta" style="font-size:12px;color:#94a3b8;margin-top:8px;"></div>' +
      '<input id="poi-input" type="text" maxlength="40" value="AUTO" placeholder="Etiqueta..." />' +
      '<button id="btn-save-poi" class="t-btn" style="background:#0d9488;padding:12px;font-size:14px;">Guardar POI</button>' +
    '</div></div>'
  );

  let resetTimer = null;
  const tpReset = document.getElementById('tp-btn-reset');
  if (tpReset) {
    tpReset.onclick = () => {
      if (!tpReset.classList.contains('confirm')) {
        tpReset.classList.add('confirm');
        tpReset.textContent = '¿Cero?';
        resetTimer = setTimeout(() => { tpReset.classList.remove('confirm'); tpReset.textContent = '↻ 0.0'; }, 3000);
      } else {
        clearTimeout(resetTimer);
        tpReset.classList.remove('confirm');
        tpReset.textContent = '↻ 0.0';
        if (typeof odoMeters !== 'undefined') odoMeters = 0;
        if (typeof lastOdoLat !== 'undefined') lastOdoLat = null;
        if (typeof lastOdoLon !== 'undefined') lastOdoLon = null;
        const odoEl = document.getElementById('odo-val');
        if (odoEl) odoEl.textContent = '0.0';
        localStorage.setItem('rv_odo_km', '0');
      }
    };
  }

  function openDB() {
    return new Promise((res, rej) => {
      const req = indexedDB.open('RadarVialDB', 2);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('trips')) db.createObjectStore('trips', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('pois')) db.createObjectStore('pois', { keyPath: 'id' });
      };
      req.onsuccess = e => res(e.target.result);
      req.onerror = e => rej(e.target.error);
    });
  }
  async function dbPut(store, item) {
    const db = await openDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).put(item);
      tx.oncomplete = () => res();
      tx.onerror = e => rej(e.target.error);
    });
  }
  async function dbGetAll(store) {
    const db = await openDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(store, 'readonly');
      const req = tx.objectStore(store).getAll();
      req.onsuccess = () => res(req.result.sort((a, b) => b.id - a.id));
      req.onerror = e => rej(e.target.error);
    });
  }
  async function dbDel(store, id) {
    const db = await openDB();
    return new Promise(res => {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).delete(id);
      tx.oncomplete = () => res();
    });
  }
  function escHtml(s) {
    return String(s).replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&#39;', '"': '&quot;' }[c]));
  }
 /* Parte 2: Zoom Libre, Tráfico a 2 km y Motor Universal de Velocidades Máximas */
  let userCustomZoom = null;
  if (typeof map !== 'undefined' && map) {
    const origSetView = map.setView.bind(map);
    map.setView = function (center, zoom, opts) {
      if (window._tpFocusLock && !opts?._tpForce) return map;
      const targetZoom = (userCustomZoom !== null && !opts?._tpResetZoom) ? userCustomZoom : zoom;
      return origSetView(center, targetZoom, opts);
    };
    map.on('zoomend', () => {
      if (!window._tpFocusLock) userCustomZoom = map.getZoom();
    });
    const colSpd = document.getElementById('col-speed');
    if (colSpd) {
      colSpd.onclick = () => {
        userCustomZoom = null;
        window._tpFocusLock = false;
        origSetView(new L.LatLng(lastLat, lastLon), 16, { _tpResetZoom: true });
      };
    }

    if (TOMTOM_API_KEY) {
      map.createPane('trafficPane');
      map.getPane('trafficPane').style.zIndex = 450;
      const ttTileBase = 'https://tomtom.com' + '/traffic/map/4/tile/flow/relative0/{z}/{x}/{y}.png?key=';
      L.tileLayer(ttTileBase + TOMTOM_API_KEY, { pane: 'trafficPane', opacity: 0.85, maxZoom: 19 }).addTo(map);
    }
  }

  const wayCache = new Map();
  let lastWayId = null, lastWayLayer = null, lastWayIsLink = false;
  let candidateWayId = null, candidateCount = 0, querySeqId = 0;

  function fastDistM(lat1, lon1, lat2, lon2) {
    const x = (lon2 - lon1) * 91600;
    const y = (lat2 - lat1) * 111320;
    return Math.sqrt(x * x + y * y);
  }

  function segDistAndBearing(lat, lon, a, b) {
    const ax = a.lon * 91600, ay = a.lat * 111320;
    const bx = b.lon * 91600, by = b.lat * 111320;
    const px = lon * 91600, py = lat * 111320;
    const dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy;
    let t = len2 ? ((px - ax) * dx + (py - ay) * dy) / len2 : 0;
    t = Math.max(0, Math.min(1, t));
    const dist = Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
    const brg = (Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360;
    return { dist, brg };
  }

  function angleDiff(a, b) {
    const d = Math.abs(a - b) % 360;
    return d > 180 ? 360 - d : d;
  }

  function computeUniversalLimit(tags, lat, lon) {
    const name = (tags.name || '').toLowerCase();
    const hw = tags.highway || '';
    const isColectora = name.includes('colectora') || name.includes('lateral') || hw === 'service';
    if (isColectora) return { limit: 40, est: false };

    if (tags.maxspeed) {
      const m = parseInt(tags.maxspeed, 10);
      if (!isNaN(m) && m >= 20 && m <= 130) return { limit: m, est: false };
    }
    if ((tags['zone:maxspeed'] || '').includes('30') || hw === 'living_street') return { limit: 30, est: false };

    const inUrban = (lat >= -34.82 && lat <= -34.42 && lon >= -58.78 && lon <= -58.32);
    if (hw === 'motorway' || hw === 'motorway_link') return { limit: inUrban ? 100 : 120, est: true };
    if (hw === 'trunk' || hw === 'trunk_link') return { limit: inUrban ? 80 : 110, est: true };
    if (hw === 'primary' || hw === 'secondary' || hw === 'tertiary') return { limit: 60, est: true };
    return { limit: 40, est: true };
  }

  window.queryRoadData = async function (lat, lon) {
    const seq = ++querySeqId;
    const q = `[out:json][timeout:4];way(around:45,${lat},${lon})["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service|motorway_link|trunk_link)$"];out geom;`;
    const endpoints = [
      'https://overpass-api.de' + '/api/interpreter',
      'https://kumi.systems' + '/api/interpreter'
    ];
    for (const url of endpoints) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 3600);
      try {
        const res = await fetch(url, { method: 'POST', body: 'data=' + encodeURIComponent(q), signal: ctrl.signal });
        clearTimeout(timer);
        if (!res.ok || seq !== querySeqId) return;
        const data = await res.json();
        const ways = (data.elements || []).filter(w => w.geometry && w.geometry.length >= 2);
        if (!ways.length) return;

        const spd = typeof currentSpeed !== 'undefined' ? currentSpeed : 0;
        const hdg = typeof lastValidHeading !== 'undefined' ? lastValidHeading : null;
        let best = null, bestScore = Infinity;

        for (const w of ways) {
          let minD = Infinity, bestBrg = 0;
          for (let i = 0; i < w.geometry.length - 1; i++) {
            const sb = segDistAndBearing(lat, lon, w.geometry[i], w.geometry[i + 1]);
            if (sb.dist < minD) { minD = sb.dist; bestBrg = sb.brg; }
          }
          if (minD > 35) continue;

          if (spd >= 12 && hdg !== null) {
            const minAng = Math.min(angleDiff(hdg, bestBrg), angleDiff(hdg, (bestBrg + 180) % 360));
            if (minAng > 35) continue;
          }

          const wLayer = w.tags?.layer || (w.tags?.bridge === 'yes' ? '1' : '0');
          const isLink = (w.tags?.highway || '').endsWith('_link');
          let penalty = (lastWayLayer !== null && wLayer !== lastWayLayer && !isLink && !lastWayIsLink) ? 25 : 0;

          if (minD + penalty < bestScore) { bestScore = minD + penalty; best = { way: w, dist: minD, layer: wLayer, isLink }; }
        }

        if (!best) return;
        const wId = best.way.id;
        if (wId !== lastWayId && best.dist > 13) {
          if (candidateWayId === wId) candidateCount++;
          else { candidateWayId = wId; candidateCount = 1; }
          if (candidateCount < 2) return;
        }
        lastWayId = wId; lastWayLayer = best.layer; lastWayIsLink = best.isLink;
        candidateWayId = null; candidateCount = 0;

        let info = wayCache.get(wId);
        if (!info) {
          const lim = computeUniversalLimit(best.way.tags || {}, lat, lon);
          info = { name: best.way.tags?.name || 'Calle sin nombre', limit: lim.limit, est: lim.est };
          wayCache.set(wId, info);
        }
        const stEl = document.getElementById('street-name');
        if (stEl) stEl.textContent = info.name;
        if (typeof applySpeedLimit === 'function') applySpeedLimit(info.limit, info.est);
        return;
      } catch (e) { clearTimeout(timer); }
    }
  };

  let lastJamCheck = 0, lastJamAlert = 0;
  async function checkTrafficAhead(lat, lon, hdg, spd) {
    if (!TOMTOM_API_KEY || spd < 20 || hdg === null) return;
    const now = Date.now();
    if (now - lastJamCheck < 30000) return;
    lastJamCheck = now;
    const rad = hdg * Math.PI / 180;
    const fLat = lat + (2000 * Math.cos(rad)) / 111320;
    const fLon = lon + (2000 * Math.sin(rad)) / (111320 * Math.cos(lat * Math.PI / 180));
    try {
      const flowUrl = 'https://tomtom.com' + `/traffic/services/4/flowSegmentData/absolute/10/json?point=${fLat.toFixed(5)},${fLon.toFixed(5)}&key=${TOMTOM_API_KEY}`;
      const r = await fetch(flowUrl);
      if (!r.ok) return;
      const d = await r.json();
      const seg = d.flowSegmentData;
      if (seg && seg.freeFlowSpeed >= 50 && (seg.currentSpeed / seg.freeFlowSpeed) < 0.35) {
        const banner = document.getElementById('jam-banner');
        if (banner) { banner.style.display = 'block'; setTimeout(() => { banner.style.display = 'none'; }, 12000); }
        if (now - lastJamAlert > 180000 && typeof speakText === 'function') {
          lastJamAlert = now;
          speakText('Atención, embotellamiento a 2 kilómetros');
        }
      }
    } catch (e) {}
  }

  /* Parte 3: Grabación con Tilde y POIs Independientes */
  let isRecording = false, sessionId = null, startTimeStr = '', startStreet = '', endStreet = '';
  let ramPoints = [], tripMeters = 0, liveLine = null;
  const activeTripLayers = new Map();
  const visibleTripIds = new Set(JSON.parse(localStorage.getItem('rv_vis_trips') || '[]'));
  const routeColors = ['#facc15', '#34d399', '#f472b6', '#a78bfa', '#fb923c', '#22d3ee'];

  function simplifyDP(pts, tol = 3) {
    if (pts.length < 3) return pts;
    let maxD = 0, idx = 0;
    const [x1, y1] = pts[0], [x2, y2] = pts[pts.length - 1];
    const dx = x2 - x1, dy = y2 - y1, len2 = dx * dx + dy * dy;
    for (let i = 1; i < pts.length - 1; i++) {
      let t = len2 ? ((pts[i][0] - x1) * dx + (pts[i][1] - y1) * dy) / len2 : 0;
      t = Math.max(0, Math.min(1, t));
      const d = fastDistM(pts[i][0], pts[i][1], x1 + t * dx, y1 + t * dy);
      if (d > maxD) { maxD = d; idx = i; }
    }
    return maxD > tol
      ? [...simplifyDP(pts.slice(0, idx + 1), tol).slice(0, -1), ...simplifyDP(pts.slice(idx), tol)]
      : [pts[0], pts[pts.length - 1]];
  }

  function toggleTripOnMap(trip, show) {
    if (activeTripLayers.has(trip.id)) {
      map.removeLayer(activeTripLayers.get(trip.id));
      activeTripLayers.delete(trip.id);
    }
    if (show) {
      visibleTripIds.add(trip.id);
      const latlngs = trip.points.map(p => [Number(p[0]), Number(p[1])]);
      if (latlngs.length >= 2) {
        const col = routeColors[trip.id % routeColors.length];
        const grp = L.layerGroup([
          L.polyline(latlngs, { color: col, weight: 6, opacity: 0.92 }).bindPopup(escHtml(trip.date) + ' - ' + escHtml(trip.route) + ' (' + escHtml(trip.km) + ' km)'),
          L.circleMarker(latlngs[0], { radius: 6, color: '#fff', fillColor: '#22c55e', fillOpacity: 1 }),
          L.circleMarker(latlngs[latlngs.length - 1], { radius: 6, color: '#fff', fillColor: '#ef4444', fillOpacity: 1 })
        ]).addTo(map);
        activeTripLayers.set(trip.id, grp);
      }
    } else {
      visibleTripIds.delete(trip.id);
    }
    localStorage.setItem('rv_vis_trips', JSON.stringify([...visibleTripIds]));
  }

  dbGetAll('trips').then(trips => {
    trips.forEach(t => { if (visibleTripIds.has(t.id)) toggleTripOnMap(t, true); });
  }).catch(() => {});

  const btnRec = document.getElementById('tp-btn-rec');
  const recLbl = document.getElementById('tp-rec-lbl');

  async function flushTrip(completed) {
    if (!sessionId || ramPoints.length < 2) return;
    const cleanPts = completed ? simplifyDP(ramPoints, 3) : ramPoints;
    const tripObj = { id: sessionId, date: startTimeStr, route: (startStreet || 'Origen') + ' -> ' + (endStreet || 'Destino'), km: (tripMeters / 1000).toFixed(2), points: cleanPts, completed };
    await dbPut('trips', tripObj);
    if (completed) toggleTripOnMap(tripObj, true);
  }

  if (btnRec) {
    btnRec.onclick = async () => {
      if (!isRecording) {
        isRecording = true; sessionId = Date.now();
        startTimeStr = new Date().toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' });
        startStreet = document.getElementById('street-name')?.textContent || 'Inicio';
        endStreet = startStreet;
        ramPoints = [[Number(lastLat.toFixed(6)), Number(lastLon.toFixed(6)), Date.now()]];
        tripMeters = 0; btnRec.classList.add('recording'); recLbl.textContent = 'STOP';
        if (liveLine) map.removeLayer(liveLine);
        liveLine = L.polyline([[lastLat, lastLon]], { color: '#38bdf8', weight: 5 }).addTo(map);
        if (typeof speakText === 'function') speakText('Grabación iniciada');
      } else {
        isRecording = false; btnRec.classList.remove('recording'); recLbl.textContent = 'REC';
        if (liveLine) { map.removeLayer(liveLine); liveLine = null; }
        await flushTrip(true); sessionId = null; ramPoints = [];
        if (typeof speakText === 'function') speakText('Recorrido guardado');
      }
    };
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && isRecording) flushTrip(false);
  });

  const origWatch = navigator.geolocation.watchPosition.bind(navigator.geolocation);
  navigator.geolocation.watchPosition = function (success, error, opts) {
    return origWatch(pos => {
      success(pos);
      const lat = pos.coords.latitude, lon = pos.coords.longitude;
      const spd = (pos.coords.speed || 0) * 3.6;
      const hdg = typeof lastValidHeading !== 'undefined' ? lastValidHeading : pos.coords.heading;
      checkTrafficAhead(lat, lon, hdg, spd);
      if (!isRecording || !ramPoints.length) return;
      const last = ramPoints[ramPoints.length - 1];
      const step = fastDistM(last[0], last[1], lat, lon);
      if (step > 10 && step < 300 && spd > 3) {
        tripMeters += step;
        endStreet = document.getElementById('street-name')?.textContent || endStreet;
        ramPoints.push([Number(lat.toFixed(6)), Number(lon.toFixed(6)), Date.now()]);
        if (liveLine) liveLine.addLatLng([lat, lon]);
      }
    }, error, opts);
  };
 /* Parte 4: POIs Independientes, CSV limpio para My Maps, Gmail/WhatsApp y Modal */
  let poisVisible = localStorage.getItem('rv_pois_visible') !== 'false';
  const poiMarkersMap = new Map();
  const poiLayerGroup = L.layerGroup();
  if (poisVisible && typeof map !== 'undefined') poiLayerGroup.addTo(map);

  function renderPoiMarker(poi) {
    if (poiMarkersMap.has(poi.id)) poiLayerGroup.removeLayer(poiMarkersMap.get(poi.id));
    const pinEl = document.createElement('div');
    pinEl.className = 'poi-pin';
    const icon = L.divIcon({ className: '', html: pinEl, iconSize: new L.Point(22, 22), iconAnchor: new L.Point(11, 22) });
    const m = L.marker([poi.lat, poi.lon], { icon })
      .bindPopup('📍 ' + escHtml(poi.label) + ' (' + escHtml(poi.date) + ') - ' + escHtml(poi.street))
      .addTo(poiLayerGroup);
    poiMarkersMap.set(poi.id, m);
  }
  dbGetAll('pois').then(pois => pois.forEach(renderPoiMarker)).catch(() => {});

  const poiModal = document.getElementById('poi-modal');
  const poiInput = document.getElementById('poi-input');
  let pendingPoi = null;

  document.getElementById('tp-btn-poi').onclick = () => {
    const nowStr = new Date().toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' });
    const st = document.getElementById('street-name')?.textContent || 'Ubicación GPS';
    pendingPoi = { id: Date.now(), lat: Number(lastLat.toFixed(6)), lon: Number(lastLon.toFixed(6)), date: nowStr, street: st };
    document.getElementById('poi-meta').textContent = nowStr + ' • ' + st;
    poiInput.value = 'AUTO'; poiModal.classList.add('open');
    setTimeout(() => { poiInput.focus(); poiInput.select(); }, 80);
  };
  document.getElementById('btn-close-poi').onclick = () => poiModal.classList.remove('open');
  document.getElementById('btn-save-poi').onclick = async () => {
    if (!pendingPoi) return;
    pendingPoi.label = (poiInput.value || 'AUTO').trim() || 'AUTO';
    await dbPut('pois', pendingPoi);
    if (!poisVisible) { poisVisible = true; localStorage.setItem('rv_pois_visible', 'true'); poiLayerGroup.addTo(map); }
    renderPoiMarker(pendingPoi); poiModal.classList.remove('open');
    if (typeof speakText === 'function') speakText('Punto ' + pendingPoi.label + ' guardado');
    pendingPoi = null;
  };

  async function shareFilesUniversal(files, title) {
    if (navigator.canShare && navigator.canShare({ files })) {
      try { await navigator.share({ files, title }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    if (files.length > 1 && navigator.canShare && navigator.canShare({ files: [files[0]] })) {
      try { await navigator.share({ files: [files[0]], title }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    files.forEach(file => { const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); });
  }

  async function shareTripFiles(trip) {
    const kmlCoords = trip.points.map(p => p[1] + ',' + p[0] + ',0').join('\n');
    const kml = '<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://opengis.net' + '/kml/2.2"><Document><name>' + escHtml(trip.route) + '</name><Placemark><name>' + escHtml(trip.date) + ' (' + trip.km + ' km)</name><LineString><coordinates>' + kmlCoords + '</coordinates></LineString></Placemark></Document></kml>';
    const gpxPts = trip.points.map(p => '<trkpt lat="' + p[0] + '" lon="' + p[1] + '"><time>' + new Date(p[2] || trip.id).toISOString() + '</time></trkpt>').join('');
    const gpx = '<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="RadarVial" xmlns="http://topografix.com' + '/GPX/1/1"><trk><name>' + escHtml(trip.route) + '</name><trkseg>' + gpxPts + '</trkseg></trk></gpx>';
    const slug = trip.date.replace(/[\/:,\s]+/g, '_');
    await shareFilesUniversal([new File([kml], 'recorrido_' + slug + '.kml', { type: 'text/plain' }), new File([gpx], 'recorrido_' + slug + '.gpx', { type: 'text/plain' })], 'Recorrido ' + trip.date);
  }

  document.getElementById('btn-export-csv').onclick = async () => {
    const pois = await dbGetAll('pois');
    if (!pois.length) { if (typeof speakText === 'function') speakText('No hay puntos guardados'); return; }
    const escCsv = v => '"' + String(v).replace(/["<>{}|]/g, '').trim() + '"';
    const rows = ['Nombre,Fecha,Calle,Latitud,Longitud'];
    pois.forEach(p => rows.push([escCsv(p.label), escCsv(p.date), escCsv(p.street), p.lat, p.lon].join(',')));
    const slug = new Date().toLocaleDateString('es-AR').replace(/\//g, '-');
    await shareFilesUniversal([new File([rows.join('\n')], 'pois_' + slug + '.csv', { type: 'text/plain' })], 'POIs Radar Vial');
  };

  const modal = document.getElementById('trips-modal'), listEl = document.getElementById('tp-list'), toolbarEl = document.getElementById('tp-toolbar');
  const tabTrips = document.getElementById('tab-trips'), tabPois = document.getElementById('tab-pois'), chkShowPois = document.getElementById('chk-show-pois');
  chkShowPois.checked = poisVisible;
  chkShowPois.onchange = () => {
    poisVisible = chkShowPois.checked; localStorage.setItem('rv_pois_visible', String(poisVisible));
    if (poisVisible) poiLayerGroup.addTo(map); else map.removeLayer(poiLayerGroup);
  };

  function centerTemporarily(latlngs) {
    modal.classList.remove('open'); window._tpFocusLock = true; map.invalidateSize();
    if (latlngs.length === 1) map.setView(latlngs[0], 17, { _tpForce: true });
    else { const b = L.latLngBounds(latlngs); map.setView(b.getCenter(), Math.min(16, map.getBoundsZoom(b, false, new L.Point(160, 160))), { _tpForce: true }); }
    setTimeout(() => { window._tpFocusLock = false; }, 6000);
  }

  function makeBtn(txt, bg, fn) {
    const b = document.createElement('button');
    b.className = 't-btn'; b.style.background = bg; b.textContent = txt; b.onclick = fn;
    return b;
  }

  async function renderTripsTab() {
    tabTrips.classList.add('active'); tabPois.classList.remove('active'); toolbarEl.style.display = 'none';
    const trips = await dbGetAll('trips');
    listEl.textContent = trips.length ? '' : 'No hay recorridos grabados.';
    trips.forEach(t => {
      const card = document.createElement('div'); card.className = 'trip-card';
      const top = document.createElement('div'); top.className = 'trip-top';
      const lbl = document.createElement('label'); lbl.className = 'chk-wrap';
      const chk = document.createElement('input'); chk.type = 'checkbox'; chk.checked = visibleTripIds.has(t.id);
      chk.onchange = () => toggleTripOnMap(t, chk.checked);
      const spDate = document.createElement('span'); spDate.className = 'trip-date'; spDate.textContent = t.date;
      lbl.append(chk, spDate);
      const spKm = document.createElement('span'); spKm.className = 'trip-km'; spKm.textContent = t.km + ' km';
      top.append(lbl, spKm);
      const rt = document.createElement('div'); rt.className = 'trip-route'; rt.textContent = t.route;
      const btns = document.createElement('div'); btns.className = 'trip-btns';
      const bFocus = makeBtn('🎯 Enfocar', '#2563eb', () => {
        if (!chk.checked) { chk.checked = true; toggleTripOnMap(t, true); }
        const pts = t.points.map(p => [Number(p[0]), Number(p[1])]);
        if (pts.length >= 2) centerTemporarily(pts);
      });
      const bShare = makeBtn('📤 Enviar', '#16a34a', () => shareTripFiles(t));
      const bDel = makeBtn('🗑', '#dc2626', async () => { toggleTripOnMap(t, false); await dbDel('trips', t.id); card.remove(); });
      bDel.style.flex = '0 0 40px';
      btns.append(bFocus, bShare, bDel); card.append(top, rt, btns); listEl.appendChild(card);
    });
  }

  async function renderPoisTab() {
    tabPois.classList.add('active'); tabTrips.classList.remove('active'); toolbarEl.style.display = 'flex'; chkShowPois.checked = poisVisible;
    const pois = await dbGetAll('pois');
    listEl.textContent = pois.length ? '' : 'No hay POIs guardados.';
    pois.forEach(p => {
      const card = document.createElement('div'); card.className = 'trip-card';
      const top = document.createElement('div'); top.className = 'trip-top';
      const spLbl = document.createElement('span'); spLbl.className = 'trip-date'; spLbl.textContent = '📍 ' + p.label;
      const spDate = document.createElement('span'); spDate.className = 'trip-km'; spDate.textContent = p.date;
      top.append(spLbl, spDate);
      const rt = document.createElement('div'); rt.className = 'trip-route'; rt.textContent = p.street;
      const btns = document.createElement('div'); btns.className = 'trip-btns';
      const bFocus = makeBtn('🎯 Ver mapa', '#2563eb', () => {
        if (!poisVisible) { poisVisible = true; chkShowPois.checked = true; localStorage.setItem('rv_pois_visible', 'true'); poiLayerGroup.addTo(map); }
        centerTemporarily([[p.lat, p.lon]]);
        if (poiMarkersMap.has(p.id)) poiMarkersMap.get(p.id).openPopup();
      });
      const bMaps = makeBtn('Ir (Maps)', '#0d9488', () => {
        window.open('https://google.com' + '/maps/dir/?api=1&destination=' + p.lat + ',' + p.lon, '_blank');
      });
      const bDel = makeBtn('🗑', '#dc2626', async () => {
        await dbDel('pois', p.id);
        if (poiMarkersMap.has(p.id)) { poiLayerGroup.removeLayer(poiMarkersMap.get(p.id)); poiMarkersMap.delete(p.id); }
        card.remove();
      });
      bDel.style.flex = '0 0 40px';
      btns.append(bFocus, bMaps, bDel); card.append(top, rt, btns); listEl.appendChild(card);
    });
  }

  document.getElementById('tp-btn-trips').onclick = () => { modal.classList.add('open'); renderTripsTab(); };
  tabTrips.onclick = renderTripsTab;
  tabPois.onclick = renderPoisTab;
  document.getElementById('btn-close-modal').onclick = () => modal.classList.remove('open');
})();

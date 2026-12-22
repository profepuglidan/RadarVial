/* tracker_pro.js v5.0 - Parte 1: UI, Estilos, IndexedDB y Velocidades Maximas */
(function () {
  if (window._trackerProLoaded) return;
  window._trackerProLoaded = true;

  const TOMTOM_API_KEY = ""; // Pegar clave gratuita de TomTom aqui para trafico en vivo y alerta a 2 km

  const style = document.createElement('style');
  style.textContent = `
    #limit-sign { width: 152px !important; height: 152px !important; border-width: 14px !important; }
    #limit-number { font-size: 70px !important; }
    #speed-val { font-size: clamp(40px, 11.5vw, 54px) !important; font-variant-numeric: tabular-nums; }
    #odo-val { font-size: clamp(36px, 10.5vw, 48px) !important; font-variant-numeric: tabular-nums; }
    #bottom-card { flex-direction: column !important; padding: 10px 10px 12px 10px !important; gap: 10px; }
    .tp-cols-wrap { display: flex; width: 100%; align-items: stretch; }
    #reset-odo-btn { display: none !important; }
    .tp-bottom-bar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; width: 100%; }
    .tp-act-btn {
      height: 40px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.2);
      background: #1e293b; color: #f8fafc; font-size: clamp(11px, 3.1vw, 13px); font-weight: 800;
      display: flex; align-items: center; justify-content: center; gap: 4px; cursor: pointer;
      white-space: nowrap; overflow: hidden; padding: 0 4px;
    }
    .tp-act-btn:active { transform: scale(0.95); }
    #tp-btn-poi { background: #0f766e; border-color: #5eead4; }
    #tp-btn-rec .rec-dot { width: 8px; height: 8px; border-radius: 50%; background: #ef4444; flex-shrink: 0; }
    #tp-btn-rec.recording { background: #dc2626; border-color: #fca5a5; animation: pulseRec 1.4s infinite; }
    #tp-btn-rec.recording .rec-dot { background: #fff; }
    #tp-btn-reset.confirm { background: #dc2626; border-color: #facc15; }
    @keyframes pulseRec { 0%,100%{box-shadow:0 0 0 0 rgba(220,38,38,.7)} 50%{box-shadow:0 0 0 6px rgba(220,38,38,0)} }
    .tp-modal { position: fixed; inset: 0; z-index: 1200; background: rgba(2,6,23,.88); display: none; padding: 14px; }
    .tp-modal.open { display: flex; }
    .modal-box { background: #0f172a; border: 1px solid rgba(255,255,255,.2); border-radius: 20px; width: 100%; max-width: 500px; margin: auto; max-height: 86vh; display: flex; flex-direction: column; overflow: hidden; }
    .modal-header { padding: 14px 16px; border-bottom: 1px solid rgba(255,255,255,.12); display: flex; justify-content: space-between; align-items: center; }
    .tp-tabs { display: flex; border-bottom: 1px solid rgba(255,255,255,.12); background: #1e293b; }
    .tp-tab { flex: 1; padding: 11px; text-align: center; font-size: 13px; font-weight: 800; color: #94a3b8; border: none; background: none; cursor: pointer; }
    .tp-tab.active { color: #fff; border-bottom: 3px solid #38bdf8; background: #0f172a; }
    #tp-list { padding: 12px; overflow-y: auto; flex: 1; display: flex; flex-direction: column; gap: 10px; }
    .trip-card { background: #1e293b; border-radius: 12px; padding: 12px; border: 1px solid rgba(255,255,255,.1); }
    .trip-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; gap: 6px; }
    .trip-date { font-size: 12px; font-weight: 700; color: #38bdf8; }
    .trip-km { font-size: 13px; font-weight: 800; color: #f8fafc; }
    .trip-route { font-size: 13px; color: #cbd5e1; margin-bottom: 8px; }
    .trip-btns { display: flex; gap: 6px; }
    .t-btn { flex: 1; padding: 8px 6px; border-radius: 8px; border: none; font-size: 12px; font-weight: 700; color: #fff; cursor: pointer; }
    .poi-toolbar { display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; background: #1e293b; border-radius: 10px; border: 1px solid rgba(255,255,255,.1); }
    .poi-chk-lbl { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; color: #f8fafc; cursor: pointer; }
    .poi-chk-lbl input { width: 18px; height: 18px; accent-color: #38bdf8; }
    #poi-input { width: 100%; padding: 12px; border-radius: 10px; border: 1px solid #38bdf8; background: #1e293b; color: #fff; font-size: 16px; font-weight: 700; margin: 12px 0; user-select: text; }
    .poi-pin { width: 22px; height: 22px; background: #0d9488; border: 3px solid #fff; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); box-shadow: 0 2px 6px rgba(0,0,0,.6); }
    #traffic-alert { position: fixed; top: 238px; left: 14px; right: 14px; z-index: 950; background: rgba(153,27,27,.95); border: 2px solid #f87171; border-radius: 12px; padding: 8px 12px; color: #fff; font-size: 13px; font-weight: 800; text-align: center; display: none; }
  `;
  document.head.appendChild(style);

  const card = document.getElementById('bottom-card');
  const colSpeed = document.getElementById('col-speed');
  const colOdo = document.getElementById('col-odo');
  if (card && colSpeed && colOdo) {
    const wrap = document.createElement('div');
    wrap.className = 'tp-cols-wrap';
    wrap.appendChild(colSpeed);
    wrap.appendChild(colOdo);
    card.innerHTML = '';
    card.appendChild(wrap);
    card.insertAdjacentHTML('beforeend', `
      <div class="tp-bottom-bar">
        <button id="tp-btn-poi" class="tp-act-btn">📍 POI</button>
        <button id="tp-btn-trips" class="tp-act-btn">📁 Viajes</button>
        <button id="tp-btn-rec" class="tp-act-btn"><span class="rec-dot"></span><span id="tp-rec-lbl">REC</span></button>
        <button id="tp-btn-reset" class="tp-act-btn">↻ 0.0</button>
      </div>
    `);
  }

  document.body.insertAdjacentHTML('beforeend', `
    <div id="traffic-alert">⚠️ Tránsito detenido a 2 km adelante</div>
    <div id="trips-modal" class="tp-modal">
      <div class="modal-box">
        <div class="modal-header"><h3>Guardados</h3><button id="btn-close-modal" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;">✕</button></div>
        <div class="tp-tabs">
          <button id="tab-trips" class="tp-tab active">Recorridos</button>
          <button id="tab-pois" class="tp-tab">POIs</button>
        </div>
        <div id="tp-list"></div>
      </div>
    </div>
    <div id="poi-modal" class="tp-modal">
      <div class="modal-box" style="padding:16px;">
        <div class="modal-header" style="padding:0 0 10px 0;"><h3>Guardar Punto (POI)</h3><button id="btn-close-poi" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;">✕</button></div>
        <div id="poi-meta" style="font-size:12px;color:#94a3b8;margin-top:8px;"></div>
        <input id="poi-input" type="text" maxlength="40" value="AUTO" placeholder="Etiqueta del POI..." />
        <button id="btn-save-poi" class="t-btn" style="background:#0d9488;padding:12px;font-size:14px;">Guardar POI</button>
      </div>
    </div>
  `);

  document.getElementById('tp-btn-reset')?.addEventListener('click', () => {
    const newBtn = document.getElementById('tp-btn-reset');
    if (!newBtn.classList.contains('confirm')) {
      newBtn.classList.add('confirm');
      newBtn.textContent = '¿Cero?';
      setTimeout(() => { newBtn.classList.remove('confirm'); newBtn.textContent = '↻ 0.0'; }, 3000);
    } else {
      odoMeters = 0;
      localStorage.setItem('rv_odo_meters', '0');
      if (typeof updateOdometerUI === 'function') updateOdometerUI();
      newBtn.classList.remove('confirm');
      newBtn.textContent = '↻ 0.0';
      if (typeof playBeep === 'function') playBeep(660, 0.1);
    }
  });

  // Parte 2: Zoom Libre, IndexedDB, Motor Universal de Velocidades Maximas y Trafico 2km
  const origSetView = map.setView.bind(map);
  map.setView = function (center, zoom, opts) {
    if (opts && opts._tpForce) return origSetView(center, zoom, opts);
    return origSetView(center, map.getZoom(), opts);
  };
  const colSpdEl = document.getElementById('col-speed');
  if (colSpdEl) {
    colSpdEl.onclick = () => {
      userPanning = false;
      origSetView([lastLat, lastLon], 16, { animate: true, _tpForce: true });
    };
  }
  map.on('zoomstart', () => {
    userPanning = true;
    clearTimeout(panTimer);
    panTimer = setTimeout(() => { userPanning = false; }, 6000);
  });

  const DB_NAME = 'RadarVialDB', DB_VER = 2;
  function openDB() {
    return new Promise((res, rej) => {
      const req = indexedDB.open(DB_NAME, DB_VER);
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

  function fastDistM(lat1, lon1, lat2, lon2) {
    const x = (lon2 - lon1) * 91600;
    const y = (lat2 - lat1) * 111320;
    return Math.sqrt(x * x + y * y);
  }

  function segDistAndAngle(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1;
    let t = (dx === 0 && dy === 0) ? 0 : ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy);
    t = Math.max(0, Math.min(1, t));
    const dist = fastDistM(px, py, x1 + t * dx, y1 + t * dy);
    const angle = (Math.atan2(dy * 91600, dx * 111320) * 180 / Math.PI + 360) % 360;
    return { dist, angle };
  }

  function angleDiff(a, b) {
    const d = Math.abs(a - b) % 360;
    return d > 180 ? 360 - d : d;
  }

  const wayCache = new Map();
  let lastWayId = null, lastWayLayer = '0', candidateWayId = null, candidateCount = 0;

  window.queryRoadData = async function (lat, lon) {
    const now = Date.now();
    if (now - lastOverpassQuery < 4200) return;
    lastOverpassQuery = now;
    const q = `[out:json][timeout:4];(way(around:45,${lat},${lon})["highway"];node(around:450,${lat},${lon})["highway"="speed_camera"];);out geom;`;
    try {
      const res = await fetch(`https://overpass-api.de/api/interpreter?data=${encodeURIComponent(q)}`);
      if (!res.ok) return;
      const data = await res.json();
      const els = data.elements || [];
      let bestWay = null, bestScore = Infinity;

      for (const el of els) {
        if (el.type === 'node' && el.tags?.highway === 'speed_camera') {
          if (!knownRadars.some(r => r.id === el.id)) {
            knownRadars.push({ id: el.id, lat: el.lat, lon: el.lon });
            localStorage.setItem('rv_radars_v5', JSON.stringify(knownRadars.slice(-300)));
            if (typeof renderRadarsOnMap === 'function') renderRadarsOnMap();
          }
          continue;
        }
        if (el.type !== 'way' || !el.tags?.highway || !el.geometry) continue;
        const hw = el.tags.highway;
        if (['footway', 'cycleway', 'path', 'steps', 'pedestrian'].includes(hw)) continue;

        let minSegD = Infinity, segAng = 0;
        for (let i = 0; i < el.geometry.length - 1; i++) {
          const g1 = el.geometry[i], g2 = el.geometry[i + 1];
          const r = segDistAndAngle(lat, lon, g1.lat, g1.lon, g2.lat, g2.lon);
          if (r.dist < minSegD) { minSegD = r.dist; segAng = r.angle; }
        }
        if (minSegD > 40) continue;

        if (currentSpeed >= 15) {
          const diff = Math.min(angleDiff(heading, segAng), angleDiff(heading, (segAng + 180) % 360));
          if (diff > 35) continue;
        }

        const wLayer = el.tags.layer || (el.tags.bridge === 'yes' ? '1' : '0');
        let score = minSegD;
        if (el.id === lastWayId) score -= 8;
        if (wLayer !== lastWayLayer && !hw.endsWith('_link')) score += 15;
        if (score < bestScore) { bestScore = score; bestWay = { el, dist: minSegD, layer: wLayer }; }
      }

      if (bestWay) {
        const w = bestWay.el;
        if (w.id !== lastWayId && bestWay.dist > 12) {
          if (candidateWayId !== w.id) { candidateWayId = w.id; candidateCount = 1; return; }
          if (++candidateCount < 2) return;
        }
        lastWayId = w.id; lastWayLayer = bestWay.layer; candidateWayId = null;

        let info = wayCache.get(w.id);
        if (!info) {
          const name = w.tags.name || 'Calle / Ruta';
          const isCol = /colectora|lateral/i.test(name) || w.tags.highway === 'service';
          let lim = null, off = false;
          if (w.tags.maxspeed) {
            const d = String(w.tags.maxspeed).replace(/\D/g, '');
            if (d) { lim = parseInt(d, 10); off = true; }
          }
          if (!lim) {
            if (isCol || w.tags.zone === '30') lim = 40;
            else if (w.tags.highway === 'living_street') lim = 20;
            else if (['primary', 'secondary', 'tertiary'].includes(w.tags.highway)) lim = 60;
            else if (w.tags.highway === 'trunk' || w.tags.highway === 'trunk_link') lim = isInsideCABA(lat, lon) ? 80 : 110;
            else if (w.tags.highway === 'motorway' || w.tags.highway === 'motorway_link') lim = isInsideCABA(lat, lon) ? 100 : 120;
            else lim = 40;
          }
          info = { lim, off, name };
          wayCache.set(w.id, info);
        }
        applySpeedLimit(info.lim, info.off, info.name);
      }
    } catch (e) {}
  };

  if (TOMTOM_API_KEY) {
    map.createPane('trafficPane').style.zIndex = 450;
    L.tileLayer(`https://api.tomtom.com/traffic/map/4/tile/flow/relative0/{z}/{x}/{y}.png?key=${TOMTOM_API_KEY}`, {
      pane: 'trafficPane', opacity: 0.75
    }).addTo(map);
  }

  // Parte 3: Grabacion RAM->IndexedDB, Tilde en Recorridos, POIs Independientes + CSV y WhatsApp
  let isRecording = false, sessionId = null, startTimeStr = '', startStreet = '', endStreet = '';
  let ramPoints = [], tripMeters = 0, liveLine = null;
  let poisVisible = localStorage.getItem('rv_pois_visible') !== 'false';
  const poiMarkersMap = new Map();
  const poiLayerGroup = L.layerGroup().addTo(map);
  const activeTripLayers = new Map();
  const tripColors = ['#facc15', '#a855f7', '#fb923c', '#4ade80', '#f472b6'];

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

  function renderPoiMarker(poi) {
    if (poiMarkersMap.has(poi.id)) poiLayerGroup.removeLayer(poiMarkersMap.get(poi.id));
    if (!poisVisible) return;
    const icon = L.divIcon({ className: '', html: '<div class="poi-pin"></div>', iconSize: new L.Point(22, 22), iconAnchor: new L.Point(11, 22) });
    const m = L.marker([poi.lat, poi.lon], { icon })
      .bindPopup(`<b>${escHtml(poi.label)}</b><br><small>${escHtml(poi.date)}<br>${escHtml(poi.street)}</small>`)
      .addTo(poiLayerGroup);
    poiMarkersMap.set(poi.id, m);
  }

  async function syncAllPoisMap() {
    poiLayerGroup.clearLayers();
    poiMarkersMap.clear();
    if (!poisVisible) return;
    const pois = await dbGetAll('pois');
    pois.forEach(renderPoiMarker);
  }
  syncAllPoisMap();

  async function flushTripToDB(completed) {
    if (!sessionId || ramPoints.length < 2) return;
    const cleanPts = completed ? simplifyDP(ramPoints, 3) : ramPoints;
    await dbPut('trips', {
      id: sessionId,
      date: startTimeStr,
      route: `${startStreet || 'Origen'} → ${endStreet || 'Destino'}`,
      km: (tripMeters / 1000).toFixed(2),
      points: cleanPts,
      completed
    });
  }

  const btnRec = document.getElementById('tp-btn-rec');
  const recLbl = document.getElementById('tp-rec-lbl');
  btnRec?.addEventListener('click', async () => {
    if (!isRecording) {
      isRecording = true;
      sessionId = Date.now();
      startTimeStr = new Date().toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' });
      startStreet = document.getElementById('street-name')?.textContent || 'Inicio';
      endStreet = startStreet;
      ramPoints = [[Number(lastLat.toFixed(6)), Number(lastLon.toFixed(6)), Date.now()]];
      tripMeters = 0;
      btnRec.classList.add('recording');
      recLbl.textContent = 'STOP';
      if (liveLine) map.removeLayer(liveLine);
      liveLine = L.polyline([[lastLat, lastLon]], { color: '#38bdf8', weight: 5, renderer: L.canvas() }).addTo(map);
      if (typeof speakText === 'function') speakText('Grabación iniciada');
    } else {
      isRecording = false;
      btnRec.classList.remove('recording');
      recLbl.textContent = 'REC';
      await flushTripToDB(true);
      sessionId = null; ramPoints = [];
      if (typeof speakText === 'function') speakText('Recorrido guardado');
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && isRecording) flushTripToDB(false);
  });

  const origWatch = navigator.geolocation.watchPosition.bind(navigator.geolocation);
  navigator.geolocation.watchPosition = function (success, error, opts) {
    return origWatch(pos => {
      success(pos);
      if (!isRecording) return;
      const lat = pos.coords.latitude, lon = pos.coords.longitude;
      const spd = (pos.coords.speed || 0) * 3.6;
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

  const poiModal = document.getElementById('poi-modal');
  const poiInput = document.getElementById('poi-input');
  let pendingPoi = null;

  document.getElementById('tp-btn-poi')?.addEventListener('click', () => {
    const nowStr = new Date().toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' });
    const st = document.getElementById('street-name')?.textContent || 'Ubicación GPS';
    pendingPoi = { id: Date.now(), lat: Number(lastLat.toFixed(6)), lon: Number(lastLon.toFixed(6)), date: nowStr, street: st };
    document.getElementById('poi-meta').textContent = `${nowStr} • ${st}`;
    poiInput.value = 'AUTO';
    poiModal.classList.add('open');
    setTimeout(() => { poiInput.focus(); poiInput.select(); }, 80);
  });

  document.getElementById('btn-close-poi').onclick = () => poiModal.classList.remove('open');
  document.getElementById('btn-save-poi').onclick = async () => {
    if (!pendingPoi) return;
    pendingPoi.label = (poiInput.value || 'AUTO').trim() || 'AUTO';
    await dbPut('pois', pendingPoi);
    if (!poisVisible) { poisVisible = true; localStorage.setItem('rv_pois_visible', 'true'); await syncAllPoisMap(); }
    else renderPoiMarker(pendingPoi);
    poiModal.classList.remove('open');
    if (typeof speakText === 'function') speakText(`Punto ${pendingPoi.label} guardado`);
    pendingPoi = null;
  };

  async function shareFilesGeneric(files, title, text) {
    if (navigator.canShare && navigator.canShare({ files })) {
      try { await navigator.share({ title, text, files }); return; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    files.forEach(f => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(f);
      a.download = f.name;
      a.click();
    });
  }

  async function shareTripWhatsApp(trip) {
    const kmlCoords = trip.points.map(p => `${p[1]},${p[0]},0`).join('\n');
    const kml = `<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>${escHtml(trip.route)}</name><Placemark><name>${escHtml(trip.date)} (${trip.km} km)</name><LineString><coordinates>${kmlCoords}</coordinates></LineString></Placemark></Document></kml>`;
    const gpxPts = trip.points.map(p => `<trkpt lat="${p[0]}" lon="${p[1]}"><time>${new Date(p[2] || trip.id).toISOString()}</time></trkpt>`).join('');
    const gpx = `<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="RadarVialCABA" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>${escHtml(trip.route)}</name><trkseg>${gpxPts}</trkseg></trk></gpx>`;
    const slug = trip.date.replace(/[\/:,\s]+/g, '_');
    const fKml = new File([kml], `recorrido_${slug}.kml`, { type: 'text/xml' });
    const fGpx = new File([gpx], `recorrido_${slug}.gpx`, { type: 'text/xml' });
    const p0 = trip.points[0], pN = trip.points[trip.points.length - 1];
    const gmaps = 'https://www.google.com' + `/maps/dir/?api=1&origin=${p0[0]},${p0[1]}&destination=${pN[0]},${pN[1]}`;
    await shareFilesGeneric([fKml, fGpx], `Recorrido ${trip.date}`, `${trip.route} (${trip.km} km)\nVer en Maps: ${gmaps}`);
  }

  async function exportPoisCsv() {
    const pois = await dbGetAll('pois');
    if (!pois.length) { if (typeof speakText === 'function') speakText('No hay POIs guardados'); return; }
    const escCsv = v => `"${String(v).replace(/"/g, '""')}"`;
    const rows = ['"Nombre","Fecha","Calle","Latitud","Longitud"'];
    pois.forEach(p => rows.push([escCsv(p.label), escCsv(p.date), escCsv(p.street), p.lat, p.lon].join(',')));
    const csv = '\uFEFF' + rows.join('\n');
    const slug = new Date().toISOString().slice(0, 10);
    const fCsv = new File([csv], `pois_${slug}.csv`, { type: 'text/csv' });
    await shareFilesGeneric([fCsv], 'POIs Radar Vial', 'Listado de puntos guardados (CSV)');
  }

  const modal = document.getElementById('trips-modal');
  const listEl = document.getElementById('tp-list');
  const tabTrips = document.getElementById('tab-trips');
  const tabPois = document.getElementById('tab-pois');

  async function renderTripsTab() {
    tabTrips.classList.add('active'); tabPois.classList.remove('active');
    const trips = await dbGetAll('trips');
    listEl.innerHTML = trips.length ? '' : '<p style="text-align:center;color:#94a3b8;padding:20px;">No hay recorridos grabados.</p>';
    trips.forEach((t, idx) => {
      const checked = activeTripLayers.has(t.id) ? 'checked' : '';
      const card = document.createElement('div');
      card.className = 'trip-card';
      card.innerHTML = `
        <div class="trip-top">
          <label class="poi-chk-lbl"><input type="checkbox" data-act="chk" ${checked}><span>${escHtml(t.date)}</span></label>
          <span class="trip-km">${escHtml(t.km)} km</span>
        </div>
        <div class="trip-route">${escHtml(t.route)}</div>
        <div class="trip-btns">
          <button class="t-btn" style="background:#2563eb" data-act="focus">🎯 Enfocar</button>
          <button class="t-btn" style="background:#16a34a" data-act="share">WhatsApp / Drive</button>
          <button class="t-btn" style="background:#dc2626;flex:0 0 40px" data-act="del">🗑</button>
        </div>`;
      card.querySelector('[data-act="chk"]').onchange = e => {
        if (e.target.checked) {
          const pts = t.points.map(p => [Number(p[0]), Number(p[1])]);
          const col = tripColors[idx % tripColors.length];
          const layer = L.polyline(pts, { color: col, weight: 6, opacity: 0.9 }).addTo(map);
          activeTripLayers.set(t.id, layer);
        } else if (activeTripLayers.has(t.id)) {
          map.removeLayer(activeTripLayers.get(t.id));
          activeTripLayers.delete(t.id);
        }
      };
      card.querySelector('[data-act="focus"]').onclick = () => {
        const chk = card.querySelector('[data-act="chk"]');
        if (!chk.checked) { chk.checked = true; chk.onchange({ target: chk }); }
        modal.classList.remove('open');
        const layer = activeTripLayers.get(t.id);
        if (layer) {
          userPanning = true;
          clearTimeout(panTimer);
          panTimer = setTimeout(() => { userPanning = false; }, 10000);
          origSetView(layer.getBounds().getCenter(), 14, { animate: true, _tpForce: true });
        }
      };
      card.querySelector('[data-act="share"]').onclick = () => shareTripWhatsApp(t);
      card.querySelector('[data-act="del"]').onclick = async () => {
        if (activeTripLayers.has(t.id)) { map.removeLayer(activeTripLayers.get(t.id)); activeTripLayers.delete(t.id); }
        await dbDel('trips', t.id);
        card.remove();
      };
      listEl.appendChild(card);
    });
  }

  async function renderPoisTab() {
    tabPois.classList.add('active'); tabTrips.classList.remove('active');
    const pois = await dbGetAll('pois');
    listEl.innerHTML = `
      <div class="poi-toolbar">
        <label class="poi-chk-lbl"><input type="checkbox" id="chk-all-pois" ${poisVisible ? 'checked' : ''}><span>Mostrar POIs en el mapa</span></label>
        <button id="btn-export-csv" class="t-btn" style="flex:0 0 auto;background:#16a34a;padding:7px 12px;">📤 CSV</button>
      </div>`;
    listEl.querySelector('#chk-all-pois').onchange = async e => {
      poisVisible = e.target.checked;
      localStorage.setItem('rv_pois_visible', String(poisVisible));
      await syncAllPoisMap();
    };
    listEl.querySelector('#btn-export-csv').onclick = exportPoisCsv;

    if (!pois.length) {
      listEl.insertAdjacentHTML('beforeend', '<p style="text-align:center;color:#94a3b8;padding:20px;">No hay POIs guardados.</p>');
      return;
    }
    pois.forEach(p => {
      const card = document.createElement('div');
      card.className = 'trip-card';
      card.innerHTML = `
        <div class="trip-top"><span class="trip-date">📍 ${escHtml(p.label)}</span><span class="trip-km">${escHtml(p.date)}</span></div>
        <div class="trip-route">${escHtml(p.street)}</div>
        <div class="trip-btns">
          <button class="t-btn" style="background:#2563eb" data-act="map">🎯 Ver mapa</button>
          <button class="t-btn" style="background:#0d9488" data-act="gmaps">Ir (Maps)</button>
          <button class="t-btn" style="background:#dc2626;flex:0 0 40px" data-act="del">🗑</button>
        </div>`;
      card.querySelector('[data-act="map"]').onclick = async () => {
        if (!poisVisible) { poisVisible = true; localStorage.setItem('rv_pois_visible', 'true'); await syncAllPoisMap(); }
        modal.classList.remove('open');
        userPanning = true;
        clearTimeout(panTimer);
        panTimer = setTimeout(() => { userPanning = false; }, 10000);
        origSetView([p.lat, p.lon], 17, { animate: true, _tpForce: true });
        if (poiMarkersMap.has(p.id)) poiMarkersMap.get(p.id).openPopup();
      };
      card.querySelector('[data-act="gmaps"]').onclick = () => {
        const baseMaps = 'https://www.google.com' + '/maps/dir/?api=1&destination=';
        window.open(`${baseMaps}${p.lat},${p.lon}`, '_blank');
      };
      card.querySelector('[data-act="del"]').onclick = async () => {
        await dbDel('pois', p.id);
        if (poiMarkersMap.has(p.id)) { poiLayerGroup.removeLayer(poiMarkersMap.get(p.id)); poiMarkersMap.delete(p.id); }
        card.remove();
      };
      listEl.appendChild(card);
    });
  }

  document.getElementById('tp-btn-trips')?.addEventListener('click', () => { modal.classList.add('open'); renderTripsTab(); });
  tabTrips.onclick = renderTripsTab;
  tabPois.onclick = renderPoisTab;
  document.getElementById('btn-close-modal').onclick = () => modal.classList.remove('open');
})();


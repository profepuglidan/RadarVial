/* tracker_pro.js v6.1 - Optimizado, Anti-Suspension J4+, Reanudacion Automatica y Filtro Autopista/Colectora */
(function () {
  if (window._trackerProLoaded) return;
  window._trackerProLoaded = true;

  const TOMTOM_API_KEY = ""; // Opcional: clave gratuita TomTom para alerta a 2 km
  const RESUME_WINDOW_MS = 45 * 60 * 1000; // 45 min para retomar viaje interrumpido

  const style = document.createElement('style');
  style.textContent = [
    '#limit-sign { width:152px !important; height:152px !important; border-width:14px !important; top:76px !important; left:12px !important; }',
    '#limit-number { font-size:70px !important; letter-spacing:-3px !important; }',
    '#radar-alert { left:174px !important; top:76px !important; }',
    '#bottom-card { flex-direction:column !important; padding:10px 10px 12px 10px !important; gap:10px !important; }',
    '#tp-metrics-row { display:flex; width:100%; align-items:stretch; }',
    '#col-speed, #col-odo { flex:1; min-width:0; cursor:pointer; }',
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
    '#tp-btn-recenter { position:fixed; right:14px; bottom:168px; z-index:1050; background:#0284c7; color:#fff; border:2px solid #bae6fd; border-radius:999px; padding:10px 16px; font-size:13px; font-weight:800; box-shadow:0 6px 18px rgba(0,0,0,.65); display:none; align-items:center; gap:6px; cursor:pointer; }',
    '#tp-btn-recenter.show { display:flex; }',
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
    Array.from(bottomCard.children).forEach(ch => {
      if (ch !== colSpeed && ch !== colOdo) ch.style.display = 'none';
    });
    const metricsRow = document.createElement('div');
    metricsRow.id = 'tp-metrics-row';
    metricsRow.appendChild(colSpeed);
    metricsRow.appendChild(colOdo);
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
    '<button id="tp-btn-recenter">🎯 Mi ubicación</button>' +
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

  let dbPromise = null;
  function getDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((res, rej) => {
      const req = indexedDB.open('RadarVialDB', 2);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('trips')) db.createObjectStore('trips', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('pois')) db.createObjectStore('pois', { keyPath: 'id' });
      };
      req.onsuccess = e => {
        const db = e.target.result;
        db.onversionchange = () => { db.close(); dbPromise = null; };
        res(db);
      };
      req.onerror = e => { dbPromise = null; rej(e.target.error); };
    });
    return dbPromise;
  }
  async function dbPut(store, item) {
    const db = await getDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).put(item);
      tx.oncomplete = () => res();
      tx.onerror = e => rej(e.target.error);
    });
  }
  async function dbGetAll(store) {
    const db = await getDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(store, 'readonly');
      const req = tx.objectStore(store).getAll();
      req.onsuccess = () => res((req.result || []).sort((a, b) => b.id - a.id));
      req.onerror = e => rej(e.target.error);
    });
  }
  async function dbDel(store, id) {
    const db = await getDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).delete(id);
      tx.oncomplete = () => res();
      tx.onerror = e => rej(e.target.error);
    });
  }
  function escHtml(s) {
    return String(s).replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&#39;', '"': '&quot;' }[c]));
  }
  function getSafeCoords() {
    const lat = (typeof lastLat === 'number' && !isNaN(lastLat)) ? lastLat : null;
    const lon = (typeof lastLon === 'number' && !isNaN(lastLon)) ? lastLon : null;
    return (lat !== null && lon !== null) ? { lat, lon } : null;
  }

  let wakeLockObj = null, silentAudio = null, silentBlobUrl = null, audioCtx = null;
  function createModulatedWavUrl() {
    const sampleRate = 8000, samples = sampleRate * 2;
    const buf = new ArrayBuffer(44 + samples);
    const view = new DataView(buf);
    const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };
    writeStr(0, 'RIFF'); view.setUint32(4, 36 + samples, true); writeStr(8, 'WAVE');
    writeStr(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true);
    view.setUint16(22, 1, true); view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate, true);
    view.setUint16(32, 1, true); view.setUint16(34, 8, true); writeStr(36, 'data'); view.setUint32(40, samples, true);
    const bytes = new Uint8Array(buf, 44);
    for (let i = 0; i < samples; i++) bytes[i] = 128 + Math.round(Math.sin(i * 0.03) * 2);
    return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
  }
  async function startBackgroundKeepAlive() {
    try {
      if ('wakeLock' in navigator && !wakeLockObj) {
        wakeLockObj = await navigator.wakeLock.request('screen');
        wakeLockObj.addEventListener('release', () => { wakeLockObj = null; });
      }
    } catch (e) {}
    try {
      if (!silentAudio) {
        silentBlobUrl = createModulatedWavUrl();
        silentAudio = new Audio(silentBlobUrl);
        silentAudio.loop = true;
        silentAudio.volume = 0.02;
      }
      await silentAudio.play();
      if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: 'Radar Vial GPS', artist: 'Grabando recorrido activo' });
        navigator.mediaSession.playbackState = 'playing';
      }
    } catch (e) {}
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC && !audioCtx) {
        audioCtx = new AC();
        const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
        osc.frequency.value = 18; gain.gain.value = 0.001;
        osc.connect(gain); gain.connect(audioCtx.destination); osc.start();
      } else if (audioCtx && audioCtx.state === 'suspended') await audioCtx.resume();
    } catch (e) {}
  }
  function stopBackgroundKeepAlive() {
    if (wakeLockObj) { try { wakeLockObj.release(); } catch (e) {} wakeLockObj = null; }
    if (silentAudio) { try { silentAudio.pause(); } catch (e) {} }
    if ('mediaSession' in navigator) { try { navigator.mediaSession.playbackState = 'none'; } catch (e) {} }
    if (audioCtx) { try { audioCtx.close(); } catch (e) {} audioCtx = null; }
  }

  let userCustomZoom = null;
  const recenterBtn = document.getElementById('tp-btn-recenter');
  function setFreeExploreMode(lock) {
    window._tpFocusLock = lock;
    if (recenterBtn) recenterBtn.classList.toggle('show', Boolean(lock));
  }
  function recenterToUser() {
    userCustomZoom = null;
    setFreeExploreMode(false);
    const c = getSafeCoords();
    if (c && typeof map !== 'undefined' && map) {
      map.setView(new L.LatLng(c.lat, c.lon), 16, { _tpResetZoom: true, _tpForce: true });
    }
  }
  if (recenterBtn) recenterBtn.onclick = recenterToUser;

  if (typeof map !== 'undefined' && map) {
    const origSetView = map.setView.bind(map);
    map.setView = function (center, zoom, opts) {
      if (window._tpFocusLock && !opts?._tpForce) return map;
      const targetZoom = (userCustomZoom !== null && !opts?._tpResetZoom) ? userCustomZoom : zoom;
      return origSetView(center, targetZoom, opts);
    };
    map.on('dragstart', () => setFreeExploreMode(true));
    map.on('zoomend', () => { if (!window._tpFocusLock) userCustomZoom = map.getZoom(); });
    const colSpd = document.getElementById('col-speed');
    if (colSpd) colSpd.onclick = recenterToUser;

    if (TOMTOM_API_KEY) {
      map.createPane('trafficPane');
      map.getPane('trafficPane').style.zIndex = 450;
      L.tileLayer('https://api.tomtom.com/traffic/map/4/tile/flow/relative0/{z}/{x}/{y}.png?key=' + TOMTOM_API_KEY, { pane: 'trafficPane', opacity: 0.85, maxZoom: 19 }).addTo(map);
    }
  }

  const wayCache = new Map();
  let spatialCache = { lat: null, lon: null, ways: [], fetching: false };
  let lastWayId = null, lastWayLayer = null, lastWayIsLink = false, lastWayIsHighway = false, lastWayIsColectora = false;
  let candidateWayId = null, candidateCount = 0, querySeqId = 0;

  function fastDistM(lat1, lon1, lat2, lon2) {
    const cosLat = Math.cos(((lat1 + lat2) * 0.5) * 0.0174532925);
    const x = (lon2 - lon1) * 111320 * cosLat;
    const y = (lat2 - lat1) * 111320;
    return Math.hypot(x, y);
  }
  function segDistAndBearing(lat, lon, a, b) {
    const mLon = 111320 * Math.cos(lat * 0.0174532925);
    const ax = a.lon * mLon, ay = a.lat * 111320;
    const bx = b.lon * mLon, by = b.lat * 111320;
    const px = lon * mLon, py = lat * 111320;
    const dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy;
    let t = len2 ? ((px - ax) * dx + (py - ay) * dy) / len2 : 0;
    t = Math.max(0, Math.min(1, t));
    return { dist: Math.hypot(px - (ax + t * dx), py - (ay + t * dy)), brg: (Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360 };
  }
  function angleDiff(a, b) {
    const d = Math.abs(a - b) % 360;
    return d > 180 ? 360 - d : d;
  }
  function isWayColectora(tags) {
    const name = (tags.name || '').toLowerCase();
    const hw = tags.highway || '';
    return name.includes('colectora') || name.includes('lateral') || name.includes('frentista') ||
           hw === 'service' || tags.side_road === 'yes' || tags.frontage_road === 'yes';
  }
  function computeUniversalLimit(tags, lat, lon) {
    const hw = tags.highway || '';
    if (isWayColectora(tags)) return { limit: 40, est: false };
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

  function matchWayFromList(ways, lat, lon) {
    const spd = typeof currentSpeed === 'number' ? currentSpeed : 0;
    const hdg = typeof lastValidHeading === 'number' ? lastValidHeading : null;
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
        if (minAng > 32) continue;
      }

      const tags = w.tags || {};
      const hw = tags.highway || '';
      const wLayer = tags.layer || (tags.bridge === 'yes' ? '1' : '0');
      const isLink = hw.endsWith('_link');
      const isHw = (hw === 'motorway' || hw === 'trunk');
      const isCol = isWayColectora(tags);

      if (lastWayIsHighway && spd > 60 && isCol && !isLink && !lastWayIsLink) continue;
      if (lastWayIsColectora && spd < 58 && isHw && !isLink && !lastWayIsLink) continue;

      let score = minD;
      if (w.id === lastWayId) score -= 14;
      if (lastWayLayer !== null && wLayer !== lastWayLayer && !isLink && !lastWayIsLink) score += 45;
      if (spd > 65 && isHw) score -= 10;
      if (spd < 50 && isCol) score -= 10;

      if (score < bestScore) { bestScore = score; best = { way: w, dist: minD, layer: wLayer, isLink, isHw, isCol }; }
    }
    if (!best) return;

    const wId = best.way.id;
    const isHwyVsColSwitch = (lastWayIsHighway && best.isCol) || (lastWayIsColectora && best.isHw);
    const reqConfirm = isHwyVsColSwitch ? 4 : (best.dist > 13 ? 2 : 1);

    if (wId !== lastWayId && reqConfirm > 1) {
      if (candidateWayId === wId) candidateCount++;
      else { candidateWayId = wId; candidateCount = 1; }
      if (candidateCount < reqConfirm) return;
    }

    lastWayId = wId; lastWayLayer = best.layer; lastWayIsLink = best.isLink;
    lastWayIsHighway = best.isHw; lastWayIsColectora = best.isCol;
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
  }

  async function prefetchSpatialCache(lat, lon) {
    if (spatialCache.fetching) return;
    spatialCache.fetching = true;
    const seq = ++querySeqId;
    const hdg = typeof lastValidHeading === 'number' ? lastValidHeading : null;
    const spd = typeof currentSpeed === 'number' ? currentSpeed : 0;
    let qLat = lat, qLon = lon;
    if (spd > 25 && hdg !== null) {
      const rad = hdg * Math.PI / 180;
      qLat += (180 * Math.cos(rad)) / 111320;
      qLon += (180 * Math.sin(rad)) / (111320 * Math.cos(lat * 0.0174532925));
    }
    const q = `[out:json][timeout:5];way(around:420,${qLat.toFixed(5)},${qLon.toFixed(5)})["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service|motorway_link|trunk_link)$"];out geom;`;
    const endpoints = ['https://overpass-api.de/api/interpreter', 'https://kumi.systems/api/interpreter'];
    for (const url of endpoints) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 4500);
      try {
        const res = await fetch(url, { method: 'POST', body: 'data=' + encodeURIComponent(q), signal: ctrl.signal });
        clearTimeout(timer);
        if (!res.ok || seq !== querySeqId) continue;
        const data = await res.json();
        const ways = (data.elements || []).filter(w => w.geometry && w.geometry.length >= 2);
        spatialCache = { lat: qLat, lon: qLon, ways, fetching: false };
        matchWayFromList(ways, lat, lon);
        return;
      } catch (e) { clearTimeout(timer); }
    }
    spatialCache.fetching = false;
  }

  window.queryRoadData = async function (lat, lon) {
    const distFromCenter = spatialCache.lat !== null ? fastDistM(lat, lon, spatialCache.lat, spatialCache.lon) : Infinity;
    if (spatialCache.ways.length && distFromCenter < 290) {
      matchWayFromList(spatialCache.ways, lat, lon);
      if (distFromCenter > 170) prefetchSpatialCache(lat, lon);
      return;
    }
    await prefetchSpatialCache(lat, lon);
  };

  let lastJamCheck = 0, lastJamAlert = 0;
  async function checkTrafficAhead(lat, lon, hdg, spd) {
    if (!TOMTOM_API_KEY || spd < 20 || hdg === null) return;
    const now = Date.now();
    if (now - lastJamCheck < 30000) return;
    lastJamCheck = now;
    const rad = hdg * Math.PI / 180;
    const fLat = lat + (2000 * Math.cos(rad)) / 111320;
    const fLon = lon + (2000 * Math.sin(rad)) / (111320 * Math.cos(lat * 0.0174532925));
    try {
      const r = await fetch(`https://api.tomtom.com/traffic/services/4/flowSegmentData/absolute/10/json?point=${fLat.toFixed(5)},${fLon.toFixed(5)}&key=${TOMTOM_API_KEY}`);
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

  let isRecording = false, sessionId = null, startTimeStr = '', startStreet = '', endStreet = '';
  let ramPoints = [], tripMeters = 0, liveLine = null, lastFlushTs = 0, unsavedPts = 0;
  const activeTripLayers = new Map();
  const visibleTripIds = new Set(JSON.parse(localStorage.getItem('rv_vis_trips') || '[]'));
  const routeColors = ['#facc15', '#34d399', '#f472b6', '#a78bfa', '#fb923c', '#22d3ee'];

  function simplifyDPIterative(pts, tol = 3) {
    const n = pts.length;
    if (n < 3) return pts;
    const keep = new Uint8Array(n);
    keep[0] = 1; keep[n - 1] = 1;
    const stack = [[0, n - 1]];
    while (stack.length) {
      const [s, e] = stack.pop();
      let maxD = 0, idx = s;
      const [x1, y1] = pts[s], [x2, y2] = pts[e];
      const dx = x2 - x1, dy = y2 - y1, len2 = dx * dx + dy * dy;
      for (let i = s + 1; i < e; i++) {
        let t = len2 ? ((pts[i][0] - x1) * dx + (pts[i][1] - y1) * dy) / len2 : 0;
        t = Math.max(0, Math.min(1, t));
        const d = fastDistM(pts[i][0], pts[i][1], x1 + t * dx, y1 + t * dy);
        if (d > maxD) { maxD = d; idx = i; }
      }
      if (maxD > tol && idx > s && idx < e) {
        keep[idx] = 1;
        stack.push([s, idx], [idx, e]);
      }
    }
    const out = [];
    for (let i = 0; i < n; i++) if (keep[i]) out.push(pts[i]);
    return out;
  }

  function toggleTripOnMap(trip, show) {
    if (typeof map === 'undefined' || !map) return;
    if (activeTripLayers.has(trip.id)) {
      map.removeLayer(activeTripLayers.get(trip.id));
      activeTripLayers.delete(trip.id);
    }
    if (show) {
      visibleTripIds.add(trip.id);
      const latlngs = (trip.points || []).map(p => [Number(p[0]), Number(p[1])]);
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

  function saveSyncEmergencyBackup() {
    if (!isRecording || !sessionId || !ramPoints.length) return;
    try {
      const snapshot = {
        id: sessionId, date: startTimeStr, startStreet, endStreet,
        meters: tripMeters, updatedAt: Date.now(), points: ramPoints.slice(-80)
      };
      localStorage.setItem('rv_emergency_trip', JSON.stringify(snapshot));
    } catch (e) {}
  }

  const btnRec = document.getElementById('tp-btn-rec');
  const recLbl = document.getElementById('tp-rec-lbl');

  async function flushTrip(completed) {
    if (!sessionId || ramPoints.length < 1) return;
    lastFlushTs = Date.now();
    unsavedPts = 0;
    const cleanPts = completed ? simplifyDPIterative(ramPoints, 3) : ramPoints.slice();
    const tripObj = {
      id: sessionId, date: startTimeStr, startStreet, endStreet,
      route: (startStreet || 'Origen') + ' -> ' + (endStreet || 'Destino'),
      km: (tripMeters / 1000).toFixed(2), meters: tripMeters,
      updatedAt: lastFlushTs, points: cleanPts, completed
    };
    await dbPut('trips', tripObj);
    if (completed) {
      localStorage.removeItem('rv_emergency_trip');
      toggleTripOnMap(tripObj, true);
    }
  }

  dbGetAll('trips').then(async trips => {
    let emerg = null;
    try { emerg = JSON.parse(localStorage.getItem('rv_emergency_trip') || 'null'); } catch (e) {}
    let activeTrip = trips.find(t => t.completed === false);

    if (emerg && (!activeTrip || emerg.id === activeTrip.id)) {
      const basePts = activeTrip ? (activeTrip.points || []) : [];
      const lastTs = basePts.length ? basePts[basePts.length - 1][2] : 0;
      const extraPts = (emerg.points || []).filter(p => p[2] > lastTs);
      activeTrip = {
        id: emerg.id, date: emerg.date, startStreet: emerg.startStreet, endStreet: emerg.endStreet,
        route: (emerg.startStreet || 'Origen') + ' -> ' + (emerg.endStreet || 'Destino'),
        km: (Math.max(emerg.meters || 0, activeTrip?.meters || 0) / 1000).toFixed(2),
        meters: Math.max(emerg.meters || 0, activeTrip?.meters || 0),
        updatedAt: emerg.updatedAt || Date.now(),
        points: [...basePts, ...extraPts], completed: false
      };
    }

    for (const t of trips) {
      if (t.completed === false && (!activeTrip || t.id !== activeTrip.id)) {
        t.completed = true;
        if (!t.route.includes('(Recuperado)')) t.route += ' (Recuperado)';
        await dbPut('trips', t);
      }
      if (t.completed !== false && visibleTripIds.has(t.id)) toggleTripOnMap(t, true);
    }

    if (activeTrip && activeTrip.points && activeTrip.points.length >= 1) {
      const ageMs = Date.now() - (activeTrip.updatedAt || activeTrip.id);
      if (ageMs <= RESUME_WINDOW_MS) {
        isRecording = true; sessionId = activeTrip.id; startTimeStr = activeTrip.date;
        startStreet = activeTrip.startStreet || 'Origen'; endStreet = activeTrip.endStreet || startStreet;
        ramPoints = activeTrip.points.slice();
        tripMeters = activeTrip.meters || (parseFloat(activeTrip.km || '0') * 1000);
        if (btnRec) btnRec.classList.add('recording');
        if (recLbl) recLbl.textContent = 'STOP';
        if (typeof map !== 'undefined' && map) {
          liveLine = L.polyline(ramPoints.map(p => [p[0], p[1]]), { color: '#38bdf8', weight: 5 }).addTo(map);
        }
        startBackgroundKeepAlive();
        if (typeof speakText === 'function') speakText('Grabación reanudada');
      } else {
        activeTrip.completed = true;
        if (!activeTrip.route.includes('(Recuperado)')) activeTrip.route += ' (Recuperado)';
        await dbPut('trips', activeTrip);
        localStorage.removeItem('rv_emergency_trip');
        toggleTripOnMap(activeTrip, true);
      }
    }
  }).catch(() => {});

  if (btnRec) {
    btnRec.onclick = async () => {
      if (!isRecording) {
        const c = getSafeCoords();
        if (!c) { if (typeof speakText === 'function') speakText('Esperando señal GPS'); return; }
        isRecording = true; sessionId = Date.now(); lastFlushTs = sessionId; unsavedPts = 1;
        startTimeStr = new Date().toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' });
        startStreet = document.getElementById('street-name')?.textContent || 'Inicio';
        endStreet = startStreet;
        ramPoints = [[Number(c.lat.toFixed(6)), Number(c.lon.toFixed(6)), sessionId]];
        tripMeters = 0; btnRec.classList.add('recording'); if (recLbl) recLbl.textContent = 'STOP';
        if (typeof map !== 'undefined' && map) {
          if (liveLine) map.removeLayer(liveLine);
          liveLine = L.polyline([[c.lat, c.lon]], { color: '#38bdf8', weight: 5 }).addTo(map);
        }
        saveSyncEmergencyBackup();
        await flushTrip(false);
        startBackgroundKeepAlive();
        if (typeof speakText === 'function') speakText('Grabación iniciada');
      } else {
        isRecording = false; btnRec.classList.remove('recording'); if (recLbl) recLbl.textContent = 'REC';
        stopBackgroundKeepAlive();
        if (liveLine && typeof map !== 'undefined' && map) { map.removeLayer(liveLine); liveLine = null; }
        await flushTrip(true);
        sessionId = null; ramPoints = [];
        if (typeof speakText === 'function') speakText('Recorrido guardado');
      }
    };
  }

  const emergencySave = () => {
    if (isRecording) { saveSyncEmergencyBackup(); flushTrip(false); }
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') emergencySave();
    else if (document.visibilityState === 'visible' && isRecording) startBackgroundKeepAlive();
  });
  window.addEventListener('pagehide', emergencySave);
  window.addEventListener('beforeunload', emergencySave);

  const origWatch = navigator.geolocation.watchPosition.bind(navigator.geolocation);
  navigator.geolocation.watchPosition = function (success, error, opts) {
    return origWatch(pos => {
      success(pos);
      const lat = pos.coords.latitude, lon = pos.coords.longitude;
      const acc = pos.coords.accuracy || 999;
      const spd = (pos.coords.speed || 0) * 3.6;
      const hdg = typeof lastValidHeading === 'number' ? lastValidHeading : pos.coords.heading;
      checkTrafficAhead(lat, lon, hdg, spd);
      if (!isRecording || !ramPoints.length || acc > 65) return;
      const last = ramPoints[ramPoints.length - 1];
      const step = fastDistM(last[0], last[1], lat, lon);
      if (step > 8 && step < 350 && spd > 2) {
        tripMeters += step;
        endStreet = document.getElementById('street-name')?.textContent || endStreet;
        ramPoints.push([Number(lat.toFixed(6)), Number(lon.toFixed(6)), Date.now()]);
        if (liveLine) liveLine.addLatLng([lat, lon]);
        saveSyncEmergencyBackup();
        unsavedPts++;
        if (unsavedPts >= 8 || (Date.now() - lastFlushTs) >= 12000) flushTrip(false);
      }
    }, error, opts);
  };

  let poisVisible = localStorage.getItem('rv_pois_visible') !== 'false';
  const poiMarkersMap = new Map();
  const poiLayerGroup = typeof L !== 'undefined' ? L.layerGroup() : null;
  if (poisVisible && poiLayerGroup && typeof map !== 'undefined' && map) poiLayerGroup.addTo(map);

  function renderPoiMarker(poi) {
    if (!poiLayerGroup || typeof L === 'undefined') return;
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
    const c = getSafeCoords();
    if (!c) { if (typeof speakText === 'function') speakText('Esperando señal GPS'); return; }
    const nowStr = new Date().toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' });
    const st = document.getElementById('street-name')?.textContent || 'Ubicación GPS';
    pendingPoi = { id: Date.now(), lat: Number(c.lat.toFixed(6)), lon: Number(c.lon.toFixed(6)), date: nowStr, street: st };
    document.getElementById('poi-meta').textContent = nowStr + ' • ' + st;
    poiInput.value = 'AUTO'; poiModal.classList.add('open');
    setTimeout(() => { poiInput.focus(); poiInput.select(); }, 80);
  };
  document.getElementById('btn-close-poi').onclick = () => poiModal.classList.remove('open');
  document.getElementById('btn-save-poi').onclick = async () => {
    if (!pendingPoi) return;
    pendingPoi.label = (poiInput.value || 'AUTO').trim() || 'AUTO';
    await dbPut('pois', pendingPoi);
    if (!poisVisible && poiLayerGroup && typeof map !== 'undefined' && map) {
      poisVisible = true; localStorage.setItem('rv_pois_visible', 'true'); poiLayerGroup.addTo(map);
    }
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
    files.forEach(file => {
      const url = URL.createObjectURL(file);
      const a = document.createElement('a'); a.href = url; a.download = file.name; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    });
  }

  async function shareTripFiles(trip) {
    const kmlCoords = (trip.points || []).map(p => p[1] + ',' + p[0] + ',0').join('\n');
    const kml = '<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>' + escHtml(trip.route) + '</name><Placemark><name>' + escHtml(trip.date) + ' (' + trip.km + ' km)</name><LineString><coordinates>' + kmlCoords + '</coordinates></LineString></Placemark></Document></kml>';
    const gpxPts = (trip.points || []).map(p => '<trkpt lat="' + p[0] + '" lon="' + p[1] + '"><time>' + new Date(p[2] || trip.id).toISOString() + '</time></trkpt>').join('');
    const gpx = '<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="RadarVial" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>' + escHtml(trip.route) + '</name><trkseg>' + gpxPts + '</trkseg></trk></gpx>';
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
    if (!poiLayerGroup || typeof map === 'undefined' || !map) return;
    if (poisVisible) poiLayerGroup.addTo(map); else map.removeLayer(poiLayerGroup);
  };

  function centerAndHold(latlngs) {
    modal.classList.remove('open');
    setFreeExploreMode(true);
    if (typeof map === 'undefined' || !map) return;
    map.invalidateSize();
    if (latlngs.length === 1) map.setView(latlngs[0], 17, { _tpForce: true });
    else {
      const b = L.latLngBounds(latlngs);
      map.setView(b.getCenter(), Math.min(16, map.getBoundsZoom(b, false, new L.Point(160, 160))), { _tpForce: true });
    }
  }

  function makeBtn(txt, bg, fn) {
    const b = document.createElement('button');
    b.className = 't-btn'; b.style.background = bg; b.textContent = txt; b.onclick = fn;
    return b;
  }

  async function renderTripsTab() {
    tabTrips.classList.add('active'); tabPois.classList.remove('active'); toolbarEl.style.display = 'none';
    const trips = (await dbGetAll('trips')).filter(t => t.completed !== false);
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
        const pts = (t.points || []).map(p => [Number(p[0]), Number(p[1])]);
        if (pts.length >= 2) centerAndHold(pts);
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
        if (!poisVisible && poiLayerGroup && typeof map !== 'undefined' && map) {
          poisVisible = true; chkShowPois.checked = true; localStorage.setItem('rv_pois_visible', 'true'); poiLayerGroup.addTo(map);
        }
        centerAndHold([[p.lat, p.lon]]);
        if (poiMarkersMap.has(p.id)) poiMarkersMap.get(p.id).openPopup();
      });
      const bMaps = makeBtn('Ir (Maps)', '#0d9488', () => {
        window.open('https://www.google.com/maps/dir/?api=1&destination=' + p.lat + ',' + p.lon, '_blank');
      });
      const bDel = makeBtn('🗑', '#dc2626', async () => {
        await dbDel('pois', p.id);
        if (poiMarkersMap.has(p.id) && poiLayerGroup) { poiLayerGroup.removeLayer(poiMarkersMap.get(p.id)); poiMarkersMap.delete(p.id); }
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

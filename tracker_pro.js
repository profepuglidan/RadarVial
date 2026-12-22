/* tracker_pro.js v4.4 - Radar Vial CABA/GBA
 * Incluye:
 * - Odómetro dimensionado para hasta 3 dígitos enteros + 1 decimal (ej. 400.7 km / 999.9 km) sin desbordarse en pantallas verticales
 * - 4 botones inferiores estrictamente idénticos en tamaño (25% c/u): [📍 POI] [📁 Viajes] [● REC] [↻ 0.0]
 * - Zoom libre respetado (no resetea a zoom 16 cada segundo al hacer zoom manual; tocar Velocidad recentra en zoom 16)
 * - Cartel de velocidad máxima ampliado (152px, número 70px)
 * - Motor universal de velocidades máximas (out geom, distancia perpendicular, rumbo vs calle, niveles/puentes/colectoras, caché por way.id, histéresis anti-rebote)
 * - Grabación híbrida RAM -> IndexedDB v2 + simplificación Douglas-Peucker
 * - Tilde por recorrido guardado para superponer libremente en el mapa sin bloquear GPS + botón Enfocar
 * - Gestión completa de POIs (etiqueta predeterminada "AUTO" o libre, ver en mapa, ir en Google Maps, borrar individual)
 * - Exportación directa a WhatsApp / Google Drive (MIME text/xml + enlace Google Maps incluido)
 * - Capa de tráfico en vivo (rojo en embotellamientos sin inversión nocturna) + alerta predictiva a 2 km (opcional con TOMTOM_API_KEY)
 */
(function () {
  if (window._trackerProLoaded) return;
  window._trackerProLoaded = true;

  // Pegá aquí tu clave gratuita de TomTom Developer para activar tráfico en rojo y alerta a 2 km adelante:
  const TOMTOM_API_KEY = "";

  // 1. Estilos CSS inyectados (cartel grande + odómetro 3 dígitos + 4 botones inferiores idénticos 25% c/u + alerta tránsito)
  const style = document.createElement('style');
  style.textContent = `
    #limit-sign {
      width: 152px !important;
      height: 152px !important;
      border-width: 14px !important;
      top: 76px !important;
      left: 12px !important;
    }
    #limit-number {
      font-size: 70px !important;
      letter-spacing: -2.5px !important;
    }
    #radar-alert {
      left: 174px !important;
      top: 76px !important;
    }
    #traffic-alert {
      position: fixed;
      top: 158px;
      left: 174px;
      right: 14px;
      z-index: 945;
      background: rgba(153, 27, 27, 0.95);
      border: 2px solid #fca5a5;
      border-radius: 14px;
      padding: 8px 10px;
      display: none;
      text-align: center;
      box-shadow: 0 6px 20px rgba(0,0,0,0.5);
    }
    #traffic-alert-title {
      font-size: 12px;
      font-weight: 800;
      color: #fecaca;
      text-transform: uppercase;
    }
    #traffic-alert-desc {
      font-size: 15px;
      font-weight: 900;
      color: #ffffff;
      margin-top: 2px;
    }
    #bottom-card {
      flex-direction: column !important;
      padding: 12px 10px 10px 10px !important;
      gap: 10px !important;
    }
    .tp-dash-top {
      display: flex;
      width: 100%;
      align-items: stretch;
    }
    .tp-dash-top .dash-col {
      flex: 1 1 0;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 0 4px;
    }
    .tp-dash-top .dash-col:first-child {
      border-right: 1px solid rgba(255,255,255,0.14);
    }
    .tp-dash-top .val-row {
      max-width: 100%;
      white-space: nowrap;
    }
    #speed-val {
      font-size: clamp(40px, 11.5vw, 54px) !important;
      font-variant-numeric: tabular-nums;
    }
    #odo-val {
      font-size: clamp(36px, 10.5vw, 48px) !important;
      font-variant-numeric: tabular-nums;
      letter-spacing: -1.5px !important;
    }
    #odo-unit, #speed-unit {
      font-size: clamp(13px, 3.6vw, 16px) !important;
    }
    .tp-bottom-bar {
      display: grid !important;
      grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
      width: 100% !important;
      padding-top: 8px;
      border-top: 1px solid rgba(255,255,255,0.12);
      gap: 6px !important;
    }
    .tp-action-btn, #reset-odo-btn {
      width: 100% !important;
      min-width: 0 !important;
      height: 40px !important;
      margin: 0 !important;
      padding: 0 4px !important;
      border-radius: 12px !important;
      border: 1px solid rgba(255,255,255,0.2);
      background: #1e293b;
      color: #f8fafc;
      font-size: clamp(11px, 3.1vw, 13px) !important;
      font-weight: 800 !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 4px !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      box-sizing: border-box !important;
      cursor: pointer;
      transition: transform 0.1s, background 0.2s;
    }
    .tp-action-btn:active, #reset-odo-btn:active { transform: scale(0.95); }
    #btn-poi {
      background: #0f766e;
      border-color: #5eead4;
      color: #ffffff;
    }
    #btn-trips {
      background: #1e293b;
      border-color: rgba(255,255,255,0.24);
    }
    #btn-trips svg {
      width: 16px;
      height: 16px;
      stroke: currentColor;
      stroke-width: 2.2;
      fill: none;
      flex-shrink: 0;
    }
    #btn-rec .rec-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #ef4444;
      display: inline-block;
      flex-shrink: 0;
    }
    #btn-rec.recording {
      background: #dc2626;
      border-color: #fca5a5;
      color: #ffffff;
      animation: pulseRec 1.4s infinite;
    }
    #btn-rec.recording .rec-dot { background: #ffffff; }
    @keyframes pulseRec {
      0%, 100% { box-shadow: 0 0 0 0 rgba(220,38,38,0.75); }
      50% { box-shadow: 0 0 0 7px rgba(220,38,38,0); }
    }
    #history-banner {
      position: fixed; top: 74px; left: 50%; transform: translateX(-50%); z-index: 980;
      background: rgba(15,23,42,0.96); border: 1px solid #38bdf8; border-radius: 22px;
      padding: 8px 14px; display: none; align-items: center; gap: 10px;
      white-space: nowrap; box-shadow: 0 6px 20px rgba(0,0,0,0.6);
    }
    #btn-exit-history {
      background: #2563eb; color: #fff; border: none; border-radius: 12px;
      padding: 6px 12px; font-size: 12px; font-weight: 800; cursor: pointer;
    }
    .tp-modal {
      position: fixed; inset: 0; z-index: 1200; background: rgba(2,6,23,0.86);
      display: none; padding: 16px;
    }
    .tp-modal.open { display: flex; }
    .modal-box {
      background: #0f172a; border: 1px solid rgba(255,255,255,0.2); border-radius: 20px;
      width: 100%; max-width: 500px; margin: auto; max-height: 85vh;
      display: flex; flex-direction: column; overflow: hidden;
    }
    .modal-header {
      padding: 14px 16px; border-bottom: 1px solid rgba(255,255,255,0.12);
      display: flex; justify-content: space-between; align-items: center;
    }
    .tp-tabs { display: flex; border-bottom: 1px solid rgba(255,255,255,0.12); background: #1e293b; }
    .tp-tab {
      flex: 1; padding: 10px; text-align: center; font-size: 13px; font-weight: 800;
      color: #94a3b8; border: none; background: none; cursor: pointer;
    }
    .tp-tab.active { color: #fff; border-bottom: 3px solid #38bdf8; background: #0f172a; }
    #tp-list { padding: 12px; overflow-y: auto; flex: 1; display: flex; flex-direction: column; gap: 10px; }
    .trip-card {
      background: #1e293b; border-radius: 12px; padding: 12px;
      border: 1px solid rgba(255,255,255,0.1);
    }
    .trip-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; gap: 8px; }
    .trip-check-label { display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 13px; font-weight: 800; color: #38bdf8; }
    .trip-check-label input[type="checkbox"] { width: 18px; height: 18px; accent-color: #38bdf8; cursor: pointer; }
    .trip-km { font-size: 13px; font-weight: 800; color: #f8fafc; }
    .trip-route { font-size: 13px; color: #cbd5e1; margin-bottom: 8px; }
    .trip-btns { display: flex; gap: 6px; }
    .t-btn { flex: 1; padding: 8px 6px; border-radius: 8px; border: none; font-size: 12px; font-weight: 700; color: #fff; cursor: pointer; }
    #poi-input {
      width: 100%; padding: 12px; border-radius: 10px; border: 1px solid #38bdf8;
      background: #1e293b; color: #fff; font-size: 16px; font-weight: 700;
      margin: 12px 0; user-select: text;
    }
    .poi-pin {
      width: 22px; height: 22px; background: #0d9488; border: 3px solid #fff;
      border-radius: 50% 50% 50% 0; transform: rotate(-45deg);
      box-shadow: 0 2px 6px rgba(0,0,0,0.6);
    }
  `;
  document.head.appendChild(style);

  // 1B. Control de Zoom Libre (evita que el GPS vuelva a zoom 16 cada segundo)
  let userZoomLevel = 16;
  let forceDefaultZoomOnce = false;
  const origSetViewBase = map.setView.bind(map);

  map.setView = function (center, zoom, opts) {
    if (window._viewingHistory && !(opts && opts._forceHistory)) {
      return map;
    }
    if (opts && opts._forceHistory) {
      return origSetViewBase(center, zoom, opts);
    }
    if (forceDefaultZoomOnce) {
      forceDefaultZoomOnce = false;
      userZoomLevel = 16;
      return origSetViewBase(center, 16, opts);
    }
    const targetZoom = (typeof userZoomLevel === 'number') ? userZoomLevel : (zoom || map.getZoom());
    return origSetViewBase(center, targetZoom, opts);
  };

  map.on('zoomend', () => {
    if (!window._viewingHistory) {
      userZoomLevel = map.getZoom();
    }
  });

  map.on('zoomstart', () => {
    if (!window._viewingHistory) {
      userPanning = true;
      clearTimeout(panTimer);
      panTimer = setTimeout(() => { userPanning = false; }, 5000);
    }
  });

  const colSpeedEl = document.getElementById('col-speed');
  if (colSpeedEl) {
    colSpeedEl.addEventListener('click', () => {
      forceDefaultZoomOnce = true;
    }, true);
  }

  // 2. Reorganizar tarjeta inferior: 4 botones iguales (25% c/u) [📍 POI] [📁 Viajes] [● REC] [↻ 0.0]
  const bottomCard = document.getElementById('bottom-card');
  const colSpeed = document.getElementById('col-speed');
  const colOdo = document.getElementById('col-odo');
  const resetBtn = document.getElementById('reset-odo-btn');

  if (bottomCard && colSpeed && colOdo && resetBtn) {
    const topRow = document.createElement('div');
    topRow.className = 'tp-dash-top';
    topRow.appendChild(colSpeed);
    topRow.appendChild(colOdo);

    const botRow = document.createElement('div');
    botRow.className = 'tp-bottom-bar';
    botRow.innerHTML = `
      <button id="btn-poi" class="tp-action-btn" title="Guardar POI">📍 POI</button>
      <button id="btn-trips" class="tp-action-btn" title="Recorridos y POIs guardados">
        <svg viewBox="0 0 24 24"><path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-6l-2-2H5a2 2 0 0 0-2 2z"></path></svg>
        <span>Viajes</span>
      </button>
      <button id="btn-rec" class="tp-action-btn" title="Iniciar o detener grabación"><span class="rec-dot"></span><span id="rec-label">REC</span></button>
    `;
    botRow.appendChild(resetBtn);

    bottomCard.innerHTML = '';
    bottomCard.appendChild(topRow);
    bottomCard.appendChild(botRow);
  }

  // Modales, banner de vista enfocada y banner de embotellamiento a 2 km
  document.body.insertAdjacentHTML('beforeend', `
    <div id="traffic-alert">
      <div id="traffic-alert-title">🚦 EMBOTELLAMIENTO A 2 KM</div>
      <div id="traffic-alert-desc">Tránsito detenido adelante</div>
    </div>
    <div id="history-banner"><span id="history-title">Viendo en mapa</span><button id="btn-exit-history">GPS en vivo</button></div>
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

  // 3. IndexedDB v2 (Almacenes 'trips' y 'pois')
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

  // 4. Matemática geoespacial rápida
  function fastDistM(lat1, lon1, lat2, lon2) {
    const x = (lon2 - lon1) * 91600;
    const y = (lat2 - lat1) * 111320;
    return Math.sqrt(x * x + y * y);
  }

  function segBearing(lat1, lon1, lat2, lon2) {
    const dx = (lon2 - lon1) * 91600;
    const dy = (lat2 - lat1) * 111320;
    return (Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360;
  }

  function angleDiff(a, b) {
    let d = Math.abs(a - b) % 360;
    return d > 180 ? 360 - d : d;
  }

  function distToGeom(lat, lon, geom) {
    let bestD = Infinity, bestAng = 0;
    if (!Array.isArray(geom) || geom.length === 0) return { dist: bestD, ang: bestAng };
    if (geom.length === 1) {
      return { dist: fastDistM(lat, lon, geom[0].lat, geom[0].lon), ang: 0 };
    }
    for (let i = 0; i < geom.length - 1; i++) {
      const a = geom[i], b = geom[i + 1];
      const dx = (b.lon - a.lon) * 91600;
      const dy = (b.lat - a.lat) * 111320;
      const len2 = dx * dx + dy * dy;
      let t = 0;
      if (len2 > 0) {
        t = (((lon - a.lon) * 91600) * dx + ((lat - a.lat) * 111320) * dy) / len2;
        t = Math.max(0, Math.min(1, t));
      }
      const projLat = a.lat + t * (b.lat - a.lat);
      const projLon = a.lon + t * (b.lon - a.lon);
      const d = fastDistM(lat, lon, projLat, projLon);
      if (d < bestD) {
        bestD = d;
        bestAng = segBearing(a.lat, a.lon, b.lat, b.lon);
      }
    }
    return { dist: bestD, ang: bestAng };
  }

  // 5. Motor Universal de Velocidades Máximas (Reglas Generales)
  const wayCache = new Map();
  let lastUniversalQuery = 0;
  let activeWayId = null;
  let activeWayLevel = null;
  let candidateWayId = null;
  let candidateCount = 0;

  function universalLimitFromTags(tags) {
    const name = String(tags.name || '');
    const hw = String(tags.highway || '');

    if (tags.maxspeed) {
      const digits = String(tags.maxspeed).replace(/\D/g, '');
      if (digits) {
        const val = parseInt(digits, 10);
        if (val >= 10 && val <= 150) return { limit: val, official: true };
      }
    }

    if (/colectora|lateral/i.test(name) || hw === 'service') {
      return { limit: 40, official: false };
    }

    if (hw === 'living_street' || /30/.test(String(tags['zone:maxspeed'] || ''))) {
      return { limit: hw === 'living_street' ? 20 : 30, official: false };
    }

    if (hw === 'motorway' || hw === 'motorway_link') {
      const urban = (tags.lit === 'yes' || tags.maxspeed === 'AR:urban');
      return { limit: urban ? 100 : 120, official: false };
    }
    if (hw === 'trunk' || hw === 'trunk_link') {
      const urban = (tags.lit === 'yes' || Number(tags.lanes) >= 3);
      return { limit: urban ? 80 : 110, official: false };
    }
    if (hw === 'primary' || hw === 'secondary' || hw === 'tertiary') {
      return { limit: 60, official: false };
    }
    return { limit: 40, official: false };
  }

  function getWayLevel(tags) {
    if (tags.bridge === 'yes' || Number(tags.layer) > 0) return 'bridge';
    if (tags.tunnel === 'yes' || Number(tags.layer) < 0) return 'tunnel';
    return 'ground';
  }

  window.queryRoadData = async function (lat, lon) {
    const now = Date.now();
    if (now - lastUniversalQuery < 3500) return;
    if (typeof currentSpeed === 'number' && currentSpeed < 2 && activeWayId !== null) return;
    lastUniversalQuery = now;

    const q = `[out:json][timeout:5];(way(around:45,${lat},${lon})["highway"];node(around:450,${lat},${lon})["highway"="speed_camera"];);out geom;`;
    const endpoints = [
      `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(q)}`,
      `https://overpass.kumi.systems/api/interpreter?data=${encodeURIComponent(q)}`
    ];

    for (const url of endpoints) {
      try {
        const ctrl = new AbortController();
        const tid = setTimeout(() => ctrl.abort(), 4500);
        const res = await fetch(url, { signal: ctrl.signal });
        clearTimeout(tid);
        if (!res.ok) continue;
        const data = await res.json();
        const elements = data.elements || [];

        let addedRadar = false;
        for (const el of elements) {
          if (el.type === 'node' && el.tags && el.tags.highway === 'speed_camera') {
            if (!knownRadars.some(r => r.id === el.id)) {
              knownRadars.push({ id: el.id, lat: el.lat, lon: el.lon });
              if (knownRadars.length > 300) knownRadars.shift();
              addedRadar = true;
            }
          }
        }
        if (addedRadar) {
          localStorage.setItem('rv_radars_v5', JSON.stringify(knownRadars));
          if (typeof renderRadarsOnMap === 'function') renderRadarsOnMap();
        }
        if (typeof checkNearbyRadars === 'function') checkNearbyRadars(lat, lon);

        const ways = elements.filter(e => e.type === 'way' && e.tags && e.tags.highway && e.geometry);
        const isMoving = (typeof currentSpeed === 'number' && currentSpeed >= 12 && typeof heading === 'number');
        let scored = [];

        for (const w of ways) {
          const hw = w.tags.highway;
          if (['footway', 'cycleway', 'path', 'steps', 'pedestrian'].includes(hw)) continue;
          const { dist, ang } = distToGeom(lat, lon, w.geometry);
          if (dist > 32) continue;

          let diff = 0;
          if (isMoving) {
            const d1 = angleDiff(heading, ang);
            const d2 = angleDiff(heading, (ang + 180) % 360);
            diff = Math.min(d1, d2);
            if (diff > 35) continue;
          }

          const lvl = getWayLevel(w.tags);
          let levelPenalty = 0;
          if (activeWayLevel && lvl !== activeWayLevel && !hw.endsWith('_link')) {
            levelPenalty = 25;
          }

          scored.push({ way: w, dist, diff, lvl, score: dist + (diff * 0.35) + levelPenalty });
        }

        if (scored.length > 0) {
          scored.sort((a, b) => a.score - b.score);
          const best = scored[0];

          let acceptChange = false;
          if (best.way.id === activeWayId || best.dist < 12) {
            acceptChange = true;
            candidateWayId = best.way.id;
            candidateCount = 1;
          } else if (best.way.id === candidateWayId) {
            candidateCount++;
            if (candidateCount >= 2) acceptChange = true;
          } else {
            candidateWayId = best.way.id;
            candidateCount = 1;
          }

          if (acceptChange) {
            activeWayId = best.way.id;
            activeWayLevel = best.lvl;
            let info = wayCache.get(best.way.id);
            if (!info) {
              const resLim = universalLimitFromTags(best.way.tags);
              info = {
                limit: resLim.limit,
                official: resLim.official,
                name: best.way.tags.name || 'Vía sin nombre'
              };
              wayCache.set(best.way.id, info);
              if (wayCache.size > 600) wayCache.delete(wayCache.keys().next().value);
            }
            if (typeof applySpeedLimit === 'function') {
              applySpeedLimit(info.limit, info.official, info.name);
            }
          }
        }
        break;
      } catch (e) {}
    }
  };

  // 6. Tráfico en vivo (Pane dedicado sin inversión nocturna) + Alerta embotellamiento a 2 km
  let lastTrafficCheck = 0;
  let lastTrafficSpoken = 0;
  let aheadJamLine = null;

  if (TOMTOM_API_KEY && TOMTOM_API_KEY.trim().length > 5) {
    const trafficPane = map.createPane('trafficPane');
    trafficPane.style.zIndex = 450;
    trafficPane.style.pointerEvents = 'none';
    const ttTileUrl = 'https://api.tomtom.com/traffic/map/4/tile/flow/relative0/{z}/{x}/{y}.png?key=' + encodeURIComponent(TOMTOM_API_KEY.trim());
    L.tileLayer(ttTileUrl, { pane: 'trafficPane', maxZoom: 19, opacity: 0.85 }).addTo(map);
  }

  async function checkTrafficAhead2Km(lat, lon, brg, spdKmh) {
    if (!TOMTOM_API_KEY || TOMTOM_API_KEY.trim().length <= 5) return;
    const now = Date.now();
    if (now - lastTrafficCheck < 30000) return;
    if (typeof spdKmh !== 'number' || spdKmh < 20 || typeof brg !== 'number' || isNaN(brg)) return;
    lastTrafficCheck = now;

    const rad = brg * Math.PI / 180;
    const aheadLat = lat + (2000 * Math.cos(rad)) / 111320;
    const aheadLon = lon + (2000 * Math.sin(rad)) / (111320 * Math.cos(lat * Math.PI / 180));

    const flowUrl = `https://api.tomtom.com/traffic/services/4/flowSegmentData/relative0/10/json?point=${aheadLat.toFixed(6)},${aheadLon.toFixed(6)}&key=${encodeURIComponent(TOMTOM_API_KEY.trim())}`;
    try {
      const res = await fetch(flowUrl);
      if (!res.ok) return;
      const data = await res.json();
      const seg = data.flowSegmentData;
      if (!seg) return;

      const curSpd = Number(seg.currentSpeed);
      const freeSpd = Number(seg.freeFlowSpeed);
      const box = document.getElementById('traffic-alert');

      if (freeSpd >= 50 && curSpd > 0 && (curSpd / freeSpd) < 0.35) {
        box.style.display = 'block';
        document.getElementById('traffic-alert-desc').textContent = `Velocidad a 2 km: ${curSpd} km/h`;
        if (aheadJamLine) map.removeLayer(aheadJamLine);
        if (seg.coordinates && Array.isArray(seg.coordinates.coordinate)) {
          const jamPts = seg.coordinates.coordinate.map(c => [c.latitude, c.longitude]);
          aheadJamLine = L.polyline(jamPts, { color: '#ef4444', weight: 9, opacity: 0.95 }).addTo(map);
        }
        if (now - lastTrafficSpoken > 180000) {
          lastTrafficSpoken = now;
          if (typeof speakText === 'function') speakText(`Atención, embotellamiento a dos kilómetros, circulación a ${curSpd} kilómetros por hora`);
        }
      } else {
        box.style.display = 'none';
        if (aheadJamLine) { map.removeLayer(aheadJamLine); aheadJamLine = null; }
      }
    } catch (e) {}
  }

  // 7. Capas en Mapa: POIs y Trayectos Superpuestos por Tilde
  const poiMarkersMap = new Map();
  const poiLayerGroup = L.layerGroup().addTo(map);
  const overlayTripsMap = new Map();
  const overlayTripsGroup = L.layerGroup().addTo(map);
  const TRACK_COLORS = ['#facc15', '#38bdf8', '#f472b6', '#4ade80', '#fb923c', '#c084fc'];

  function renderPoiMarker(poi) {
    if (poiMarkersMap.has(poi.id)) poiLayerGroup.removeLayer(poiMarkersMap.get(poi.id));
    const icon = L.divIcon({
      className: '',
      html: '<div class="poi-pin"></div>',
      iconSize: new L.Point(22, 22),
      iconAnchor: new L.Point(11, 22)
    });
    const m = L.marker([poi.lat, poi.lon], { icon })
      .bindPopup(`<b>${escHtml(poi.label)}</b><br><small>${escHtml(poi.date)}<br>${escHtml(poi.street)}</small>`)
      .addTo(poiLayerGroup);
    poiMarkersMap.set(poi.id, m);
  }

  function toggleTripOverlay(trip, show, colorIdx = 0) {
    if (overlayTripsMap.has(trip.id)) {
      overlayTripsGroup.removeLayer(overlayTripsMap.get(trip.id));
      overlayTripsMap.delete(trip.id);
    }
    if (!show || !trip.points || trip.points.length < 2) return null;
    const latlngs = trip.points.map(p => [Number(p[0]), Number(p[1])]);
    const col = TRACK_COLORS[colorIdx % TRACK_COLORS.length];
    const line = L.polyline(latlngs, { color: col, weight: 6, opacity: 0.9 });
    const startM = L.circleMarker(latlngs[0], { radius: 6, color: '#fff', fillColor: '#22c55e', fillOpacity: 1 });
    const endM = L.circleMarker(latlngs[latlngs.length - 1], { radius: 6, color: '#fff', fillColor: '#ef4444', fillOpacity: 1 });
    line.bindPopup(`<b>${escHtml(trip.date)}</b><br>${escHtml(trip.route)}<br><b>${escHtml(trip.km)} km</b>`);
    const grp = L.layerGroup([line, startM, endM]).addTo(overlayTripsGroup);
    overlayTripsMap.set(trip.id, grp);
    return line;
  }

  dbGetAll('pois').then(pois => pois.forEach(renderPoiMarker)).catch(() => {});
  dbGetAll('trips').then(trips => {
    trips.forEach((t, idx) => { if (t.visible) toggleTripOverlay(t, true, idx); });
  }).catch(() => {});

  // 8. Grabación Híbrida (RAM -> IndexedDB)
  let isRecording = false, sessionId = null, startTimeStr = '', startStreet = '', endStreet = '';
  let ramPoints = [], ramPois = [], tripMeters = 0, liveLine = null;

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

  async function flushTripToDB(completed) {
    if (!sessionId || ramPoints.length < 2) return;
    const cleanPts = completed ? simplifyDP(ramPoints, 3) : ramPoints;
    await dbPut('trips', {
      id: sessionId,
      date: startTimeStr,
      route: `${startStreet || 'Origen'} → ${endStreet || 'Destino'}`,
      km: (tripMeters / 1000).toFixed(2),
      points: cleanPts,
      pois: ramPois,
      visible: false,
      completed
    });
  }

  const btnRec = document.getElementById('btn-rec');
  const recLabel = document.getElementById('rec-label');

  btnRec.addEventListener('click', async () => {
    if (!isRecording) {
      isRecording = true;
      sessionId = Date.now();
      startTimeStr = new Date().toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' });
      startStreet = document.getElementById('street-name')?.textContent || 'Inicio';
      endStreet = startStreet;
      ramPoints = [[Number(lastLat.toFixed(6)), Number(lastLon.toFixed(6)), Date.now()]];
      ramPois = [];
      tripMeters = 0;
      btnRec.classList.add('recording');
      recLabel.textContent = 'STOP';
      if (liveLine) map.removeLayer(liveLine);
      liveLine = L.polyline([[lastLat, lastLon]], { color: '#38bdf8', weight: 5 }).addTo(map);
      if (typeof speakText === 'function') speakText('Grabación iniciada');
    } else {
      isRecording = false;
      btnRec.classList.remove('recording');
      recLabel.textContent = 'REC';
      await flushTripToDB(true);
      if (liveLine) { map.removeLayer(liveLine); liveLine = null; }
      sessionId = null;
      ramPoints = [];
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
      const lat = pos.coords.latitude, lon = pos.coords.longitude;
      const spd = (pos.coords.speed || 0) * 3.6;
      const brg = (typeof heading === 'number') ? heading : pos.coords.heading;
      checkTrafficAhead2Km(lat, lon, brg, spd);

      if (!isRecording) return;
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

  // 9. Guardar POI ("AUTO" o etiqueta personalizada)
  const poiModal = document.getElementById('poi-modal');
  const poiInput = document.getElementById('poi-input');
  let pendingPoi = null;

  document.getElementById('btn-poi').onclick = () => {
    const nowStr = new Date().toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' });
    const st = document.getElementById('street-name')?.textContent || 'Ubicación GPS';
    pendingPoi = { id: Date.now(), lat: Number(lastLat.toFixed(6)), lon: Number(lastLon.toFixed(6)), date: nowStr, street: st };
    document.getElementById('poi-meta').textContent = `${nowStr} • ${st}`;
    poiInput.value = 'AUTO';
    poiModal.classList.add('open');
    setTimeout(() => { poiInput.focus(); poiInput.select(); }, 80);
  };

  document.getElementById('btn-close-poi').onclick = () => poiModal.classList.remove('open');
  document.getElementById('btn-save-poi').onclick = async () => {
    if (!pendingPoi) return;
    pendingPoi.label = (poiInput.value || 'AUTO').trim() || 'AUTO';
    await dbPut('pois', pendingPoi);
    renderPoiMarker(pendingPoi);
    if (isRecording) ramPois.push(pendingPoi);
    poiModal.classList.remove('open');
    if (typeof speakText === 'function') speakText(`Punto ${pendingPoi.label} guardado`);
    pendingPoi = null;
  };

  // 10. Exportar KML + GPX directo a WhatsApp / Google Drive (MIME text/xml + enlace Google Maps)
  function buildGoogleMapsRouteUrl(points) {
    if (!points || points.length < 2) return '';
    const orig = `${points[0][0]},${points[0][1]}`;
    const dest = `${points[points.length - 1][0]},${points[points.length - 1][1]}`;
    const step = Math.max(1, Math.floor((points.length - 2) / 8));
    let wps = [];
    for (let i = step; i < points.length - 1 && wps.length < 8; i += step) {
      wps.push(`${points[i][0]},${points[i][1]}`);
    }
    const base = 'https://www.google.com' + '/maps/dir/?api=1';
    return `${base}&origin=${orig}&destination=${dest}${wps.length ? '&waypoints=' + encodeURIComponent(wps.join('|')) : ''}`;
  }

  async function shareTripFiles(trip) {
    const nsKml = 'http://www.' + 'opengis.net/kml/2.2';
    const nsGpx = 'http://www.' + 'topografix.com/GPX/1/1';
    const poisXmlKml = (trip.pois || []).map(p => `<Placemark><name>${escHtml(p.label)} (${escHtml(p.date)})</name><Point><coordinates>${p.lon},${p.lat},0</coordinates></Point></Placemark>`).join('');
    const poisXmlGpx = (trip.pois || []).map(p => `<wpt lat="${p.lat}" lon="${p.lon}"><name>${escHtml(p.label)}</name><desc>${escHtml(p.date)}</desc></wpt>`).join('');
    const kmlCoords = trip.points.map(p => `${p[1]},${p[0]},0`).join('\n');
    const kml = `<?xml version="1.0" encoding="UTF-8"?><kml xmlns="${nsKml}"><Document><name>${escHtml(trip.route)}</name>${poisXmlKml}<Placemark><name>${escHtml(trip.date)} (${trip.km} km)</name><LineString><coordinates>${kmlCoords}</coordinates></LineString></Placemark></Document></kml>`;
    const gpxPts = trip.points.map(p => `<trkpt lat="${p[0]}" lon="${p[1]}"><time>${new Date(p[2] || trip.id).toISOString()}</time></trkpt>`).join('');
    const gpx = `<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="RadarVialCABA" xmlns="${nsGpx}">${poisXmlGpx}<trk><name>${escHtml(trip.route)}</name><trkseg>${gpxPts}</trkseg></trk></gpx>`;

    const slug = trip.date.replace(/[\/:,\s]+/g, '_');
    const fKml = new File([kml], `recorrido_${slug}.kml`, { type: 'text/xml' });
    const fGpx = new File([gpx], `recorrido_${slug}.gpx`, { type: 'text/xml' });
    const gmapsLink = buildGoogleMapsRouteUrl(trip.points);
    const shareMsg = `Recorrido ${trip.date}\n${trip.route} (${trip.km} km)\nVer en Google Maps: ${gmapsLink}`;

    if (navigator.canShare && navigator.canShare({ files: [fKml, fGpx] })) {
      try {
        await navigator.share({ title: `Recorrido ${trip.date}`, text: shareMsg, files: [fKml, fGpx] });
        return;
      } catch (e) { if (e.name === 'AbortError') return; }
    }
    [fKml, fGpx].forEach(file => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(file);
      a.download = file.name;
      a.click();
    });
  }

  // 11. Enfoque temporal en mapa (para inspeccionar un recorrido o POI)
  let prevHeadingUp = true;
  function focusOnBounds(boundsOrLatLng, titleText, isSinglePoint = false) {
    modal.classList.remove('open');
    window._viewingHistory = true;
    clearTimeout(panTimer);
    userPanning = true;

    prevHeadingUp = headingUp;
    headingUp = false;
    document.getElementById('map-rotator').style.transform = 'rotate(0deg)';
    document.getElementById('vehicle-arrow').style.display = 'none';
    document.getElementById('history-title').textContent = titleText;
    document.getElementById('history-banner').style.display = 'flex';

    map.invalidateSize();
    if (isSinglePoint) {
      origSetViewBase(boundsOrLatLng, 17, { animate: false });
    } else {
      const z = Math.min(16, map.getBoundsZoom(boundsOrLatLng, false, new L.Point(180, 180)));
      origSetViewBase(boundsOrLatLng.getCenter(), z, { animate: false });
    }
  }

  document.getElementById('btn-exit-history').onclick = () => {
    window._viewingHistory = false;
    document.getElementById('history-banner').style.display = 'none';
    document.getElementById('vehicle-arrow').style.display = 'block';
    headingUp = prevHeadingUp;
    userPanning = false;
    origSetViewBase([lastLat, lastLon], userZoomLevel || 16);
  };

  // 12. Modal de Historial con Tilde por Trayecto y Gestión de POIs
  const modal = document.getElementById('trips-modal');
  const listEl = document.getElementById('tp-list');
  const tabTrips = document.getElementById('tab-trips');
  const tabPois = document.getElementById('tab-pois');

  async function renderTripsTab() {
    tabTrips.classList.add('active'); tabPois.classList.remove('active');
    const trips = await dbGetAll('trips');
    listEl.innerHTML = trips.length ? '' : '<p style="text-align:center;color:#94a3b8;padding:20px;">No hay recorridos grabados.</p>';
    trips.forEach((t, idx) => {
      const col = TRACK_COLORS[idx % TRACK_COLORS.length];
      const isChecked = overlayTripsMap.has(t.id) || !!t.visible;
      const card = document.createElement('div');
      card.className = 'trip-card';
      card.innerHTML = `
        <div class="trip-top">
          <label class="trip-check-label" style="color:${col}">
            <input type="checkbox" ${isChecked ? 'checked' : ''} />
            <span>Mostrar (${escHtml(t.date)})</span>
          </label>
          <span class="trip-km">${escHtml(t.km)} km</span>
        </div>
        <div class="trip-route">${escHtml(t.route)}</div>
        <div class="trip-btns">
          <button class="t-btn" style="background:#2563eb" data-act="focus">🎯 Enfocar</button>
          <button class="t-btn" style="background:#16a34a" data-act="share">WhatsApp / Drive</button>
          <button class="t-btn" style="background:#dc2626;flex:0 0 40px" data-act="del">🗑</button>
        </div>`;

      const chk = card.querySelector('input[type="checkbox"]');
      chk.onchange = async () => {
        t.visible = chk.checked;
        toggleTripOverlay(t, t.visible, idx);
        await dbPut('trips', t);
      };

      card.querySelector('[data-act="focus"]').onclick = async () => {
        if (!chk.checked) {
          chk.checked = true;
          t.visible = true;
          await dbPut('trips', t);
        }
        const line = toggleTripOverlay(t, true, idx);
        if (line) focusOnBounds(line.getBounds(), `${t.date} (${t.km} km)`, false);
      };

      card.querySelector('[data-act="share"]').onclick = () => shareTripFiles(t);
      card.querySelector('[data-act="del"]').onclick = async () => {
        toggleTripOverlay(t, false, idx);
        await dbDel('trips', t.id);
        card.remove();
      };
      listEl.appendChild(card);
    });
  }

  async function renderPoisTab() {
    tabPois.classList.add('active'); tabTrips.classList.remove('active');
    const pois = await dbGetAll('pois');
    listEl.innerHTML = pois.length ? '' : '<p style="text-align:center;color:#94a3b8;padding:20px;">No hay POIs guardados.</p>';
    const baseMaps = 'https://www.google.com' + '/maps/dir/?api=1&destination=';
    pois.forEach(p => {
      const card = document.createElement('div');
      card.className = 'trip-card';
      card.innerHTML = `
        <div class="trip-top"><span class="trip-date" style="color:#5eead4;font-weight:800;">📍 ${escHtml(p.label)}</span><span class="trip-km">${escHtml(p.date)}</span></div>
        <div class="trip-route">${escHtml(p.street)}</div>
        <div class="trip-btns">
          <button class="t-btn" style="background:#2563eb" data-act="map">🎯 Ver mapa</button>
          <button class="t-btn" style="background:#0d9488" data-act="gmaps">Ir (Maps)</button>
          <button class="t-btn" style="background:#dc2626;flex:0 0 40px" data-act="del">🗑</button>
        </div>`;
      card.querySelector('[data-act="map"]').onclick = () => {
        focusOnBounds([p.lat, p.lon], `📍 ${p.label} (${p.date})`, true);
        if (poiMarkersMap.has(p.id)) poiMarkersMap.get(p.id).openPopup();
      };
      card.querySelector('[data-act="gmaps"]').onclick = () => {
        window.open(`${baseMaps}${p.lat},${p.lon}`, '_blank');
      };
      card.querySelector('[data-act="del"]').onclick = async () => {
        await dbDel('pois', p.id);
        if (poiMarkersMap.has(p.id)) {
          poiLayerGroup.removeLayer(poiMarkersMap.get(p.id));
          poiMarkersMap.delete(p.id);
        }
        card.remove();
      };
      listEl.appendChild(card);
    });
  }

  document.getElementById('btn-trips').onclick = () => { modal.classList.add('open'); renderTripsTab(); };
  tabTrips.onclick = renderTripsTab;
  tabPois.onclick = renderPoisTab;
  document.getElementById('btn-close-modal').onclick = () => modal.classList.remove('open');
})();

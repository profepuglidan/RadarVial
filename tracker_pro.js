/* tracker_pro.js v11.6 - Optimizado, altitud completa y auditado */
(function () {
  if (window._trackerProLoaded) return;
  window._trackerProLoaded = true;

  const TP_VERSION = 'v11.6';
  const MALVINAS_ICON = "data:image/jpeg;base64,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";

  const style = document.createElement('style');
  style.textContent = [
    '#street-name,#street-bar,.street-header,[id*="street"]{display:none!important;visibility:hidden!important;height:0!important;overflow:hidden!important}',
    '#bottom-card{display:flex!important;visibility:visible!important;opacity:1!important;flex-direction:column!important;justify-content:flex-end!important;padding:8px 10px 10px!important;gap:7px!important;min-height:0!important;height:auto!important}',
    '#limit-sign{width:146px!important;height:146px!important;border-width:13px!important;top:12px!important;left:12px!important}',
    '#limit-number{font-size:66px!important;letter-spacing:-3px!important}',
    '@media(orientation:landscape){#limit-sign{width:116px!important;height:116px!important;border-width:11px!important}#limit-number{font-size:52px!important}#bottom-card{padding:6px 10px 8px!important;gap:5px!important}.tp-action-btn{height:34px!important}#tp-malvinas-img{width:64px!important;height:42px!important}}',
    'body.tp-hide-limit-sign #limit-sign{display:none!important;visibility:hidden!important}',
    '#radar-alert{left:168px!important;top:12px!important;transition:left .18s ease}',
    'body.tp-hide-limit-sign #radar-alert{left:12px!important;top:12px!important}',
    '#tp-top-circles{position:fixed;top:12px;right:12px;z-index:1060;display:flex;align-items:center;gap:4px}',
    '.tp-circle-btn{width:38px;height:38px;border-radius:50%;border:2px solid rgba(255,255,255,.28);font-size:15px;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.65);padding:0;flex-shrink:0;box-sizing:border-box}',
    '@media(max-width:410px){.tp-circle-btn{width:33px!important;height:33px!important;font-size:13px!important}#tp-top-circles{gap:3px!important;right:8px!important}}',
    '.tp-circle-btn:active{transform:scale(.92)}',
    '.tp-toggle-on{background:#0284c7!important;border-color:#bae6fd!important;color:#fff!important}',
    '.tp-toggle-off{background:#1e293b!important;border-color:rgba(255,255,255,.15)!important;color:#64748b!important;opacity:.8}',
    '#tp-telemetry-box{position:fixed;top:58px;right:12px;z-index:1055;background:rgba(15,23,42,.92);border:1.5px solid rgba(56,189,248,.65);border-radius:12px;padding:6px 10px;color:#f8fafc;font-size:11px;font-weight:800;font-variant-numeric:tabular-nums;box-shadow:0 4px 14px rgba(0,0,0,.65);display:none;flex-direction:column;gap:2px;pointer-events:none}',
    '#tp-telemetry-box span{color:#38bdf8}',
    '#tp-metrics-row{display:flex!important;width:100%!important;align-items:center!important;justify-content:space-between!important;gap:6px!important}',
    '#col-speed,#col-odo{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;flex:1 1 0!important;min-width:0!important;visibility:visible!important;opacity:1!important;border:none!important;box-shadow:none!important}',
    '#col-speed::before,#col-speed::after,#col-odo::before,#col-odo::after{display:none!important;content:none!important}',
    '#tp-center-badge{display:flex!important;flex-direction:column;align-items:center;justify-content:center;flex:0 0 auto;padding:0 2px;border:none!important;background:transparent!important;gap:2px}',
    '#tp-malvinas-img{width:76px;height:46px;object-fit:cover;border-radius:8px;border:none!important;box-shadow:0 3px 10px rgba(0,0,0,.75);display:block}',
    '#tp-ver-tag{font-size:9px;font-weight:800;color:#64748b;letter-spacing:.5px;line-height:1}',
    '#speed-val{font-size:clamp(34px,9vw,48px)!important;font-variant-numeric:tabular-nums;line-height:1.05!important}',
    '#odo-val{font-size:clamp(30px,8.5vw,44px)!important;font-variant-numeric:tabular-nums;line-height:1.05!important}',
    '#reset-odo-btn{display:none!important}',
    '#tp-btn-bar{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%}',
    '.tp-action-btn{height:40px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:#1e293b;color:#f8fafc;font-size:clamp(11px,3.1vw,13px);font-weight:800;display:flex;align-items:center;justify-content:center;gap:4px;cursor:pointer;white-space:nowrap;overflow:hidden;padding:0 4px}',
    '.tp-action-btn:active{transform:scale(.95)}',
    '#tp-btn-poi{background:#0f766e;border-color:#5eead4}',
    '#tp-btn-rec.armed{background:#d97706;border-color:#fde047;animation:pulseRec 1.4s infinite}',
    '#tp-btn-rec.recording{background:#dc2626;border-color:#fca5a5;animation:pulseRec 1.4s infinite}',
    '#tp-btn-reset.confirm{background:#dc2626;border-color:#facc15}',
    '.rec-dot{width:8px;height:8px;border-radius:50%;background:#94a3b8;flex-shrink:0}',
    '#tp-btn-rec.armed .rec-dot,#tp-btn-rec.recording .rec-dot{background:#fff}',
    '@keyframes pulseRec{0%,100%{box-shadow:0 0 0 0 rgba(220,38,38,.7)}50%{box-shadow:0 0 0 6px rgba(220,38,38,0)}}',
    '.tp-modal{position:fixed;inset:0;z-index:1200;background:rgba(2,6,23,.86);display:none;padding:14px}',
    '.tp-modal.open{display:flex}',
    '.modal-box{background:#0f172a;border:1px solid rgba(255,255,255,.2);border-radius:20px;width:100%;max-width:500px;margin:auto;max-height:86vh;display:flex;flex-direction:column;overflow:hidden}',
    '.modal-header{padding:14px 16px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center}',
    '.tp-tabs{display:flex;border-bottom:1px solid rgba(255,255,255,.12);background:#1e293b}',
    '.tp-tab{flex:1;padding:10px;text-align:center;font-size:12px;font-weight:800;color:#94a3b8;border:none;background:none;cursor:pointer}',
    '.tp-tab.active{color:#fff;border-bottom:3px solid #38bdf8;background:#0f172a}',
    '#tp-toolbar{padding:10px 14px;background:#1e293b;border-bottom:1px solid rgba(255,255,255,.1);display:none;justify-content:space-between;align-items:center;gap:8px}',
    '#tp-list{padding:12px;overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:10px}',
    '.trip-card{background:#1e293b;border-radius:12px;padding:12px;border:1px solid rgba(255,255,255,.1)}',
    '.trip-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:6px}',
    '.trip-date{font-size:12px;font-weight:700;color:#38bdf8}',
    '.trip-km{font-size:13px;font-weight:800;color:#f8fafc;white-space:nowrap}',
    '.trip-route{font-size:13px;color:#cbd5e1;margin-bottom:8px}',
    '.trip-btns{display:flex;gap:6px;align-items:center}',
    '.t-btn{flex:1;padding:8px 6px;border-radius:8px;border:none;font-size:12px;font-weight:700;color:#fff;cursor:pointer}',
    '.chk-wrap{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:#e2e8f0;cursor:pointer;user-select:none}',
    '.chk-wrap input{width:18px;height:18px;accent-color:#38bdf8}',
    '#poi-input,#trip-lbl-input{width:100%;padding:12px;border-radius:10px;border:1px solid #38bdf8;background:#1e293b;color:#fff;font-size:16px;font-weight:700;margin:12px 0;user-select:text;box-sizing:border-box}',
    '.poi-pin{width:22px;height:22px;background:#0d9488;border:3px solid #fff;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 2px 6px rgba(0,0,0,.6)}',
    '.leaflet-tooltip.poi-map-lbl{background:rgba(15,23,42,.92)!important;color:#f8fafc!important;border:1.5px solid #5eead4!important;border-radius:6px!important;padding:2px 6px!important;font-size:11px!important;font-weight:800!important;white-space:nowrap!important;box-shadow:0 2px 6px rgba(0,0,0,.75)!important;pointer-events:none!important}',
    '.leaflet-tooltip.poi-map-lbl::before{display:none!important}',
    'body.tp-hide-poi-labels .leaflet-tooltip.poi-map-lbl{display:none!important}',
    '#tp-btn-recenter{position:fixed;bottom:148px;right:14px;z-index:1050;background:#0284c7;border:2px solid #bae6fd;color:#fff;padding:9px 13px;border-radius:999px;font-size:13px;font-weight:800;display:none;align-items:center;gap:6px;box-shadow:0 6px 18px rgba(0,0,0,.65);cursor:pointer}'
  ].join('\n');
  document.head.appendChild(style);

  const EMERGENCY_KEY = 'rv_emergency_trip';
  const STAMP_REGEX = /^\d{4}-\d{2}-\d{2}\s+\d{4}(?:\s+\d{4})?\s*/;
  const RADAR_REGEX = /radar|camera|camara|speed|fijo|movil|semaforo|fotocontrol/i;
  const routeColors = ['#38bdf8', '#f59e0b', '#10b981', '#a855f7', '#ec4899', '#eab308'];
  const activeTripLayers = new Map();
  let visibleTripIds = new Set();
  try {
    const savedVis = JSON.parse(localStorage.getItem('rv_vis_trips') || '[]');
    if (Array.isArray(savedVis)) visibleTripIds = new Set(savedVis.map(String));
  } catch (e) {}

  let radarsEnabled = localStorage.getItem('rv_radars_on') !== 'false';
  let limitSignEnabled = localStorage.getItem('rv_limit_sign_on') !== 'false';
  let telemetryEnabled = localStorage.getItem('rv_telemetry_on') === 'true';
  let allTripsShown = localStorage.getItem('rv_all_trips_on') === 'true';
  let poisVisible = localStorage.getItem('rv_pois_visible') !== 'false';
  let poiLabelsVisible = localStorage.getItem('rv_poi_labels_on') !== 'false';

  let _tpLastLat = null, _tpLastLon = null;
  window._tpCurrentStreet = '';
  window._tpCurrentAlt = null;

  let isRecording = false, isArmedRec = false, sessionId = null, startTimeStr = '';
  let startStreet = '', endStreet = '', smoothLat = null, smoothLon = null;
  let lastRawSampleMs = 0, ramPoints = [], tripMeters = 0, ptsSinceSave = 0;
  let lastCheckpointMs = 0, lastEmergSaveMs = 0, liveLine = null;

  const pad2 = n => String(n).padStart(2, '0');
  const stripLeadingStamp = s => String(s || '').replace(STAMP_REGEX, '').trim();
  const escHtml = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const angleDiff = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };

  function fastDistM(lat1, lon1, lat2, lon2) {
    const kx = 111320 * Math.cos(((lat1 + lat2) * 0.5) * Math.PI / 180);
    return Math.hypot((lon2 - lon1) * kx, (lat2 - lat1) * 110540);
  }

  function calcAltStats(pts) {
    if (!Array.isArray(pts)) return null;
    let min = Infinity, max = -Infinity, start = null, end = null, gain = 0, lastValid = null;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i]?.[3];
      if (typeof a === 'number' && !isNaN(a)) {
        if (start === null) start = a;
        end = a;
        if (a < min) min = a;
        if (a > max) max = a;
        if (lastValid !== null && (a - lastValid) >= 3) { gain += (a - lastValid); lastValid = a; }
        else if (lastValid === null || (lastValid - a) >= 3) lastValid = a;
      }
    }
    return min === Infinity ? null : { min: Math.round(min), max: Math.round(max), start: Math.round(start), end: Math.round(end), gain: Math.round(gain) };
  }

  function parseValidTs(val, fallbackDateStr) {
    const n = Number(val);
    if (!isNaN(n) && n > 1600000000000) return n;
    if (fallbackDateStr) {
      const m = String(fallbackDateStr).match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})[,\s]+(\d{1,2}):(\d{2})/);
      if (m) {
        const yr = Number(m[3].length === 2 ? '20' + m[3] : m[3]);
        return new Date(yr, Number(m[2]) - 1, Number(m[1]), Number(m[4]), Number(m[5])).getTime();
      }
    }
    return null;
  }

  function formatPoiStampLabel(poiOrTs, labelOpt, forFilename) {
    let ts = null, rawLbl = '';
    if (poiOrTs && typeof poiOrTs === 'object') { ts = parseValidTs(poiOrTs.id, poiOrTs.date); rawLbl = (poiOrTs.label || '').trim(); }
    else { ts = parseValidTs(poiOrTs, null) || Date.now(); rawLbl = (labelOpt || '').trim(); }
    const d = new Date(ts || Date.now());
    const stamp = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}${pad2(d.getMinutes())}`;
    const cleanLbl = stripLeadingStamp(rawLbl);
    const out = cleanLbl ? `${stamp} ${cleanLbl}` : stamp;
    return forFilename ? out.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim() : out;
  }
function formatRangeStampLabel(startTs, endTs, label, forFilename) {
    const d1 = new Date(startTs || Date.now());
    const d2 = new Date(endTs || startTs || Date.now());
    const datePart = `${d1.getFullYear()}-${pad2(d1.getMonth() + 1)}-${pad2(d1.getDate())}`;
    const hStart = `${pad2(d1.getHours())}${pad2(d1.getMinutes())}`;
    const hEnd = `${pad2(d2.getHours())}${pad2(d2.getMinutes())}`;
    const cleanLbl = stripLeadingStamp(label);
    const out = cleanLbl ? `${datePart} ${hStart} ${hEnd} ${cleanLbl}` : `${datePart} ${hStart} ${hEnd}`;
    return forFilename ? out.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim() : out;
  }

  function formatTripHeader(trip, forFilename) {
    const startTs = parseValidTs(trip.id, trip.date) || Date.now();
    let endTs = parseValidTs(trip.endId, null);
    if (!endTs && Array.isArray(trip.points) && trip.points.length > 0) {
      endTs = parseValidTs(trip.points[trip.points.length - 1]?.[2], null);
    }
    return formatRangeStampLabel(startTs, endTs || startTs, trip.label || '', forFilename);
  }

  function getCurCoords() {
    if (typeof lastLat === 'number' && typeof lastLon === 'number' && !isNaN(lastLat)) return { lat: lastLat, lon: lastLon };
    if (typeof _tpLastLat === 'number' && typeof _tpLastLon === 'number') return { lat: _tpLastLat, lon: _tpLastLon };
    return null;
  }

  function whenMapReady(cb) {
    if (typeof map !== 'undefined' && map && typeof L !== 'undefined') { cb(); return; }
    let tries = 0;
    const iv = setInterval(() => {
      tries++;
      if (typeof map !== 'undefined' && map && typeof L !== 'undefined') { clearInterval(iv); cb(); }
      else if (tries >= 80) clearInterval(iv);
    }, 150);
  }

  const bottomCard = document.getElementById('bottom-card');
  const colSpeed = document.getElementById('col-speed');
  const colOdo = document.getElementById('col-odo');
  if (bottomCard && colSpeed && colOdo) {
    const metricsRow = document.createElement('div');
    metricsRow.id = 'tp-metrics-row';
    const centerBadge = document.createElement('div');
    centerBadge.id = 'tp-center-badge';
    centerBadge.innerHTML = `<img id="tp-malvinas-img" src="${MALVINAS_ICON}" alt="Malvinas"><span id="tp-ver-tag">${TP_VERSION}</span>`;
    colSpeed.style.display = 'flex'; colSpeed.style.borderRight = 'none';
    colOdo.style.display = 'flex'; colOdo.style.borderLeft = 'none';
    metricsRow.append(colSpeed, centerBadge, colOdo);
    Array.from(bottomCard.children).forEach(ch => {
      if (ch !== metricsRow && !ch.contains(colSpeed) && !ch.contains(colOdo)) ch.style.display = 'none';
    });
    bottomCard.appendChild(metricsRow);
    bottomCard.insertAdjacentHTML('beforeend',
      '<div id="tp-btn-bar">' +
        '<button id="tp-btn-poi" class="tp-action-btn">📍 POI</button>' +
        '<button id="tp-btn-trips" class="tp-action-btn">📁 Datos</button>' +
        '<button id="tp-btn-rec" class="tp-action-btn"><span class="rec-dot"></span><span id="tp-rec-lbl">REC</span></button>' +
        '<button id="tp-btn-reset" class="tp-action-btn">↻ 0.0</button>' +
      '</div>'
    );
  }

  document.body.insertAdjacentHTML('beforeend',
    '<div id="tp-top-circles">' +
      '<button id="tp-btn-all-trips" class="tp-circle-btn" title="Ver todos los trayectos">🛣️</button>' +
      '<button id="tp-btn-all-pois" class="tp-circle-btn" title="Ver todos los POIs">📌</button>' +
      '<button id="tp-btn-tel" class="tp-circle-btn" title="Coordenadas y Altura">🛰️</button>' +
      '<button id="tp-btn-limit" class="tp-circle-btn" title="Mostrar/ocultar velocidad máxima">🛑</button>' +
      '<button id="tp-btn-rad" class="tp-circle-btn" title="Radares">📡</button>' +
    '</div>' +
    '<div id="tp-telemetry-box"><div>LAT: <span id="tp-tel-lat">--</span></div><div>LON: <span id="tp-tel-lon">--</span></div><div>ALT: <span id="tp-tel-alt">-- m</span></div></div>' +
    '<button id="tp-btn-recenter">🎯 Mi ubicación</button>' +
    '<div id="trips-modal" class="tp-modal"><div class="modal-box">' +
      `<div class="modal-header"><div style="display:flex;align-items:center;gap:8px;"><img src="${MALVINAS_ICON}" style="width:34px;height:22px;border-radius:4px;"><h3>Guardados y Mapas <small style="color:#64748b;font-size:11px;">${TP_VERSION}</small></h3></div><button id="btn-close-modal" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;">✕</button></div>` +
      '<div class="tp-tabs"><button id="tab-trips" class="tp-tab active">Recorridos</button><button id="tab-pois" class="tp-tab">POIs</button><button id="tab-maps" class="tp-tab">Mapas</button></div>' +
      '<div id="tp-toolbar"><label class="chk-wrap"><input type="checkbox" id="chk-show-poi-lbls"> Nombres</label><button id="btn-export-csv" class="t-btn" style="background:#16a34a;flex:0 0 auto;padding:7px 12px;">📤 CSV</button></div>' +
      '<div id="tp-list"></div>' +
    '</div></div>' +
    '<div id="poi-modal" class="tp-modal"><div class="modal-box" style="padding:16px;">' +
      '<div class="modal-header" style="padding:0 0 10px 0;"><h3>Guardar Punto (POI)</h3><button id="btn-close-poi" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;">✕</button></div>' +
      '<div id="poi-meta" style="font-size:12px;color:#94a3b8;margin-top:8px;"></div>' +
      '<input id="poi-input" type="text" maxlength="40" value="AUTO" placeholder="Etiqueta..." />' +
      '<button id="btn-save-poi" class="t-btn" style="background:#0d9488;padding:12px;font-size:14px;">Guardar POI</button>' +
    '</div></div>' +
    '<div id="trip-lbl-modal" class="tp-modal"><div class="modal-box" style="padding:16px;">' +
      '<div class="modal-header" style="padding:0 0 10px 0;"><h3>Etiqueta del Trayecto</h3><button id="btn-close-trip-lbl" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;">✕</button></div>' +
      '<div id="trip-lbl-meta" style="font-size:12px;color:#94a3b8;margin-top:8px;"></div>' +
      '<input id="trip-lbl-input" type="text" maxlength="40" placeholder="Ej: Viaje_Calafate (opcional)..." />' +
      '<button id="btn-confirm-trip-lbl" class="t-btn" style="background:#16a34a;padding:12px;font-size:14px;">Confirmar</button>' +
    '</div></div>'
  );

  const telBox = document.getElementById('tp-telemetry-box');
  const telLatEl = document.getElementById('tp-tel-lat');
  const telLonEl = document.getElementById('tp-tel-lon');
  const telAltEl = document.getElementById('tp-tel-alt');
  const btnTel = document.getElementById('tp-btn-tel');

  function updateAltitudeUI(alt) {
    if (typeof alt === 'number' && !isNaN(alt)) {
      window._tpCurrentAlt = Math.round(alt);
      if (telAltEl) telAltEl.textContent = `${window._tpCurrentAlt} m`;
    }
  }

  function updateTelemetryOverlay(lat, lon, alt) {
    if (!telemetryEnabled) return;
    if (telLatEl && typeof lat === 'number') telLatEl.textContent = lat.toFixed(5);
    if (telLonEl && typeof lon === 'number') telLonEl.textContent = lon.toFixed(5);
    if (telAltEl) telAltEl.textContent = typeof alt === 'number' ? `${Math.round(alt)} m` : '-- m';
  }

  function syncTelemetryState() {
    if (btnTel) { btnTel.classList.toggle('tp-toggle-on', telemetryEnabled); btnTel.classList.toggle('tp-toggle-off', !telemetryEnabled); }
    if (telBox) telBox.style.display = telemetryEnabled ? 'flex' : 'none';
    if (telemetryEnabled) { const c = getCurCoords(); if (c) updateTelemetryOverlay(c.lat, c.lon, window._tpCurrentAlt); }
  }
  if (btnTel) btnTel.onclick = () => { telemetryEnabled = !telemetryEnabled; localStorage.setItem('rv_telemetry_on', String(telemetryEnabled)); syncTelemetryState(); };
  syncTelemetryState();
let topAligned = false;
  function hidePanelToggleAndAlignTop() {
    if (topAligned) return;
    const topCircles = document.getElementById('tp-top-circles');
    if (!topCircles) return;
    const nativeBtns = Array.from(document.querySelectorAll('button')).filter(b => {
      if (b.closest('#tp-top-circles') || b.closest('#bottom-card') || b.closest('.tp-modal') || b.style.display === 'none') return false;
      const r = b.getBoundingClientRect();
      return r.top >= 0 && r.top <= 70 && r.width >= 30 && r.width <= 60 && Math.abs(r.width - r.height) <= 10;
    });
    if (nativeBtns.length > 0) {
      nativeBtns.sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
      if (nativeBtns.length >= 4) nativeBtns.pop().style.setProperty('display', 'none', 'important');
      const isSmall = window.innerWidth <= 410;
      const firstRect = nativeBtns[0].getBoundingClientRect();
      const targetH = isSmall ? '33px' : `${Math.round(firstRect.height)}px`;
      const targetW = isSmall ? '33px' : `${Math.round(firstRect.width)}px`;
      const parentBar = nativeBtns[0].parentElement;
      if (parentBar && getComputedStyle(parentBar).display.includes('flex')) {
        if (isSmall) parentBar.style.gap = '3px';
        Array.from(topCircles.children).forEach(btn => {
          btn.style.width = targetW; btn.style.height = targetH;
          parentBar.insertBefore(btn, nativeBtns[0]);
        });
        topCircles.remove();
      } else {
        topCircles.style.top = `${Math.round(firstRect.top)}px`;
        topCircles.style.right = `${Math.round(window.innerWidth - firstRect.left + 4)}px`;
        Array.from(topCircles.children).forEach(btn => { btn.style.width = targetW; btn.style.height = targetH; });
      }
      if (telBox) telBox.style.top = `${Math.round(firstRect.bottom) + 8}px`;
      topAligned = true;
    }
  }
  setTimeout(hidePanelToggleAndAlignTop, 180);
  setTimeout(hidePanelToggleAndAlignTop, 800);

  const btnLimit = document.getElementById('tp-btn-limit');
  function syncLimitSignState() {
    if (btnLimit) { btnLimit.classList.toggle('tp-toggle-on', limitSignEnabled); btnLimit.classList.toggle('tp-toggle-off', !limitSignEnabled); }
    document.body.classList.toggle('tp-hide-limit-sign', !limitSignEnabled);
    const signEl = document.getElementById('limit-sign');
    if (signEl) {
      if (!limitSignEnabled) signEl.style.setProperty('display', 'none', 'important');
      else signEl.style.removeProperty('display');
    }
  }
  if (btnLimit) btnLimit.onclick = () => {
    limitSignEnabled = !limitSignEnabled; localStorage.setItem('rv_limit_sign_on', String(limitSignEnabled)); syncLimitSignState();
    if (typeof speakText === 'function') speakText(limitSignEnabled ? 'Velocidad máxima activada' : 'Velocidad máxima desactivada');
  };
  syncLimitSignState();

  const origAudioPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    if (!limitSignEnabled && this !== silentAudio) {
      const src = (this.currentSrc || this.src || '').toLowerCase();
      const radarEl = document.getElementById('radar-alert');
      const radarVisible = radarEl && getComputedStyle(radarEl).display !== 'none' && radarsEnabled;
      if (!radarVisible || /speed|limit|exceso|veloc|beep|alarm/i.test(src)) return Promise.resolve();
    }
    return origAudioPlay.apply(this, arguments);
  };

  const AC = window.AudioContext || window.webkitAudioContext;
  if (AC) {
    const origCreateOsc = AC.prototype.createOscillator;
    AC.prototype.createOscillator = function () {
      const osc = origCreateOsc.apply(this, arguments);
      const origStart = osc.start;
      osc.start = function () {
        if (!limitSignEnabled) {
          const radarEl = document.getElementById('radar-alert');
          const radarVisible = radarEl && getComputedStyle(radarEl).display !== 'none' && radarsEnabled;
          if (!radarVisible) return;
        }
        return origStart.apply(this, arguments);
      };
      return osc;
    };
  }

  let resetTimer = null;
  const tpReset = document.getElementById('tp-btn-reset');
  if (tpReset) tpReset.onclick = () => {
    if (!tpReset.classList.contains('confirm')) {
      tpReset.classList.add('confirm'); tpReset.textContent = '¿Cero?';
      resetTimer = setTimeout(() => { tpReset.classList.remove('confirm'); tpReset.textContent = '↻ 0.0'; }, 3000);
    } else {
      clearTimeout(resetTimer); tpReset.classList.remove('confirm'); tpReset.textContent = '↻ 0.0';
      if (typeof odoMeters !== 'undefined') odoMeters = 0;
      if (typeof lastOdoLat !== 'undefined') lastOdoLat = null;
      if (typeof lastOdoLon !== 'undefined') lastOdoLon = null;
      const origReset = document.getElementById('reset-odo-btn');
      if (origReset) { try { origReset.click(); } catch (e) {} }
      const odoEl = document.getElementById('odo-val');
      if (odoEl) odoEl.textContent = '0.0';
      localStorage.setItem('rv_odo_km', '0');
    }
  };

  let dbPromise = null;
  function getDB() {
    if (!dbPromise) {
      dbPromise = new Promise((res, rej) => {
        const req = indexedDB.open('RadarVialDB', 3);
        req.onupgradeneeded = e => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains('trips')) db.createObjectStore('trips', { keyPath: 'id' });
          if (!db.objectStoreNames.contains('pois')) db.createObjectStore('pois', { keyPath: 'id' });
          if (!db.objectStoreNames.contains('tiles')) db.createObjectStore('tiles', { keyPath: 'key' }).createIndex('by_zone', 'zone', { unique: false });
        };
        req.onsuccess = e => res(e.target.result);
        req.onerror = e => { dbPromise = null; rej(e.target.error); };
      });
    }
    return dbPromise;
  }

  async function dbPut(store, item) {
    const db = await getDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).put(item);
      tx.oncomplete = () => res();
      tx.onerror = e => {
        if (e.target?.error?.name === 'QuotaExceededError') {
          try {
            const req = db.transaction('tiles', 'readwrite').objectStore('tiles').index('by_zone').openCursor('roaming');
            let delCnt = 0;
            req.onsuccess = ev => { const c = ev.target.result; if (c && delCnt < 60) { c.delete(); delCnt++; c.continue(); } };
          } catch (err) {}
        }
        rej(e.target.error);
      };
    });
  }

  async function dbGet(store, key) {
    const db = await getDB();
    return new Promise(res => {
      const req = db.transaction(store, 'readonly').objectStore(store).get(key);
      req.onsuccess = () => res(req.result || null);
      req.onerror = () => res(null);
    });
  }

  async function dbGetAll(store) {
    const db = await getDB();
    return new Promise(res => {
      const req = db.transaction(store, 'readonly').objectStore(store).getAll();
      req.onsuccess = () => res((req.result || []).sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0)));
      req.onerror = () => res([]);
    });
  }

  async function dbDel(store, key) {
    const db = await getDB();
    return new Promise(res => {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).delete(key);
      tx.oncomplete = () => res();
      tx.onerror = () => res();
    });
  }

  let offlineLayerInstalled = false;
  function installOfflineTileCache() {
    if (offlineLayerInstalled || typeof L === 'undefined' || !L.TileLayer) return;
    offlineLayerInstalled = true;
    const origCreateTile = L.TileLayer.prototype.createTile;
    L.TileLayer.prototype.createTile = function (coords, done) {
      const tile = origCreateTile.call(this, coords, done);
      if (this.options?._tpNoCache) return tile;
      const url = this.getTileUrl(coords);
      if (!url || url.startsWith('data:') || url.startsWith('blob:')) return tile;
      const key = `${coords.z}/${coords.x}/${coords.y}`;
      tile.onerror = () => {};
      dbGet('tiles', key).then(rec => {
        if (rec?.blob) {
          const objUrl = URL.createObjectURL(rec.blob);
          tile.onload = () => { URL.revokeObjectURL(objUrl); done(null, tile); };
          tile.src = objUrl;
        } else if (navigator.onLine !== false) {
          fetch(url, { mode: 'cors' }).then(r => r.ok ? r.blob() : null).then(blob => {
            if (blob && blob.size > 100) dbPut('tiles', { key, blob, zone: (coords.z >= 11 && coords.z <= 14) ? 'amba' : 'roaming', size: blob.size, ts: Date.now() }).catch(() => {});
          }).catch(() => {});
        }
      }).catch(() => {});
      return tile;
    };
  }
  installOfflineTileCache();
const btnRad = document.getElementById('tp-btn-rad');
  function isRadarLeafletLayer(layer) {
    if (!layer || layer._tpUserTrip) return false;
    const opt = layer.options || {};
    if (opt.pane === 'tilePane' || layer._url) return false;
    if (RADAR_REGEX.test(`${opt.className || ''} ${opt.title || ''} ${opt.alt || ''}`)) return true;
    if (typeof layer.getPopup === 'function' && layer.getPopup() && /radar|cámara|camara|fotocontrol|velocidad|km\/h/i.test(String(layer.getPopup().getContent() || ''))) return true;
    if (layer instanceof L.Circle || layer instanceof L.CircleMarker) {
      if (/ef4444|dc2626|f59e0b|red|orange/.test(String(opt.color || opt.fillColor || '').toLowerCase())) return true;
    }
    return false;
  }

  function syncRadarState() {
    if (btnRad) { btnRad.classList.toggle('tp-toggle-on', radarsEnabled); btnRad.classList.toggle('tp-toggle-off', !radarsEnabled); }
    const alertEl = document.getElementById('radar-alert');
    if (alertEl && !radarsEnabled) alertEl.style.display = 'none';
    if (typeof map !== 'undefined' && map?.eachLayer) {
      map.eachLayer(l => {
        if (!isRadarLeafletLayer(l)) return;
        const el = typeof l.getElement === 'function' ? l.getElement() : (l._path || l._icon);
        if (el) el.style.display = radarsEnabled ? '' : 'none';
      });
    }
  }
  if (btnRad) btnRad.onclick = () => {
    radarsEnabled = !radarsEnabled; localStorage.setItem('rv_radars_on', String(radarsEnabled)); syncRadarState();
    if (typeof speakText === 'function') speakText(radarsEnabled ? 'Radares activados' : 'Radares desactivados');
  };
  syncRadarState();

  const interceptorIv = setInterval(() => {
    let pending = 0;
    if (typeof window.speakText === 'function' && !window.speakText._tpWrapped) {
      const origSpeak = window.speakText;
      window.speakText = function (msg) {
        const s = String(msg || '');
        if (!radarsEnabled && /radar|cámara|camara|fotocontrol|semáforo|semaforo/i.test(s)) return;
        if (!limitSignEnabled && !/desactivada/i.test(s) && /velocidad|límite|limite|exceso|máxima|maxima|despacio|supera|km\/h/i.test(s)) return;
        return origSpeak.apply(this, arguments);
      };
      window.speakText._tpWrapped = true;
    } else if (!window.speakText?._tpWrapped) pending++;

    if (typeof window.applySpeedLimit === 'function' && !window.applySpeedLimit._tpWrapped) {
      const origApplyLimit = window.applySpeedLimit;
      window.applySpeedLimit = function () { const res = origApplyLimit.apply(this, arguments); syncLimitSignState(); return res; };
      window.applySpeedLimit._tpWrapped = true;
    } else if (!window.applySpeedLimit?._tpWrapped) pending++;

    if (typeof map !== 'undefined' && map && !map._tpLayerHooked) {
      map._tpLayerHooked = true;
      map.on('layeradd', e => {
        if (!radarsEnabled && isRadarLeafletLayer(e.layer)) {
          setTimeout(() => { const el = typeof e.layer.getElement === 'function' ? e.layer.getElement() : (e.layer._path || e.layer._icon); if (el) el.style.display = 'none'; }, 0);
        }
      });
    } else if (!map?._tpLayerHooked) pending++;

    if (pending === 0) clearInterval(interceptorIv);
  }, 1200);

  const btnRecenter = document.getElementById('tp-btn-recenter');
  let _tpFocusLock = false, userCustomZoom = null, mapHooked = false;
  function setFreeExploration(lock) { _tpFocusLock = lock; if (btnRecenter) btnRecenter.style.display = lock ? 'flex' : 'none'; }
  window._tpResumeFollow = () => {
    userCustomZoom = null; setFreeExploration(false);
    const c = getCurCoords();
    if (typeof map !== 'undefined' && map && c) map.setView([c.lat, c.lon], map.getZoom(), { _tpForce: true });
  };
  if (btnRecenter) btnRecenter.onclick = window._tpResumeFollow;

  whenMapReady(() => {
    if (mapHooked) return; mapHooked = true;
    const origSetView = map.setView.bind(map), origPanTo = map.panTo.bind(map);
    map.setView = function (center, zoom, options) {
      if (_tpFocusLock && !options?._tpForce) return this;
      return origSetView(center, (!options?._tpForce && userCustomZoom !== null) ? userCustomZoom : zoom, options);
    };
    map.panTo = function (latlng, options) { return (_tpFocusLock && !options?._tpForce) ? this : origPanTo(latlng, options); };
    map.on('dragstart', () => setFreeExploration(true));
    map.on('zoomend', () => { if (!_tpFocusLock) userCustomZoom = map.getZoom(); if (!radarsEnabled) syncRadarState(); });
    syncRadarState();
  });

  const spatialCache = { lat: null, lon: null, ways: [], ts: 0, fetching: false };
  function distPtToSegM(pLat, pLon, aLat, aLon, bLat, bLon) {
    const cosLat = Math.cos(pLat * Math.PI / 180);
    const px = pLon * 111320 * cosLat, py = pLat * 110540, ax = aLon * 111320 * cosLat, ay = aLat * 110540, bx = bLon * 111320 * cosLat, by = bLat * 110540;
    const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    const t = l2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2));
    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
  }
  function calcSegBearing(aLat, aLon, bLat, bLon) {
    const dLon = (bLon - aLon) * Math.PI / 180;
    const y = Math.sin(dLon) * Math.cos(bLat * Math.PI / 180);
    const x = Math.cos(aLat * Math.PI / 180) * Math.sin(bLat * Math.PI / 180) - Math.sin(aLat * Math.PI / 180) * Math.cos(bLat * Math.PI / 180) * Math.cos(dLon);
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  }
  function pickBestWay(ways, lat, lon, heading) {
    let best = null, bestScore = Infinity;
    const hasHeading = typeof heading === 'number' && !isNaN(heading);
    for (const w of ways) {
      if (!w.geometry || w.geometry.length < 2) continue;
      const isMajor = /motorway|trunk|primary|secondary/.test(w.tags?.highway || '');
      for (let i = 0; i < w.geometry.length - 1; i++) {
        const a = w.geometry[i], b = w.geometry[i + 1], dist = distPtToSegM(lat, lon, a.lat, a.lon, b.lat, b.lon);
        if (dist > 45) continue;
        let penalty = 0;
        if (hasHeading) {
          const segBrg = calcSegBearing(a.lat, a.lon, b.lat, b.lon);
          const diff = w.tags?.oneway === 'yes' ? angleDiff(heading, segBrg) : Math.min(angleDiff(heading, segBrg), angleDiff(heading, (segBrg + 180) % 360));
          penalty += diff > 55 ? 1000 : diff * 0.45;
        }
        const score = dist + penalty - (isMajor ? 6 : 0);
        if (score < bestScore) { bestScore = score; best = w; }
      }
    }
    return best;
  }
  async function fetchWaysAround(lat, lon) {
    if (spatialCache.fetching || navigator.onLine === false) return;
    spatialCache.fetching = true;
    const q = `[out:json][timeout:3];way(around:80,${lat},${lon})["highway"~"motorway|trunk|primary|secondary|tertiary|residential|unclassified|service"];out body geom;`;
    for (const ep of ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter']) {
      try {
        const ctrl = new AbortController(), tid = setTimeout(() => ctrl.abort(), 3500);
        const res = await fetch(ep, { method: 'POST', body: q, signal: ctrl.signal }); clearTimeout(tid);
        if (!res.ok) continue;
        const data = await res.json();
        if (Array.isArray(data?.elements)) { spatialCache.lat = lat; spatialCache.lon = lon; spatialCache.ways = data.elements; spatialCache.ts = Date.now(); break; }
      } catch (e) {}
    }
    spatialCache.fetching = false;
  }
  async function queryRoadData(lat, lon, heading) {
    _tpLastLat = lat; _tpLastLon = lon;
    const moved = spatialCache.lat === null ? 999 : fastDistM(spatialCache.lat, spatialCache.lon, lat, lon);
    if (moved > 120 || (Date.now() - spatialCache.ts) > 15000) await fetchWaysAround(lat, lon);
    const best = pickBestWay(spatialCache.ways, lat, lon, heading);
    if (!best) return null;
    const tags = best.tags || {}; let limit = null;
    if (tags.maxspeed) {
      const m = String(tags.maxspeed).match(/\d+/);
      limit = m ? parseInt(m[0], 10) : (tags.maxspeed === 'AR:urban' ? 40 : (tags.maxspeed === 'AR:urban:avenue' ? 60 : null));
    }
    return { name: tags.name || tags.ref || '', limit };
  }
  const origFetch = window.fetch;
  window.fetch = async function (input) {
    const url = typeof input === 'string' ? input : (input?.url || '');
    if (url.includes('nominatim.openstreetmap.org/reverse') || url.includes('overpass')) {
      const mLat = url.match(/lat=([-0-9.]+)/), mLon = url.match(/lon=([-0-9.]+)/);
      const lat = mLat ? parseFloat(mLat[1]) : (typeof lastLat === 'number' ? lastLat : null);
      const lon = mLon ? parseFloat(mLon[1]) : (typeof lastLon === 'number' ? lastLon : null);
      if (lat !== null && lon !== null) {
        const info = await queryRoadData(lat, lon, typeof lastValidHeading === 'number' ? lastValidHeading : null);
        if (info?.name) window._tpCurrentStreet = info.name;
        if (info?.limit && typeof applySpeedLimit === 'function') applySpeedLimit(info.limit, false);
        if (url.includes('nominatim')) return new Response(JSON.stringify({ address: { road: info ? info.name : '' }, display_name: info ? info.name : '' }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
    }
    return origFetch.apply(this, arguments);
  };
let wakeLockObj = null, silentAudio = null, silentBlobUrl = null;
  function createModulatedSilentWav() {
    if (silentBlobUrl) return silentBlobUrl;
    const sr = 8000, samples = sr * 4, buf = new ArrayBuffer(44 + samples * 2), v = new DataView(buf);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + samples * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, samples * 2, true);
    for (let i = 0; i < samples; i++) v.setInt16(44 + i * 2, i % 400 === 0 ? 1 : 0, true);
    return (silentBlobUrl = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' })));
  }
  async function startBackgroundKeepAlive() {
    try { if ('wakeLock' in navigator && !wakeLockObj) { wakeLockObj = await navigator.wakeLock.request('screen'); wakeLockObj.onrelease = () => { wakeLockObj = null; }; } } catch (e) {}
    try { if (!silentAudio) { silentAudio = new Audio(createModulatedSilentWav()); silentAudio.loop = true; silentAudio.volume = 0.01; } await silentAudio.play(); } catch (e) {}
  }
  function stopBackgroundKeepAlive() {
    if (wakeLockObj) { try { wakeLockObj.release(); } catch (e) {} wakeLockObj = null; }
    if (silentAudio) { try { silentAudio.pause(); } catch (e) {} }
  }
  function simplifyDPIterative(pts, tol) {
    if (!Array.isArray(pts) || pts.length <= 2) return pts || [];
    const keep = new Uint8Array(pts.length); keep[0] = 1; keep[pts.length - 1] = 1;
    const stack = [[0, pts.length - 1]];
    while (stack.length) {
      const [s, e] = stack.pop(); let maxD = 0, idx = -1;
      for (let i = s + 1; i < e; i++) { const d = distPtToSegM(pts[i][0], pts[i][1], pts[s][0], pts[s][1], pts[e][0], pts[e][1]); if (d > maxD) { maxD = d; idx = i; } }
      if (maxD > tol && idx !== -1) { keep[idx] = 1; stack.push([s, idx], [idx, e]); }
    }
    return pts.filter((_, i) => keep[i]);
  }
  const btnAllTrips = document.getElementById('tp-btn-all-trips'); let tripsToggleSeq = 0, visSaveTimer = null;
  function syncAllTripsBtnVisual(active) { allTripsShown = active; localStorage.setItem('rv_all_trips_on', String(active)); if (btnAllTrips) { btnAllTrips.classList.toggle('tp-toggle-on', active); btnAllTrips.classList.toggle('tp-toggle-off', !active); } }
  syncAllTripsBtnVisual(allTripsShown);
  const persistVisibleTrips = () => { clearTimeout(visSaveTimer); visSaveTimer = setTimeout(() => localStorage.setItem('rv_vis_trips', JSON.stringify([...visibleTripIds])), 150); };
  function toggleTripOnMap(trip, show) {
    const tid = String(trip.id);
    whenMapReady(() => {
      if (activeTripLayers.has(tid)) { map.removeLayer(activeTripLayers.get(tid)); activeTripLayers.delete(tid); }
      if (show && Array.isArray(trip.points)) {
        visibleTripIds.add(tid);
        const latlngs = trip.points.map(p => [Number(p[0]), Number(p[1])]).filter(c => !isNaN(c[0]) && !isNaN(c[1]));
        if (latlngs.length >= 2) {
          const colIdx = Math.abs(Number(trip.id) || tid.split('').reduce((a, c) => a + c.charCodeAt(0), 0)) % routeColors.length;
          const poly = L.polyline(latlngs, { color: routeColors[colIdx], weight: 6, opacity: 0.92, smoothFactor: 1.5 }).bindPopup(`${escHtml(formatTripHeader(trip, false))} (${escHtml(trip.km)} km)`);
          const cStart = L.circleMarker(latlngs[0], { radius: 6, color: '#fff', fillColor: '#22c55e', fillOpacity: 1 });
          const cEnd = L.circleMarker(latlngs[latlngs.length - 1], { radius: 6, color: '#fff', fillColor: '#ef4444', fillOpacity: 1 });
          poly._tpUserTrip = cStart._tpUserTrip = cEnd._tpUserTrip = true;
          const grp = L.layerGroup([poly, cStart, cEnd]); grp._tpUserTrip = true; grp.addTo(map);
          activeTripLayers.set(tid, grp);
        }
      } else visibleTripIds.delete(tid);
      persistVisibleTrips();
    });
  }
  async function setAllTripsVisibility(show) {
    const seq = ++tripsToggleSeq; syncAllTripsBtnVisual(show);
    const finished = (await dbGetAll('trips')).filter(t => t.completed !== false);
    if (seq !== tripsToggleSeq) return;
    finished.forEach(t => toggleTripOnMap(t, show));
    if (typeof speakText === 'function') speakText(show ? `Mostrando ${finished.length} trayectos` : 'Trayectos ocultos');
  }
  if (btnAllTrips) btnAllTrips.onclick = () => setAllTripsVisibility(!allTripsShown);
  const saveEmergencyLocal = () => { if (sessionId && ramPoints.length) try { localStorage.setItem(EMERGENCY_KEY, JSON.stringify({ id: sessionId, date: startTimeStr, startStreet, endStreet, tripMeters, updatedAt: Date.now(), tail: ramPoints.slice(-80) })); } catch (e) {} };
  const btnRec = document.getElementById('tp-btn-rec'), recLbl = document.getElementById('tp-rec-lbl');
  async function flushTrip(completed, customLabel) {
    if (!sessionId || ramPoints.length < 2) return null;
    const nowEnd = Date.now(), cleanPts = completed ? simplifyDPIterative(ramPoints, 3) : ramPoints.slice();
    const altStats = calcAltStats(cleanPts);
    const tripObj = { id: sessionId, endId: completed ? nowEnd : null, date: startTimeStr, label: (customLabel || '').trim(), route: `${startStreet || 'Origen'} -> ${endStreet || 'Destino'}`, km: (tripMeters / 1000).toFixed(2), altRange: altStats, altStart: altStats?.start ?? null, altEnd: altStats?.end ?? null, altMin: altStats?.min ?? null, altMax: altStats?.max ?? null, altGain: altStats?.gain ?? 0, points: cleanPts, completed, updatedAt: nowEnd };
    await dbPut('trips', tripObj);
    if (completed) { localStorage.removeItem(EMERGENCY_KEY); toggleTripOnMap(tripObj, true); }
    return tripObj;
  }
  function startRecordingAt(lat, lon) {
    isArmedRec = false; isRecording = true; sessionId = Date.now();
    startTimeStr = formatPoiStampLabel(sessionId, '', false); startStreet = window._tpCurrentStreet || 'Origen'; endStreet = startStreet;
    smoothLat = lat; smoothLon = lon; lastRawSampleMs = Date.now();
    ramPoints = [[Number(lat.toFixed(6)), Number(lon.toFixed(6)), Date.now(), window._tpCurrentAlt]];
    tripMeters = ptsSinceSave = 0; lastCheckpointMs = lastEmergSaveMs = Date.now(); saveEmergencyLocal();
    if (btnRec && recLbl) { btnRec.classList.remove('armed'); btnRec.classList.add('recording'); recLbl.textContent = 'STOP'; }
    whenMapReady(() => { if (liveLine) map.removeLayer(liveLine); liveLine = L.polyline([[lat, lon]], { color: '#38bdf8', weight: 5 }); liveLine._tpUserTrip = true; liveLine.addTo(map); });
    startBackgroundKeepAlive();
    if (typeof speakText === 'function') speakText('Grabación iniciada');
  }
  dbGetAll('trips').then(async trips => {
    let emerg = null; try { emerg = JSON.parse(localStorage.getItem(EMERGENCY_KEY) || 'null'); } catch (e) {}
    const openTrip = trips.find(t => t.completed === false), active = openTrip || emerg;
    if (active) {
      const pts = Array.isArray(openTrip?.points) ? openTrip.points.slice() : [];
      if (emerg?.id === active.id && Array.isArray(emerg.tail)) { const lastTs = pts.length ? (pts[pts.length - 1][2] || 0) : 0; emerg.tail.forEach(p => { if ((p[2] || 0) > lastTs) pts.push(p); }); }
      const lastAct = (emerg?.id === active.id ? emerg.updatedAt : active.updatedAt) || Number(active.id) || Date.now();
      if ((Date.now() - lastAct) / 60000 <= 45 && pts.length >= 1 && btnRec && recLbl) {
        isRecording = true; sessionId = active.id; startTimeStr = active.date;
        const parts = (active.route || '').split(' -> ');
        startStreet = emerg?.startStreet || parts[0] || 'Origen'; endStreet = emerg?.endStreet || parts[1] || startStreet;
        ramPoints = pts; const lastP = pts[pts.length - 1]; smoothLat = Number(lastP[0]); smoothLon = Number(lastP[1]); lastRawSampleMs = Date.now();
        tripMeters = emerg?.id === active.id ? emerg.tripMeters : (parseFloat(active.km || '0') * 1000);
        btnRec.classList.add('recording'); recLbl.textContent = 'STOP';
        whenMapReady(() => { liveLine = L.polyline(ramPoints.map(p => [Number(p[0]), Number(p[1])]), { color: '#38bdf8', weight: 5 }); liveLine._tpUserTrip = true; liveLine.addTo(map); });
        startBackgroundKeepAlive(); if (typeof speakText === 'function') speakText('Recorrido reanudado');
      } else if (pts.length >= 2) {
        const closedPts = simplifyDPIterative(pts, 3), altStats = calcAltStats(closedPts);
        const closed = { id: active.id, endId: parseValidTs(closedPts[closedPts.length - 1][2], null) || lastAct || Date.now(), date: active.date, label: 'Recuperado', route: `${active.route || 'Ruta'} (Recuperado)`, km: (emerg?.id === active.id ? emerg.tripMeters / 1000 : parseFloat(active.km || '0')).toFixed(2), altRange: altStats, altStart: altStats?.start ?? null, altEnd: altStats?.end ?? null, altMin: altStats?.min ?? null, altMax: altStats?.max ?? null, altGain: altStats?.gain ?? 0, points: closedPts, completed: true };
        await dbPut('trips', closed); localStorage.removeItem(EMERGENCY_KEY); toggleTripOnMap(closed, true);
      } else { if (openTrip) await dbDel('trips', openTrip.id); localStorage.removeItem(EMERGENCY_KEY); }
    }
    trips.filter(t => t.completed !== false).forEach(t => { if (allTripsShown || visibleTripIds.has(String(t.id))) toggleTripOnMap(t, true); });
  }).catch(() => {});
  const tripLblModal = document.getElementById('trip-lbl-modal'), tripLblInput = document.getElementById('trip-lbl-input'), btnConfirmTripLbl = document.getElementById('btn-confirm-trip-lbl');
  let onTripLabelConfirm = null;
  function askTripLabel(metaText, initialVal, cb) {
    onTripLabelConfirm = cb; document.getElementById('trip-lbl-meta').textContent = metaText;
    tripLblInput.value = initialVal || ''; btnConfirmTripLbl.disabled = false; tripLblModal.classList.add('open');
    setTimeout(() => { tripLblInput.focus(); tripLblInput.select(); }, 80);
  }
  btnConfirmTripLbl.onclick = () => {
    if (btnConfirmTripLbl.disabled) return; btnConfirmTripLbl.disabled = true;
    const val = (tripLblInput.value || '').trim(); tripLblModal.classList.remove('open');
    if (onTripLabelConfirm) { const fn = onTripLabelConfirm; onTripLabelConfirm = null; fn(val); }
  };
  document.getElementById('btn-close-trip-lbl').onclick = () => {
    tripLblModal.classList.remove('open');
    if (onTripLabelConfirm) { const fn = onTripLabelConfirm; onTripLabelConfirm = null; fn(''); }
  };
  if (btnRec) btnRec.onclick = async () => {
    if (!isRecording && !isArmedRec) {
      const c = getCurCoords();
      if (!c) { isArmedRec = true; btnRec.classList.add('armed'); recLbl.textContent = 'GPS...'; return typeof speakText === 'function' && speakText('Esperando señal GPS para iniciar'); }
      startRecordingAt(c.lat, c.lon);
    } else if (isArmedRec && !isRecording) { isArmedRec = false; btnRec.classList.remove('armed'); recLbl.textContent = 'REC'; }
    else {
      isRecording = isArmedRec = false; btnRec.classList.remove('recording', 'armed'); recLbl.textContent = 'REC'; stopBackgroundKeepAlive();
      if (liveLine && typeof map !== 'undefined' && map) { map.removeLayer(liveLine); liveLine = null; }
      if (ramPoints.length < 2) {
        if (sessionId) await dbDel('trips', sessionId);
        localStorage.removeItem(EMERGENCY_KEY); sessionId = smoothLat = smoothLon = null; ramPoints = [];
        return typeof speakText === 'function' && speakText('Sin desplazamiento suficiente, recorrido descartado');
      }
      askTripLabel(`Recorrido: ${(tripMeters / 1000).toFixed(2)} km • Escribí una etiqueta:`, '', async lbl => {
        await flushTrip(true, lbl); sessionId = smoothLat = smoothLon = null; ramPoints = [];
        if (typeof speakText === 'function') speakText('Recorrido guardado');
      });
    }
  };
  const emergencySave = () => { if (isRecording) { saveEmergencyLocal(); flushTrip(false).catch(() => {}); } };
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' ? emergencySave() : (isRecording && startBackgroundKeepAlive()));
  document.addEventListener('pointerdown', () => { if (isRecording && silentAudio?.paused) try { silentAudio.play(); } catch (e) {} }, { passive: true });
  window.addEventListener('pagehide', emergencySave);
  window.addEventListener('beforeunload', () => { emergencySave(); if (silentBlobUrl) try { URL.revokeObjectURL(silentBlobUrl); } catch (e) {} });
function processTrackSample(lat, lon, acc, rawSpdKmh) {
    _tpLastLat = lat; _tpLastLon = lon; updateTelemetryOverlay(lat, lon, window._tpCurrentAlt);
    if (isArmedRec && acc <= 35) return startRecordingAt(lat, lon);
    if (!isRecording || !ramPoints.length || acc > 28) return;
    if (typeof window._tpCurrentAlt === 'number') {
      for (let i = 0; i < ramPoints.length && ramPoints[i][3] === null; i++) ramPoints[i][3] = window._tpCurrentAlt;
    }
    const now = Date.now(), dtSec = lastRawSampleMs ? Math.max(0.5, (now - lastRawSampleMs) / 1000) : 1; lastRawSampleMs = now;
    const alpha = acc <= 10 ? 0.65 : (acc <= 18 ? 0.45 : 0.30);
    smoothLat = smoothLat === null ? lat : (smoothLat + alpha * (lat - smoothLat));
    smoothLon = smoothLon === null ? lon : (smoothLon + alpha * (lon - smoothLon));
    const last = ramPoints[ramPoints.length - 1], step = fastDistM(last[0], last[1], smoothLat, smoothLon);
    const effSpd = (typeof rawSpdKmh === 'number' && !isNaN(rawSpdKmh) && rawSpdKmh > 0) ? rawSpdKmh : ((step / dtSec) * 3.6);
    if (step <= 7 || step >= 450 || (effSpd <= 3 && step <= 15)) return;
    if (ramPoints.length >= 2 && effSpd > 15 && step < 35) {
      const prev = ramPoints[ramPoints.length - 2];
      const b1 = Math.atan2(last[1] - prev[1], last[0] - prev[0]) * 180 / Math.PI, b2 = Math.atan2(smoothLon - last[1], smoothLat - last[0]) * 180 / Math.PI;
      if (angleDiff((b1 + 360) % 360, (b2 + 360) % 360) > 75) return;
    }
    tripMeters += step; endStreet = window._tpCurrentStreet || endStreet;
    const ptAlt = typeof window._tpCurrentAlt === 'number' ? window._tpCurrentAlt : (typeof last[3] === 'number' ? last[3] : null);
    ramPoints.push([Number(smoothLat.toFixed(6)), Number(smoothLon.toFixed(6)), now, ptAlt]);
    if (liveLine) liveLine.addLatLng([smoothLat, smoothLon]);
    if (now - lastEmergSaveMs >= 4000) { lastEmergSaveMs = now; saveEmergencyLocal(); }
    if (++ptsSinceSave >= 8 || (now - lastCheckpointMs) >= 12000) { ptsSinceSave = 0; lastCheckpointMs = now; flushTrip(false).catch(() => {}); }
  }

  let watchHooked = false;
  if (navigator.geolocation?.watchPosition) {
    const origWatch = navigator.geolocation.watchPosition.bind(navigator.geolocation);
    navigator.geolocation.watchPosition = function (success, error, opts) {
      watchHooked = true;
      return origWatch(pos => {
        if (typeof success === 'function') success(pos);
        updateAltitudeUI(pos.coords.altitude);
        processTrackSample(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy || 10, pos.coords.speed != null ? pos.coords.speed * 3.6 : null);
      }, error, opts);
    };
  }
  setInterval(() => {
    const c = getCurCoords(); if (!c) return;
    if (telemetryEnabled) updateTelemetryOverlay(c.lat, c.lon, window._tpCurrentAlt);
    if (!watchHooked && (isRecording || isArmedRec)) processTrackSample(c.lat, c.lon, 10, typeof currentSpeed === 'number' ? currentSpeed : null);
  }, 1200);

  const btnAllPois = document.getElementById('tp-btn-all-pois'), chkShowPoiLbls = document.getElementById('chk-show-poi-lbls'), poiMarkersMap = new Map();
  let poiLayerGroup = null;

  function renderPoiMarker(poi) {
    const pLat = Number(poi.lat), pLon = Number(poi.lon);
    if (isNaN(pLat) || isNaN(pLon)) return;
    const pid = String(poi.id);
    whenMapReady(() => {
      if (!poiLayerGroup) { poiLayerGroup = L.layerGroup(); poiLayerGroup._tpUserTrip = true; }
      if (poisVisible && !map.hasLayer(poiLayerGroup)) poiLayerGroup.addTo(map);
      if (poiMarkersMap.has(pid)) poiLayerGroup.removeLayer(poiMarkersMap.get(pid));
      const pinEl = document.createElement('div'); pinEl.className = 'poi-pin';
      const onlyLbl = stripLeadingStamp(poi.label) || 'AUTO';
      const m = L.marker([pLat, pLon], { icon: L.divIcon({ className: '', html: pinEl, iconSize: new L.Point(22, 22), iconAnchor: new L.Point(11, 22) }) })
        .bindPopup(`📍 ${escHtml(onlyLbl)}`).bindTooltip(escHtml(onlyLbl), { permanent: true, direction: 'top', offset: [0, -24], interactive: false, className: 'poi-map-lbl' });
      m._tpUserTrip = true; m.addTo(poiLayerGroup); poiMarkersMap.set(pid, m);
      poisVisible && poiLabelsVisible ? m.openTooltip() : m.closeTooltip();
    });
  }

  function setPoiLabelsVisibility(show) {
    poiLabelsVisible = show; localStorage.setItem('rv_poi_labels_on', String(poiLabelsVisible));
    document.body.classList.toggle('tp-hide-poi-labels', !poiLabelsVisible);
    if (chkShowPoiLbls) chkShowPoiLbls.checked = poiLabelsVisible;
    if (poisVisible) poiMarkersMap.forEach(m => poiLabelsVisible ? m.openTooltip() : m.closeTooltip());
  }
  setPoiLabelsVisibility(poiLabelsVisible);
  if (chkShowPoiLbls) chkShowPoiLbls.onchange = () => setPoiLabelsVisibility(chkShowPoiLbls.checked);

  function setPoisVisibility(show, announce) {
    poisVisible = show; localStorage.setItem('rv_pois_visible', String(poisVisible));
    if (btnAllPois) { btnAllPois.classList.toggle('tp-toggle-on', poisVisible); btnAllPois.classList.toggle('tp-toggle-off', !poisVisible); }
    whenMapReady(() => {
      if (!poiLayerGroup) { poiLayerGroup = L.layerGroup(); poiLayerGroup._tpUserTrip = true; }
      if (poisVisible) {
        if (!map.hasLayer(poiLayerGroup)) poiLayerGroup.addTo(map);
        if (poiMarkersMap.size === 0) dbGetAll('pois').then(pois => pois.forEach(renderPoiMarker)).catch(() => {});
        else setPoiLabelsVisibility(poiLabelsVisible);
      } else if (map.hasLayer(poiLayerGroup)) map.removeLayer(poiLayerGroup);
    });
    if (announce && typeof speakText === 'function') speakText(poisVisible ? 'POIs visibles' : 'POIs ocultos');
  }
  if (btnAllPois) btnAllPois.onclick = () => setPoisVisibility(!poisVisible, true);
  whenMapReady(() => {
    poiLayerGroup = L.layerGroup(); poiLayerGroup._tpUserTrip = true;
    if (poisVisible) poiLayerGroup.addTo(map);
    dbGetAll('pois').then(pois => pois.forEach(renderPoiMarker)).catch(() => {});
  });
  setPoisVisibility(poisVisible, false);

  const poiModal = document.getElementById('poi-modal'), poiInput = document.getElementById('poi-input'), btnSavePoi = document.getElementById('btn-save-poi');
  let pendingPoi = null;
  document.getElementById('tp-btn-poi').onclick = () => {
    const c = getCurCoords(); if (!c) return typeof speakText === 'function' && speakText('Esperando señal GPS');
    const nowId = Date.now(), nowStr = formatPoiStampLabel(nowId, '', false), altVal = typeof window._tpCurrentAlt === 'number' ? window._tpCurrentAlt : null;
    pendingPoi = { id: nowId, lat: Number(c.lat.toFixed(6)), lon: Number(c.lon.toFixed(6)), alt: altVal, date: nowStr };
    document.getElementById('poi-meta').textContent = altVal !== null ? `${nowStr} • ⛰️ ${altVal} m` : nowStr;
    poiInput.value = 'AUTO'; btnSavePoi.disabled = false; poiModal.classList.add('open');
    setTimeout(() => { poiInput.focus(); poiInput.select(); }, 80);
  };
  document.getElementById('btn-close-poi').onclick = () => { poiModal.classList.remove('open'); pendingPoi = null; };
  btnSavePoi.onclick = async () => {
    if (!pendingPoi || btnSavePoi.disabled) return; btnSavePoi.disabled = true;
    const item = pendingPoi; pendingPoi = null; item.label = (poiInput.value || 'AUTO').trim() || 'AUTO';
    await dbPut('pois', item); if (!poisVisible) setPoisVisibility(true, false);
    renderPoiMarker(item); poiModal.classList.remove('open');
    if (typeof speakText === 'function') speakText(`Punto ${item.label} guardado`);
  };

  async function shareFilesUniversal(files, title) {
    if (navigator.canShare?.({ files })) { try { await navigator.share({ files, title }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    files.forEach(file => { const url = URL.createObjectURL(file), a = document.createElement('a'); a.href = url; a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 60000); });
  }

  async function exportTripDirect(trip) {
    const filePrefix = formatTripHeader(trip, true), docTitle = formatTripHeader(trip, false);
    const altDesc = trip.altRange ? ` | Altitud: ${trip.altRange.min}m - ${trip.altRange.max}m${typeof trip.altGain === 'number' ? ` (+${trip.altGain}m)` : ''}` : '';
    const descTxt = escHtml(`Distancia: ${trip.km} km${altDesc}`);
    const kml = `<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>${escHtml(docTitle)}</name><Placemark><name>${escHtml(docTitle)} (${trip.km} km)</name><description>${descTxt}</description><LineString><altitudeMode>clampToGround</altitudeMode><coordinates>${trip.points.map(p => `${p[1]},${p[0]},${typeof p[3] === 'number' ? p[3] : 0}`).join('\n')}</coordinates></LineString></Placemark></Document></kml>`;
    const gpx = `<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="RadarVial" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>${escHtml(docTitle)}</name><desc>${descTxt}</desc><trkseg>${trip.points.map(p => `<trkpt lat="${p[0]}" lon="${p[1]}">${typeof p[3] === 'number' ? `<ele>${p[3]}</ele>` : ''}<time>${new Date(p[2] || trip.id).toISOString()}</time></trkpt>`).join('')}</trkseg></trk></gpx>`;
    await shareFilesUniversal([new File([kml], `${filePrefix}.kml`, { type: 'application/vnd.google-earth.kml+xml' }), new File([gpx], `${filePrefix}.gpx`, { type: 'application/gpx+xml' })], docTitle);
  }

  document.getElementById('btn-export-csv').onclick = async () => {
    const pois = await dbGetAll('pois'); if (!pois.length) return typeof speakText === 'function' && speakText('No hay puntos guardados');
    const escCsv = v => `"${String(v).replace(/["<>{}|]/g, '').trim()}"`;
    const rows = ['Nombre_Completo,Etiqueta,Fecha_Hora,Latitud,Longitud,Altitud_m']; let minTs = Infinity, maxTs = -Infinity;
    pois.forEach(p => {
      const ts = parseValidTs(p.id, p.date) || Date.now(); if (ts < minTs) minTs = ts; if (ts > maxTs) maxTs = ts;
      rows.push([escCsv(formatPoiStampLabel(p, null, false)), escCsv(stripLeadingStamp(p.label) || 'AUTO'), escCsv(formatPoiStampLabel(ts, '', false)), p.lat, p.lon, typeof p.alt === 'number' ? p.alt : ''].join(','));
    });
    await shareFilesUniversal([new File([rows.join('\n')], `${formatRangeStampLabel(minTs, maxTs, 'POIs', true)}.csv`, { type: 'text/csv;charset=utf-8' })], formatRangeStampLabel(minTs, maxTs, 'POIs', false));
  };
const modal = document.getElementById('trips-modal'), listEl = document.getElementById('tp-list'), toolbarEl = document.getElementById('tp-toolbar');
  const tabTrips = document.getElementById('tab-trips'), tabPois = document.getElementById('tab-pois'), tabMaps = document.getElementById('tab-maps');
  function centerAndHold(latlngs) {
    modal.classList.remove('open'); setFreeExploration(true);
    whenMapReady(() => {
      map.invalidateSize();
      if (latlngs.length === 1) map.setView(latlngs[0], 17, { _tpForce: true });
      else { const b = L.latLngBounds(latlngs); map.setView(b.getCenter(), Math.min(16, map.getBoundsZoom(b, false, new L.Point(160, 160))), { _tpForce: true }); }
    });
  }
  const makeBtn = (txt, bg, act) => { const b = document.createElement('button'); b.className = 't-btn'; b.style.background = bg; b.textContent = txt; b.dataset.act = act; return b; };
  function setActiveTab(tab) { [tabTrips, tabPois, tabMaps].forEach(t => t.classList.remove('active')); tab.classList.add('active'); toolbarEl.style.display = tab === tabPois ? 'flex' : 'none'; }

  const itemsCacheMap = new Map(); let currentListMode = 'trips';
  listEl.onclick = async e => {
    const btn = e.target.closest('button[data-act]'); if (!btn) return;
    const card = btn.closest('.trip-card'); if (!card || card.dataset.busy === '1') return;
    const sid = String(card.dataset.id), item = itemsCacheMap.get(sid); if (!item) return;
    const act = btn.dataset.act;
    if (currentListMode === 'trips') {
      if (act === 'focus') {
        const chk = card.querySelector('input[type="checkbox"]');
        if (chk && !chk.checked) { chk.checked = true; toggleTripOnMap(item, true); const allChks = Array.from(listEl.querySelectorAll('input[type="checkbox"]')); syncAllTripsBtnVisual(allChks.length > 0 && allChks.every(c => c.checked)); }
        const pts = (item.points || []).map(p => [Number(p[0]), Number(p[1])]).filter(c => !isNaN(c[0]) && !isNaN(c[1]));
        if (pts.length >= 2) centerAndHold(pts);
      } else if (act === 'share') exportTripDirect(item);
      else if (act === 'del') {
        card.dataset.busy = '1'; toggleTripOnMap(item, false); await dbDel('trips', item.id); itemsCacheMap.delete(sid); card.remove();
        const remChks = Array.from(listEl.querySelectorAll('input[type="checkbox"]'));
        syncAllTripsBtnVisual(remChks.length > 0 && remChks.every(c => c.checked));
        if (!remChks.length) listEl.textContent = 'No hay recorridos grabados.';
      }
    } else if (currentListMode === 'pois') {
      if (act === 'focus') { if (!poisVisible) setPoisVisibility(true, false); centerAndHold([[Number(item.lat), Number(item.lon)]]); if (poiMarkersMap.has(sid)) poiMarkersMap.get(sid).openPopup(); }
      else if (act === 'maps') window.open(`https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lon}`, '_blank');
      else if (act === 'del') {
        card.dataset.busy = '1'; await dbDel('pois', item.id);
        if (poiMarkersMap.has(sid) && poiLayerGroup) { poiLayerGroup.removeLayer(poiMarkersMap.get(sid)); poiMarkersMap.delete(sid); }
        itemsCacheMap.delete(sid); card.remove(); if (!listEl.children.length) listEl.textContent = 'No hay POIs guardados.';
      }
    }
  };

  async function renderTripsTab() {
    currentListMode = 'trips'; setActiveTab(tabTrips); itemsCacheMap.clear();
    const finished = (await dbGetAll('trips')).filter(t => t.completed !== false);
    if (!finished.length) { listEl.textContent = 'No hay recorridos grabados.'; return; }
    listEl.textContent = ''; const frag = document.createDocumentFragment();
    finished.forEach(t => {
      const sid = String(t.id); itemsCacheMap.set(sid, t);
      const card = document.createElement('div'); card.className = 'trip-card'; card.dataset.id = sid;
      const top = document.createElement('div'); top.className = 'trip-top';
      const lbl = document.createElement('label'); lbl.className = 'chk-wrap';
      const chk = document.createElement('input'); chk.type = 'checkbox'; chk.checked = visibleTripIds.has(sid);
      chk.onchange = () => { toggleTripOnMap(t, chk.checked); const allChks = Array.from(listEl.querySelectorAll('input[type="checkbox"]')); syncAllTripsBtnVisual(allChks.length > 0 && allChks.every(c => c.checked)); };
      const spDate = document.createElement('span'); spDate.className = 'trip-date'; spDate.textContent = formatTripHeader(t, false); lbl.append(chk, spDate);
      const gainStr = typeof t.altGain === 'number' && t.altGain > 0 ? ` (+${t.altGain}m)` : '';
      const spKm = document.createElement('span'); spKm.className = 'trip-km'; spKm.textContent = `${t.km} km${t.altRange ? ` • ⛰️ ${t.altRange.min}-${t.altRange.max}m${gainStr}` : ''}`;
      top.append(lbl, spKm);
      const btns = document.createElement('div'); btns.className = 'trip-btns';
      const bDel = makeBtn('🗑', '#dc2626', 'del'); bDel.style.flex = '0 0 40px';
      btns.append(makeBtn('🎯 Enfocar', '#2563eb', 'focus'), makeBtn('📤 Enviar', '#16a34a', 'share'), bDel);
      card.append(top, btns); frag.appendChild(card);
    });
    listEl.appendChild(frag);
  }

  async function renderPoisTab() {
    currentListMode = 'pois'; setActiveTab(tabPois); itemsCacheMap.clear();
    if (chkShowPoiLbls) chkShowPoiLbls.checked = poiLabelsVisible;
    const pois = await dbGetAll('pois');
    if (!pois.length) { listEl.textContent = 'No hay POIs guardados.'; return; }
    listEl.textContent = ''; const frag = document.createDocumentFragment();
    pois.forEach(p => {
      const sid = String(p.id); itemsCacheMap.set(sid, p);
      const card = document.createElement('div'); card.className = 'trip-card'; card.dataset.id = sid;
      const top = document.createElement('div'); top.className = 'trip-top';
      const spLbl = document.createElement('span'); spLbl.className = 'trip-date'; spLbl.textContent = `📍 ${formatPoiStampLabel(p, null, false)}`;
      const spDate = document.createElement('span'); spDate.className = 'trip-km'; spDate.textContent = typeof p.alt === 'number' ? `⛰️ ${p.alt}m` : '';
      top.append(spLbl, spDate);
      const btns = document.createElement('div'); btns.className = 'trip-btns';
      const bDel = makeBtn('🗑', '#dc2626', 'del'); bDel.style.flex = '0 0 40px';
      btns.append(makeBtn('🎯 Ver mapa', '#2563eb', 'focus'), makeBtn('Ir (Maps)', '#0d9488', 'maps'), bDel);
      card.append(top, btns); frag.appendChild(card);
    });
    listEl.appendChild(frag);
  }

  let ambaDownloading = false;
  async function downloadAmbaTiles(statusEl) {
    if (ambaDownloading) return; ambaDownloading = true;
    let baseUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    if (typeof map !== 'undefined' && map) map.eachLayer(l => { if (l._url?.includes('{z}') && l._url?.includes('{x}')) baseUrl = l._url; });
    const lon2x = (lon, z) => Math.floor((lon + 180) / 360 * (2 ** z));
    const lat2y = (lat, z) => Math.floor((1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * (2 ** z));
    const queue = [];
    for (let z = 11; z <= 14; z++) for (let x = lon2x(-58.95, z); x <= lon2x(-57.90, z); x++) for (let y = lat2y(-34.35, z); y <= lat2y(-34.98, z); y++) queue.push({ z, x, y });
    let done = 0, saved = 0; const subs = ['a', 'b', 'c'];
    for (const t of queue) {
      if (!ambaDownloading) break;
      const key = `${t.z}/${t.x}/${t.y}`;
      if (!(await dbGet('tiles', key))) {
        try {
          const r = await fetch(baseUrl.replace('{s}', subs[(t.x + t.y) % 3]).replace('{z}', t.z).replace('{x}', t.x).replace('{y}', t.y), { mode: 'cors' });
          if (r.ok) { const blob = await r.blob(); await dbPut('tiles', { key, blob, zone: 'amba', size: blob.size, ts: Date.now() }); saved++; }
        } catch (e) {}
        await new Promise(r => setTimeout(r, 220));
      }
      if ((++done % 15 === 0 || done === queue.length) && document.body.contains(statusEl)) statusEl.textContent = `Descargando AMBA: ${Math.round((done / queue.length) * 100)}% (${saved} nuevos)`;
    }
    ambaDownloading = false;
    if (document.body.contains(statusEl)) statusEl.textContent = `AMBA listo (${done} cuadrantes verificados).`;
  }

  async function renderMapsTab() {
    currentListMode = 'maps'; setActiveTab(tabMaps); listEl.textContent = '';
    const db = await getDB();
    const allTiles = await new Promise(res => { const r = db.transaction('tiles', 'readonly').objectStore('tiles').getAll(); r.onsuccess = () => res(r.result || []); });
    let ambaBytes = 0, ambaCnt = 0, roamBytes = 0, roamCnt = 0;
    allTiles.forEach(t => { if (t.zone === 'amba') { ambaCnt++; ambaBytes += (t.size || 15000); } else { roamCnt++; roamBytes += (t.size || 15000); } });
    const card = document.createElement('div'); card.className = 'trip-card';
    const top = document.createElement('div'); top.className = 'trip-top';
    const titleSpan = document.createElement('span'); titleSpan.className = 'trip-date'; titleSpan.textContent = '🗺️ Almacenamiento Offline'; top.appendChild(titleSpan);
    const routeDiv = document.createElement('div'); routeDiv.className = 'trip-route';
    const line1 = document.createElement('div'); line1.textContent = `• CABA + GBA (Fijo): ${ambaCnt} cuadrantes (${(ambaBytes / 1048576).toFixed(1)} MB)`;
    const line2 = document.createElement('div'); line2.textContent = `• Viajes (Calafate/Córdoba/Otros): ${roamCnt} cuadrantes (${(roamBytes / 1048576).toFixed(1)} MB)`;
    routeDiv.append(line1, line2);
    const progEl = document.createElement('div'); progEl.id = 'amba-prog'; progEl.style.cssText = 'font-size:12px;color:#38bdf8;margin-bottom:8px;';
    const btns = document.createElement('div'); btns.className = 'trip-btns';
    const bDl = document.createElement('button'); bDl.className = 't-btn'; bDl.style.background = '#0284c7'; bDl.textContent = '📥 Descargar AMBA'; bDl.onclick = () => downloadAmbaTiles(progEl);
    const bClean = document.createElement('button'); bClean.className = 't-btn'; bClean.style.background = '#dc2626'; bClean.textContent = '🧹 Vaciar Viajes';
    bClean.onclick = () => { const wtx = db.transaction('tiles', 'readwrite'); wtx.objectStore('tiles').index('by_zone').openCursor('roaming').onsuccess = e => { const c = e.target.result; if (c) { c.delete(); c.continue(); } }; wtx.oncomplete = () => renderMapsTab(); };
    btns.append(bDl, bClean); card.append(top, routeDiv, progEl, btns); listEl.appendChild(card);
  }

  document.getElementById('tp-btn-trips').onclick = () => { modal.classList.add('open'); renderTripsTab(); };
  tabTrips.onclick = renderTripsTab; tabPois.onclick = renderPoisTab; tabMaps.onclick = renderMapsTab;
  document.getElementById('btn-close-modal').onclick = () => { ambaDownloading = false; modal.classList.remove('open'); };
})();

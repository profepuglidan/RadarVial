/* tracker_pro.js v7.4 - Parte 1: Botones Generales (Congestión, Radares, Trayectos, POIs), Sin Toggle Panel Inferior */
(function () {
  if (window._trackerProLoaded) return;
  window._trackerProLoaded = true;

  const TOMTOM_API_KEY = ""; // Opcional: solo para alerta hablada a 2 km
  const MALVINAS_ICON = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCABAAGADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDtaKKK+4PjAooooAKKKKACiiigAooooAKKKKAO4/4Vhr//AD96Z/38f/4ij/hWGv8A/P3pn/fx/wD4ivXqK+Z/tXEd19x9H/ZlDzPIf+FYa/8A8/emf9/H/wDiKr6h8PtT0+zmvL/VtGtbaGNpZZZrhkVEUZZiSmAAOSaqftcfE/Wvh/4e0qx8N3DWmrarM5FyYUkWKGPaXxuyN5LIOVI2l+hwa+MfFPinxH4pvPtfiLW7/VJBI8iC4mLLGXILbF+6gOBwoA4HHAraGPxEle6+4zlgMOtLP7z7bsPh5qt/YwX1jqmj3NrcRrLDNFO7JIjDIZSEwQRzmpv+FYa//wA/emf9/H/+IrxL9i34geJ7bxfD4BEMuo6FdLLNg7j/AGcQpYyAgHCM2FKnA3OCCCSG978X+I9T1bW7jStLvJ7WygmNt/o7+XJcSKQGJfhkCuCoCkZ2kksrADyM44nllNL2lXW7sklq32OzBZHTxcuWOlt23sZz/DXWkOH1DSVPXBmcf+yVyWsnw1pH21b/AOIHhCKay8wTwDUd0ysmdyeWFLFgQRtAznjGa+W/il4gl8S+Pta1T+07rUbN76cWEk7u222MrtGqh+UUBuFwMZ6CuZr2lja/V/gcLwNDt+J9l+Ak0Xx0ZU8M+LNDvJ4s7rdnlimwNuW8t4wxXLqN2MZOM5rr/wDhWGv/APP3pn/fx/8A4ivgq0uLizuobu0nlt7iF1kilicq8bqchlI5BBAIIr7o/ZJ8c+NPHnhLUtQ8VXdjeQ2lyLW3nSLy7iR8b3MgXCYAeMLtAPBz6mKmPxEVdNfcVDAUHo0y7/wrDX/+fvTP+/j/APxFH/CsNf8A+fvTP+/j/wDxFevUVj/auI7r7jT+zKHmFFeHf8J54r/6Cv8A5Lxf/E0f8J54r/6Cv/kvF/8AE1f9kV+6/H/Ij+1aPZ/h/mea/t72Gvf8JB4d1OU+ZoItpIIAsZ/c3Bbc+5tuPnUJtBY/6t8AYOfmKvtPxXq954w0K48O+J7uW60m72i4SJEjcYYMGUgD5lIDDPBIGQRkHxvRfgjpcPlSa94knumG7zrbTrfYjdduyeTkdicw9iB2atPqVanaNr+gljaM7yvb1Oo/YG0i2uPFfiXXHeUXNlZw20agjYVmdmYkYzkGFccjqevGPZfFWnT+GfEc+oTQyNpst2byO4OSil33ukjgYQ+YxC5wCGUAs27HFeAJT4B0E6H4SeaztHna4ledlnlmkYAZZioXgKAAqqMDnJyT0H/CeeK/+gr/AOS8X/xNePnXCs82pKMpcri0097NeVrP0OvBZ9SwcnZNp6PzPjzx/wCEbzwlq/2aS4ivrCYsbO/h/wBXOoxkcE7XXK7kJJGQclWVm5uvszxtfTeNtDfRPFRXULB23hfKjjkifBAkjcLlXGTg8g9CGUkHzHTvgx4Pt4Cmo6pruoylsiWAxWahcD5dhWXJzk7tw64xxk+vDA4mEIxnaUrataL8djkeOw8m3G6Xn/wDwGv0O/Zj8O23h34KeHY4TE8l/bDUJ5UhEbO03zgNgncVUqm49Qg6dB4npfgbwPpjwyWnhWxknhXas15JJcl+MFnjdjEzEZz+7ABOQFwMeiJ468VIgRdUwFGAPs8X/wATVTy2tNW0RKzGjF9We5UV4d/wnniv/oK/+S8X/wATR/wnniv/AKCv/kvF/wDE1l/ZFfuvx/yL/tWj2f4f5nNUUUV9GfPhRRRQAUUUUAFFFFABRRRQAUUUUAf/2Q==";

  const style = document.createElement('style');
  style.textContent = [
    '#street-name, #street-bar, .street-header { display:none !important; visibility:hidden !important; height:0 !important; overflow:hidden !important; }',
    '#toggle-bottom-btn, #btn-toggle-bottom, #hide-bottom-btn, [id*="toggle-card"], [id*="toggle-bottom"], [id*="panel-toggle"] { display:none !important; visibility:hidden !important; pointer-events:none !important; }',
    '#bottom-card { display:flex !important; visibility:visible !important; opacity:1 !important; transform:none !important; flex-direction:column !important; padding:10px 10px 12px 10px !important; gap:9px !important; }',
    '#tp-alt-badge { position:fixed !important; top:12px !important; left:8px !important; right:auto !important; z-index:1100 !important; height:36px !important; display:flex !important; align-items:center !important; justify-content:center !important; font-size:12px !important; font-weight:900 !important; color:#38bdf8 !important; background:rgba(15,23,42,0.94) !important; border:2px solid rgba(56,189,248,0.6) !important; border-radius:18px !important; padding:0 9px !important; white-space:nowrap !important; font-variant-numeric:tabular-nums !important; box-shadow:0 4px 12px rgba(0,0,0,0.7) !important; box-sizing:border-box !important; }',
    '#limit-sign { width:152px !important; height:152px !important; border-width:14px !important; top:58px !important; left:12px !important; }',
    '#limit-number { font-size:70px !important; letter-spacing:-3px !important; }',
    '#radar-alert { left:174px !important; top:58px !important; }',
    '#tp-top-circles { position:fixed !important; top:12px !important; right:8px !important; left:auto !important; z-index:1090 !important; display:flex !important; flex-direction:row !important; align-items:center !important; justify-content:flex-end !important; gap:4px !important; }',
    '.tp-circle-btn { width:35px !important; height:35px !important; min-width:35px !important; min-height:35px !important; border-radius:50% !important; border:2px solid rgba(255,255,255,0.28) !important; font-size:15px !important; display:flex !important; align-items:center !important; justify-content:center !important; cursor:pointer !important; box-shadow:0 4px 12px rgba(0,0,0,0.65) !important; padding:0 !important; margin:0 !important; flex-shrink:0 !important; box-sizing:border-box !important; }',
    '.tp-circle-btn:active { transform:scale(0.92); }',
    '.tp-toggle-on { background:#0284c7 !important; border-color:#bae6fd !important; color:#fff !important; }',
    '.tp-toggle-off { background:#1e293b !important; border-color:rgba(255,255,255,0.15) !important; color:#64748b !important; opacity:0.8; }',
    '#tp-metrics-row { display:flex !important; width:100% !important; align-items:center !important; justify-content:space-between !important; gap:6px !important; }',
    '#col-speed, #col-odo { display:flex !important; flex-direction:column !important; align-items:center !important; justify-content:center !important; flex:1 1 0 !important; min-width:0 !important; visibility:visible !important; opacity:1 !important; border:none !important; box-shadow:none !important; }',
    '#col-speed::before, #col-speed::after, #col-odo::before, #col-odo::after { display:none !important; content:none !important; }',
    '#tp-center-badge { display:flex !important; align-items:center; justify-content:center; flex:0 0 auto; padding:0 2px; border:none !important; background:transparent !important; }',
    '#tp-malvinas-img { width:76px; height:50px; object-fit:cover; border-radius:8px; border:none !important; box-shadow:0 3px 10px rgba(0,0,0,0.75); display:block; }',
    '#speed-val { font-size:clamp(38px, 11vw, 52px) !important; font-variant-numeric:tabular-nums; }',
    '#odo-val { font-size:clamp(34px, 10vw, 46px) !important; font-variant-numeric:tabular-nums; }',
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
    '.tp-tab { flex:1; padding:10px; text-align:center; font-size:12px; font-weight:800; color:#94a3b8; border:none; background:none; cursor:pointer; }',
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
    '#poi-input, #trip-lbl-input { width:100%; padding:12px; border-radius:10px; border:1px solid #38bdf8; background:#1e293b; color:#fff; font-size:16px; font-weight:700; margin:12px 0; user-select:text; }',
    '.poi-pin { width:22px; height:22px; background:#0d9488; border:3px solid #fff; border-radius:50% 50% 50% 0; transform:rotate(-45deg); box-shadow:0 2px 6px rgba(0,0,0,.6); }',
    '#jam-banner { position:fixed; top:58px; left:50%; transform:translateX(-50%); z-index:990; background:#b91c1c; border:2px solid #facc15; color:#fff; padding:8px 14px; border-radius:14px; font-size:13px; font-weight:800; display:none; box-shadow:0 6px 20px rgba(0,0,0,.6); }',
    '#tp-btn-recenter { position:fixed; bottom:162px; right:14px; z-index:1050; background:#0284c7; border:2px solid #bae6fd; color:#fff; padding:10px 14px; border-radius:999px; font-size:13px; font-weight:800; display:none; align-items:center; gap:6px; box-shadow:0 6px 18px rgba(0,0,0,.65); cursor:pointer; }'
  ].join('\n');
  document.head.appendChild(style);

  let congestionEnabled = localStorage.getItem('rv_congestion_on') !== 'false';
  let radarsEnabled = localStorage.getItem('rv_radars_on') !== 'false';
  let allTripsEnabled = localStorage.getItem('rv_all_trips_on') !== 'false';
  let poisVisible = localStorage.getItem('rv_pois_visible') !== 'false';
  window._tpCurrentStreet = '';
  window._tpCurrentAlt = null;

  const stElOrig = document.getElementById('street-name');
  if (stElOrig) {
    if (stElOrig.parentElement && stElOrig.parentElement !== document.body && stElOrig.parentElement.children.length === 1) {
      stElOrig.parentElement.style.display = 'none';
    }
    stElOrig.style.display = 'none';
  }

  const bottomCard = document.getElementById('bottom-card');
  const colSpeed = document.getElementById('col-speed');
  const colOdo = document.getElementById('col-odo');
  if (bottomCard && colSpeed && colOdo) {
    const metricsRow = document.createElement('div');
    metricsRow.id = 'tp-metrics-row';
    const centerBadge = document.createElement('div');
    centerBadge.id = 'tp-center-badge';
    centerBadge.innerHTML = '<img id="tp-malvinas-img" src="' + MALVINAS_ICON + '" alt="Malvinas">';
    colSpeed.style.display = 'flex';
    colSpeed.style.borderRight = 'none';
    colOdo.style.display = 'flex';
    colOdo.style.borderLeft = 'none';
    metricsRow.appendChild(colSpeed);
    metricsRow.appendChild(centerBadge);
    metricsRow.appendChild(colOdo);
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
    '<div id="tp-alt-badge">⛰️ -- m</div>' +
    '<div id="tp-top-circles">' +
      '<button id="tp-btn-cong" class="tp-circle-btn" title="Congestión">🚦</button>' +
      '<button id="tp-btn-rad" class="tp-circle-btn" title="Radares">📡</button>' +
      '<button id="tp-btn-all-trips" class="tp-circle-btn" title="Trayectos en mapa">🛣️</button>' +
      '<button id="tp-btn-all-pois" class="tp-circle-btn" title="POIs en mapa">📍</button>' +
    '</div>' +
    '<button id="tp-btn-recenter">🎯 Mi ubicación</button>' +
    '<div id="jam-banner">⚠️ Embotellamiento a 2 km</div>' +
    '<div id="trips-modal" class="tp-modal"><div class="modal-box">' +
      '<div class="modal-header"><div style="display:flex;align-items:center;gap:8px;"><img src="' + MALVINAS_ICON + '" style="width:34px;height:22px;border-radius:4px;"><h3>Guardados y Mapas</h3></div><button id="btn-close-modal" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;">✕</button></div>' +
      '<div class="tp-tabs"><button id="tab-trips" class="tp-tab active">Recorridos</button><button id="tab-pois" class="tp-tab">POIs</button><button id="tab-maps" class="tp-tab">Mapas</button></div>' +
      '<div id="tp-toolbar"><label class="chk-wrap"><input type="checkbox" id="chk-show-pois"> Mostrar POIs</label><button id="btn-export-csv" class="t-btn" style="background:#16a34a;flex:0 0 auto;padding:7px 12px;">📤 CSV</button></div>' +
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

  // Eliminar botón de colapsar panel inferior y agrupar los demás botones redondos arriba a la derecha
  setTimeout(() => {
    const topCircles = document.getElementById('tp-top-circles');
    const existingRoundBtns = Array.from(document.querySelectorAll('button')).filter(b => {
      if (b.closest('#tp-top-circles') || b.closest('#bottom-card') || b.closest('.tp-modal')) return false;
      const r = b.getBoundingClientRect();
      return r.top >= 0 && r.top <= 56 && r.width >= 26 && r.width <= 60 && Math.abs(r.width - r.height) <= 10;
    });

    existingRoundBtns.sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
    existingRoundBtns.forEach(btn => {
      const txt = (btn.textContent || '') + ' ' + (btn.title || '') + ' ' + (btn.id || '') + ' ' + (btn.className || '');
      const isBottomToggle = /panel|bottom|card|ocultar|mostrar|▼|▲|⬇|⬆|eye|👁/i.test(txt) ||
        btn.getAttribute('onclick')?.includes('bottom') || btn.getAttribute('onclick')?.includes('card');
      const parent = btn.parentElement;
      if (isBottomToggle) {
        btn.style.display = 'none';
        btn.remove();
      } else if (topCircles) {
        btn.classList.add('tp-circle-btn');
        btn.style.position = 'static';
        topCircles.appendChild(btn);
      }
      if (parent && parent !== document.body && parent.children.length === 0) {
        parent.style.display = 'none';
      }
    });
  }, 180);
  /* Parte 2: Reinicio Odómetro, IndexedDB v3 y Caché Offline AMBA vs Viajes (Excluyendo Tráfico Vivo) */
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

  const AMBA_BOUNDS = { minLat: -35.05, maxLat: -34.25, minLon: -59.05, maxLon: -57.85 };
  function isCoordInAmba(lat, lon) {
    return lat >= AMBA_BOUNDS.minLat && lat <= AMBA_BOUNDS.maxLat &&
           lon >= AMBA_BOUNDS.minLon && lon <= AMBA_BOUNDS.maxLon;
  }
  function tileToLatLon(x, y, z) {
    const n = Math.pow(2, z);
    const lon = x / n * 360 - 180;
    const latRad = Math.atan(Math.sinh(Math.PI * (1 - 2 * y / n)));
    return { lat: latRad * 180 / Math.PI, lon };
  }

  let dbPromise = null;
  function getDB() {
    if (!dbPromise) {
      dbPromise = new Promise((res, rej) => {
        const req = indexedDB.open('RadarVialDB', 3);
        req.onupgradeneeded = e => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains('trips')) db.createObjectStore('trips', { keyPath: 'id' });
          if (!db.objectStoreNames.contains('pois')) db.createObjectStore('pois', { keyPath: 'id' });
          if (!db.objectStoreNames.contains('tiles')) {
            const ts = db.createObjectStore('tiles', { keyPath: 'key' });
            ts.createIndex('by_zone', 'zone', { unique: false });
          }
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
      tx.onerror = e => rej(e.target.error);
    });
  }
  async function dbGet(store, key) {
    const db = await getDB();
    return new Promise(res => {
      const tx = db.transaction(store, 'readonly');
      const req = tx.objectStore(store).get(key);
      req.onsuccess = () => res(req.result || null);
      req.onerror = () => res(null);
    });
  }
  async function dbGetAll(store) {
    const db = await getDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(store, 'readonly');
      const req = tx.objectStore(store).getAll();
      req.onsuccess = () => res(req.result.sort((a, b) => (b.id || 0) - (a.id || 0)));
      req.onerror = e => rej(e.target.error);
    });
  }
  async function dbDel(store, id) {
    const db = await getDB();
    return new Promise(res => {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).delete(id);
      tx.oncomplete = () => res();
    });
  }

  async function getTileStats() {
    const db = await getDB();
    return new Promise(res => {
      const tx = db.transaction('tiles', 'readonly');
      const req = tx.objectStore('tiles').getAll();
      req.onsuccess = () => {
        let ambaCount = 0, ambaBytes = 0, roamCount = 0, roamBytes = 0;
        (req.result || []).forEach(t => {
          const sz = t.size || (t.blob ? t.blob.size : 0);
          if (t.zone === 'amba') { ambaCount++; ambaBytes += sz; }
          else { roamCount++; roamBytes += sz; }
        });
        res({ ambaCount, ambaBytes, roamCount, roamBytes });
      };
      req.onerror = () => res({ ambaCount: 0, ambaBytes: 0, roamCount: 0, roamBytes: 0 });
    });
  }

  async function clearRoamingTiles() {
    const db = await getDB();
    return new Promise(res => {
      const tx = db.transaction('tiles', 'readwrite');
      const idx = tx.objectStore('tiles').index('by_zone');
      const req = idx.openCursor(IDBKeyRange.only('roaming'));
      let deleted = 0;
      req.onsuccess = e => {
        const cursor = e.target.result;
        if (cursor) { cursor.delete(); deleted++; cursor.continue(); }
      };
      tx.oncomplete = () => res(deleted);
      tx.onerror = () => res(deleted);
    });
  }

  let lastPruneCheck = 0;
  async function pruneRoamingIfNeeded() {
    const now = Date.now();
    if (now - lastPruneCheck < 45000) return;
    lastPruneCheck = now;
    const stats = await getTileStats();
    if (stats.roamBytes <= 60 * 1024 * 1024) return;
    const db = await getDB();
    const tx = db.transaction('tiles', 'readwrite');
    const idx = tx.objectStore('tiles').index('by_zone');
    const req = idx.getAll(IDBKeyRange.only('roaming'));
    req.onsuccess = () => {
      const items = (req.result || []).sort((a, b) => (a.ts || 0) - (b.ts || 0));
      let freed = 0;
      const targetFree = stats.roamBytes - (45 * 1024 * 1024);
      const store = tx.objectStore('tiles');
      for (const it of items) {
        if (freed >= targetFree) break;
        store.delete(it.key);
        freed += (it.size || 12000);
      }
    };
  }

  window._tpBaseTileTemplate = null;
  function installOfflineTileInterceptor() {
    if (typeof L === 'undefined' || !L.TileLayer || L.TileLayer.prototype._tpOfflinePatched) return;
    L.TileLayer.prototype._tpOfflinePatched = true;
    const origCreateTile = L.TileLayer.prototype.createTile;
    L.TileLayer.prototype.createTile = function (coords, done) {
      const url = this.getTileUrl(coords);
      const lowUrl = url.toLowerCase();
      if (lowUrl.includes('traffic') || lowUrl.includes('flow') || lowUrl.includes('congestion')) {
        return origCreateTile.call(this, coords, done);
      }
      if (!window._tpBaseTileTemplate && this._url) window._tpBaseTileTemplate = this._url;
      const tile = document.createElement('img');
      tile.alt = '';
      tile.setAttribute('role', 'presentation');
      if (this.options.crossOrigin || this.options.crossOrigin === '') tile.crossOrigin = this.options.crossOrigin;
      const key = `${coords.z}_${coords.x}_${coords.y}`;
      const center = tileToLatLon(coords.x + 0.5, coords.y + 0.5, coords.z);
      const zone = isCoordInAmba(center.lat, center.lon) ? 'amba' : 'roaming';

      dbGet('tiles', key).then(cached => {
        if (cached && cached.blob) {
          const objUrl = URL.createObjectURL(cached.blob);
          tile.onload = () => { URL.revokeObjectURL(objUrl); done(null, tile); };
          tile.onerror = () => { URL.revokeObjectURL(objUrl); tile.src = url; };
          tile.src = objUrl;
        } else {
          fetch(url, { mode: 'cors' }).then(r => {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r.blob();
          }).then(blob => {
            dbPut('tiles', { key, zone, blob, size: blob.size, ts: Date.now() }).catch(() => {});
            if (zone === 'roaming') pruneRoamingIfNeeded();
            const objUrl = URL.createObjectURL(blob);
            tile.onload = () => { URL.revokeObjectURL(objUrl); done(null, tile); };
            tile.onerror = () => { URL.revokeObjectURL(objUrl); done(null, tile); };
            tile.src = objUrl;
          }).catch(() => {
            tile.onload = () => done(null, tile);
            tile.onerror = e => done(e, tile);
            tile.src = url;
          });
        }
      });
      return tile;
    };
  }
  installOfflineTileInterceptor();

  function escHtml(s) {
    return String(s).replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&#39;', '"': '&quot;' }[c]));
  }
  /* Parte 3: Controles Generales (Congestión, Radares, Trayectos, POIs), Foco Libre y Motor Híbrido */
  let userCustomZoom = null;
  let trafficLayer = null;
  let hiddenRadarLayers = [];
  const btnRecenter = document.getElementById('tp-btn-recenter');
  const btnCong = document.getElementById('tp-btn-cong');
  const btnRad = document.getElementById('tp-btn-rad');
  const btnAllTrips = document.getElementById('tp-btn-all-trips');
  const btnAllPois = document.getElementById('tp-btn-all-pois');

  function isRadarLeafletLayer(layer) {
    if (!layer || layer._tpTripLayer || typeof L === 'undefined') return false;
    if (layer instanceof L.Polyline || layer instanceof L.LayerGroup) return false;
    const html = String(layer.options?.icon?.options?.html || '').toLowerCase();
    const cls = String(layer.options?.icon?.options?.className || '').toLowerCase();
    const pop = String(layer._popup?.getContent?.() || '').toLowerCase();
    if (cls.includes('poi-pin') || pop.startsWith('📍')) return false;
    const col = String(layer.options?.color || layer.options?.fillColor || '').toLowerCase();
    return html.includes('radar') || html.includes('cam') || html.includes('📷') || html.includes('📡') ||
      cls.includes('radar') || pop.includes('radar') || pop.includes('cámara') || pop.includes('fotocontrol') ||
      (layer instanceof L.Circle && (col === '#ef4444' || col === 'red' || col === '#dc2626'));
  }

  function isTrafficLeafletLayer(layer) {
    if (!layer || layer === trafficLayer || layer._tpTripLayer) return false;
    const u = String(layer._url || '').toLowerCase();
    return u.includes('traffic') || u.includes('flow') || u.includes('congestion');
  }

  function syncTrafficState() {
    if (btnCong) {
      btnCong.classList.toggle('tp-toggle-on', congestionEnabled);
      btnCong.classList.toggle('tp-toggle-off', !congestionEnabled);
    }
    if (!congestionEnabled) {
      const jb = document.getElementById('jam-banner');
      if (jb) jb.style.display = 'none';
      if (typeof map !== 'undefined' && map) {
        if (trafficLayer && map.hasLayer(trafficLayer)) map.removeLayer(trafficLayer);
        map.eachLayer(l => {
          if (isTrafficLeafletLayer(l)) map.removeLayer(l);
        });
      }
      document.querySelectorAll('.leaflet-traffic-pane').forEach(el => { el.style.display = 'none'; });
    } else {
      document.querySelectorAll('.leaflet-traffic-pane').forEach(el => { el.style.display = ''; });
      if (typeof map !== 'undefined' && map && typeof L !== 'undefined') {
        if (!map.getPane('trafficPane')) {
          map.createPane('trafficPane');
          map.getPane('trafficPane').style.zIndex = 450;
          map.getPane('trafficPane').style.pointerEvents = 'none';
        }
        if (!trafficLayer) {
          if (TOMTOM_API_KEY) {
            const ttTileBase = 'https://api.tomtom.com/traffic/map/4/tile/flow/relative0/{z}/{x}/{y}.png?key=';
            trafficLayer = L.tileLayer(ttTileBase + TOMTOM_API_KEY, { pane: 'trafficPane', opacity: 0.85, maxZoom: 19 });
          } else {
            const gTrafficBase = 'https://{s}.google.com/vt?lyrs=h@159000000,traffic|seconds_into_week:-1&style=3&x={x}&y={y}&z={z}';
            trafficLayer = L.tileLayer(gTrafficBase, { subdomains: ['mt0', 'mt1', 'mt2', 'mt3'], pane: 'trafficPane', opacity: 0.88, maxZoom: 20 });
          }
        }
        if (!map.hasLayer(trafficLayer)) trafficLayer.addTo(map);
      }
    }
  }

  function syncRadarState() {
    if (btnRad) {
      btnRad.classList.toggle('tp-toggle-on', radarsEnabled);
      btnRad.classList.toggle('tp-toggle-off', !radarsEnabled);
    }
    const ra = document.getElementById('radar-alert');
    if (ra) {
      ra.style.visibility = radarsEnabled ? 'visible' : 'hidden';
      if (!radarsEnabled) ra.style.display = 'none';
    }
    if (typeof map !== 'undefined' && map && typeof L !== 'undefined') {
      if (!radarsEnabled) {
        map.eachLayer(l => {
          if (isRadarLeafletLayer(l) && !hiddenRadarLayers.includes(l)) {
            hiddenRadarLayers.push(l);
            map.removeLayer(l);
          }
        });
      } else if (hiddenRadarLayers.length > 0) {
        hiddenRadarLayers.forEach(l => {
          if (!map.hasLayer(l)) l.addTo(map);
        });
        hiddenRadarLayers = [];
      }
    }
    document.querySelectorAll('[class*="radar"], [id*="radar"]').forEach(el => {
      if (el.id === 'tp-btn-rad' || el.closest('#tp-top-circles')) return;
      el.style.visibility = radarsEnabled ? 'visible' : 'hidden';
      if (!radarsEnabled && el.id === 'radar-alert') el.style.display = 'none';
    });
  }

  function syncTopMasterButtons() {
    if (btnAllTrips) {
      btnAllTrips.classList.toggle('tp-toggle-on', allTripsEnabled);
      btnAllTrips.classList.toggle('tp-toggle-off', !allTripsEnabled);
    }
    if (btnAllPois) {
      btnAllPois.classList.toggle('tp-toggle-on', poisVisible);
      btnAllPois.classList.toggle('tp-toggle-off', !poisVisible);
    }
  }

  function installRuntimeInterceptors() {
    if (typeof window.speakText === 'function' && !window._tpSpeakPatched) {
      window._tpSpeakPatched = true;
      const origSpeak = window.speakText;
      window.speakText = function (txt) {
        const s = String(txt || '');
        if (!radarsEnabled && /radar|cámara|camara|fotocontrol|velocidad máxima|precaución/i.test(s)) return;
        if (!congestionEnabled && /embotellamiento|congestión|congestion|tránsito|trafico/i.test(s)) return;
        return origSpeak.apply(this, arguments);
      };
    }
    if (typeof map !== 'undefined' && map && !map._tpAddLayerPatched) {
      map._tpAddLayerPatched = true;
      const origAddLayer = map.addLayer.bind(map);
      map.addLayer = function (layer) {
        if (!radarsEnabled && isRadarLeafletLayer(layer)) {
          if (!hiddenRadarLayers.includes(layer)) hiddenRadarLayers.push(layer);
          return map;
        }
        if (!congestionEnabled && (layer === trafficLayer || isTrafficLeafletLayer(layer))) {
          return map;
        }
        return origAddLayer(layer);
      };
    }
  }
  installRuntimeInterceptors();
  setTimeout(installRuntimeInterceptors, 800);
  setInterval(() => {
    installRuntimeInterceptors();
    if (!radarsEnabled) syncRadarState();
    if (!congestionEnabled) syncTrafficState();
  }, 3000);

  if (btnCong) {
    btnCong.onclick = () => {
      congestionEnabled = !congestionEnabled;
      localStorage.setItem('rv_congestion_on', String(congestionEnabled));
      syncTrafficState();
    };
  }
  if (btnRad) {
    btnRad.onclick = () => {
      radarsEnabled = !radarsEnabled;
      localStorage.setItem('rv_radars_on', String(radarsEnabled));
      syncRadarState();
    };
  }
  if (btnAllTrips) {
    btnAllTrips.onclick = () => {
      allTripsEnabled = !allTripsEnabled;
      localStorage.setItem('rv_all_trips_on', String(allTripsEnabled));
      syncTopMasterButtons();
      if (typeof window._tpRefreshAllTrips === 'function') window._tpRefreshAllTrips();
    };
  }
  if (btnAllPois) {
    btnAllPois.onclick = () => {
      poisVisible = !poisVisible;
      localStorage.setItem('rv_pois_visible', String(poisVisible));
      syncTopMasterButtons();
      if (typeof window._tpRefreshAllPois === 'function') window._tpRefreshAllPois();
    };
  }
  syncTrafficState();
  syncRadarState();
  syncTopMasterButtons();

  function setFreeExploration(locked) {
    window._tpFocusLock = locked;
    if (btnRecenter) btnRecenter.style.display = locked ? 'flex' : 'none';
  }

  let origMapSetView = null;
  if (typeof map !== 'undefined' && map) {
    origMapSetView = map.setView.bind(map);
    map.setView = function (center, zoom, opts) {
      if (window._tpFocusLock && !opts?._tpForce) return map;
      const targetZoom = (userCustomZoom !== null && !opts?._tpResetZoom) ? userCustomZoom : zoom;
      return origMapSetView(center, targetZoom, opts);
    };
    map.on('dragstart', () => setFreeExploration(true));
    map.on('zoomend', () => {
      if (!window._tpFocusLock) userCustomZoom = map.getZoom();
    });

    const recenterNow = () => {
      userCustomZoom = null;
      setFreeExploration(false);
      if (typeof lastLat === 'number' && typeof lastLon === 'number' && typeof L !== 'undefined') {
        origMapSetView(new L.LatLng(lastLat, lastLon), 16, { _tpResetZoom: true, _tpForce: true });
      }
    };
    if (btnRecenter) btnRecenter.onclick = recenterNow;
    const colSpd = document.getElementById('col-speed');
    if (colSpd) colSpd.onclick = recenterNow;
  }

  const wayCache = new Map();
  let spatialCache = { lat: null, lon: null, ways: [], fetching: false };
  let lastWayId = null, lastWayLayer = null, lastWayIsLink = false, lastWayIsMainHighway = false;
  let candidateWayId = null, candidateCount = 0;

  function fastDistM(lat1, lon1, lat2, lon2) {
    const cosLat = Math.cos(((lat1 + lat2) * 0.5) * 0.0174532925);
    const x = (lon2 - lon1) * 111320 * cosLat;
    const y = (lat2 - lat1) * 111320;
    return Math.hypot(x, y);
  }

  function segDistAndBearing(lat, lon, a, b, scaleX) {
    const ax = a.lon * scaleX, ay = a.lat * 111320;
    const bx = b.lon * scaleX, by = b.lat * 111320;
    const px = lon * scaleX, py = lat * 111320;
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

  function isWayColectora(tags) {
    const name = (tags.name || '').toLowerCase();
    const hw = tags.highway || '';
    return name.includes('colectora') || name.includes('lateral') ||
      tags.side_road === 'yes' || hw === 'service';
  }

  function computeUniversalLimit(tags, lat, lon) {
    const hw = tags.highway || '';
    if (isWayColectora(tags)) return { limit: 40, est: false };
    if (tags.maxspeed) {
      const m = parseInt(tags.maxspeed, 10);
      if (!isNaN(m) && m >= 20 && m <= 130) return { limit: m, est: false };
    }
    if ((tags['zone:maxspeed'] || '').includes('30') || hw === 'living_street') return { limit: 30, est: false };
    const inAmba = isCoordInAmba(lat, lon);
    if (hw === 'motorway' || hw === 'motorway_link') return { limit: inAmba ? 100 : 120, est: true };
    if (hw === 'trunk' || hw === 'trunk_link') return { limit: inAmba ? 80 : 110, est: true };
    if (hw === 'primary' || hw === 'secondary' || hw === 'tertiary') return { limit: 60, est: true };
    return { limit: 40, est: true };
  }
  /* Parte 4: Map-Matching Autopista/Colectora, TomTom Speeds y Caché Overpass */
  let lastTomTomSpeedPos = null, lastTomTomOfficialLimit = null;

  async function queryTomTomSpeedLimit(lat, lon) {
    if (!TOMTOM_API_KEY) return null;
    if (lastTomTomSpeedPos && fastDistM(lat, lon, lastTomTomSpeedPos.lat, lastTomTomSpeedPos.lon) < 160) {
      return lastTomTomOfficialLimit;
    }
    lastTomTomSpeedPos = { lat, lon };
    try {
      const url = `https://api.tomtom.com/traffic/services/4/flowSegmentData/absolute/10/json?point=${lat.toFixed(5)},${lon.toFixed(5)}&key=${TOMTOM_API_KEY}`;
      const r = await fetch(url);
      if (!r.ok) return null;
      const d = await r.json();
      const ff = d.flowSegmentData?.freeFlowSpeed;
      if (ff && ff >= 20 && ff <= 130) {
        const rounded = Math.round(ff / 10) * 10;
        lastTomTomOfficialLimit = rounded;
        return rounded;
      }
    } catch (e) {}
    return null;
  }

  function matchWayFromList(ways, lat, lon) {
    if (!ways.length) return;
    const spd = typeof currentSpeed !== 'undefined' ? currentSpeed : 0;
    const hdg = typeof lastValidHeading !== 'undefined' ? lastValidHeading : null;
    const scaleX = 111320 * Math.cos(lat * 0.0174532925);
    let best = null, bestScore = Infinity;

    for (const w of ways) {
      const tags = w.tags || {};
      const hw = tags.highway || '';
      const isLink = hw.endsWith('_link');
      const isMainHw = (hw === 'motorway' || hw === 'trunk');
      const isCol = isWayColectora(tags);

      if (lastWayIsMainHighway && spd > 62 && isCol && !isLink) continue;
      if (!lastWayIsMainHighway && lastWayId !== null && spd < 56 && isMainHw && !lastWayIsLink) continue;

      let minD = Infinity, bestBrg = 0;
      for (let i = 0; i < w.geometry.length - 1; i++) {
        const sb = segDistAndBearing(lat, lon, w.geometry[i], w.geometry[i + 1], scaleX);
        if (sb.dist < minD) { minD = sb.dist; bestBrg = sb.brg; }
      }
      if (minD > 35) continue;

      if (spd >= 12 && hdg !== null) {
        const minAng = Math.min(angleDiff(hdg, bestBrg), angleDiff(hdg, (bestBrg + 180) % 360));
        if (minAng > 32) continue;
      }

      const wLayer = tags.layer || (tags.bridge === 'yes' ? '1' : '0');
      let score = minD;
      if (w.id === lastWayId) score -= 14;
      if (lastWayLayer !== null && wLayer !== lastWayLayer && !isLink && !lastWayIsLink) score += 45;
      if (lastWayIsMainHighway && !isMainHw && !isLink) score += 18;

      if (score < bestScore) {
        bestScore = score;
        best = { way: w, dist: minD, layer: wLayer, isLink, isMainHw };
      }
    }

    if (!best) return;
    const wId = best.way.id;
    const switchBlocked = (lastWayIsMainHighway !== best.isMainHw) && !best.isLink && !lastWayIsLink;
    const reqConfirm = switchBlocked ? 4 : (best.dist > 13 ? 2 : 1);

    if (wId !== lastWayId && reqConfirm > 1) {
      if (candidateWayId === wId) candidateCount++;
      else { candidateWayId = wId; candidateCount = 1; }
      if (candidateCount < reqConfirm) return;
    }

    lastWayId = wId;
    lastWayLayer = best.layer;
    lastWayIsLink = best.isLink;
    lastWayIsMainHighway = best.isMainHw;
    candidateWayId = null;
    candidateCount = 0;

    let info = wayCache.get(wId);
    if (!info) {
      const lim = computeUniversalLimit(best.way.tags || {}, lat, lon);
      info = { name: best.way.tags?.name || 'Calle sin nombre', limit: lim.limit, est: lim.est };
      wayCache.set(wId, info);
    }
    window._tpCurrentStreet = info.name;

    if (TOMTOM_API_KEY && !isWayColectora(best.way.tags || {})) {
      queryTomTomSpeedLimit(lat, lon).then(ttLim => {
        if (ttLim && typeof applySpeedLimit === 'function') applySpeedLimit(ttLim, false);
        else if (typeof applySpeedLimit === 'function') applySpeedLimit(info.limit, info.est);
      });
    } else if (typeof applySpeedLimit === 'function') {
      applySpeedLimit(info.limit, info.est);
    }
  }

  async function fetchWaysAround(qLat, qLon) {
    if (spatialCache.fetching) return;
    spatialCache.fetching = true;
    const q = `[out:json][timeout:5];way(around:420,${qLat.toFixed(5)},${qLon.toFixed(5)})["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service|motorway_link|trunk_link)$"];out geom;`;
    const endpoints = [
      'https://overpass-api.de/api/interpreter',
      'https://kumi.systems/api/interpreter'
    ];
    for (const url of endpoints) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 4500);
      try {
        const res = await fetch(url, { method: 'POST', body: 'data=' + encodeURIComponent(q), signal: ctrl.signal });
        clearTimeout(timer);
        if (!res.ok) continue;
        const data = await res.json();
        const ways = (data.elements || []).filter(w => w.geometry && w.geometry.length >= 2);
        spatialCache = { lat: qLat, lon: qLon, ways, fetching: false };
        return;
      } catch (e) { clearTimeout(timer); }
    }
    spatialCache.fetching = false;
  }

  window.queryRoadData = async function (lat, lon) {
    const distCache = spatialCache.lat !== null ? fastDistM(lat, lon, spatialCache.lat, spatialCache.lon) : Infinity;
    if (spatialCache.ways.length > 0 && distCache < 260) {
      matchWayFromList(spatialCache.ways, lat, lon);
      if (distCache > 170 && !spatialCache.fetching) {
        const hdg = typeof lastValidHeading !== 'undefined' ? lastValidHeading : null;
        if (hdg !== null) {
          const rad = hdg * Math.PI / 180;
          const pLat = lat + (180 * Math.cos(rad)) / 111320;
          const pLon = lon + (180 * Math.sin(rad)) / (111320 * Math.cos(lat * 0.0174532925));
          fetchWaysAround(pLat, pLon);
        } else {
          fetchWaysAround(lat, lon);
        }
      }
      return;
    }
    await fetchWaysAround(lat, lon);
    if (spatialCache.ways.length > 0) matchWayFromList(spatialCache.ways, lat, lon);
  };
  /* Parte 5: Alerta Tráfico 2km, Anti-Suspensión J4+, Altitud Filtrada y Douglas-Peucker Iterativo */
  let lastJamCheck = 0, lastJamAlert = 0;
  async function checkTrafficAhead(lat, lon, hdg, spd) {
    if (!congestionEnabled || !TOMTOM_API_KEY || spd < 20 || hdg === null) return;
    const now = Date.now();
    if (now - lastJamCheck < 30000) return;
    lastJamCheck = now;
    const rad = hdg * Math.PI / 180;
    const fLat = lat + (2000 * Math.cos(rad)) / 111320;
    const fLon = lon + (2000 * Math.sin(rad)) / (111320 * Math.cos(lat * Math.PI / 180));
    try {
      const flowUrl = `https://api.tomtom.com/traffic/services/4/flowSegmentData/absolute/10/json?point=${fLat.toFixed(5)},${fLon.toFixed(5)}&key=${TOMTOM_API_KEY}`;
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

  let wakeLockObj = null, silentAudio = null, silentBlobUrl = null, audioCtx = null;
  function createModulatedSilentWav() {
    const sampleRate = 8000, numSamples = sampleRate * 2;
    const buf = new ArrayBuffer(44 + numSamples);
    const v = new DataView(buf);
    const ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    ws(0, 'RIFF'); v.setUint32(4, 36 + numSamples, true); ws(8, 'WAVE'); ws(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, sampleRate, true); v.setUint32(28, sampleRate, true);
    v.setUint16(32, 1, true); v.setUint16(34, 8, true); ws(36, 'data'); v.setUint32(40, numSamples, true);
    const bytes = new Uint8Array(buf, 44);
    for (let i = 0; i < numSamples; i++) bytes[i] = 128 + Math.round(Math.sin(i * 0.04) * 2);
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
        silentBlobUrl = createModulatedSilentWav();
        silentAudio = new Audio(silentBlobUrl);
        silentAudio.loop = true;
        silentAudio.volume = 0.02;
      }
      await silentAudio.play();
      if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: 'Grabando recorrido GPS', artist: 'Radar Vial Pro' });
        navigator.mediaSession.playbackState = 'playing';
      }
    } catch (e) {}
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC && !audioCtx) {
        audioCtx = new AC();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.frequency.value = 18;
        gain.gain.value = 0.001;
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start();
      } else if (audioCtx && audioCtx.state === 'suspended') {
        await audioCtx.resume();
      }
    } catch (e) {}
  }

  function stopBackgroundKeepAlive() {
    if (wakeLockObj) { try { wakeLockObj.release(); } catch (e) {} wakeLockObj = null; }
    if (silentAudio) {
      try { silentAudio.pause(); silentAudio.currentTime = 0; } catch (e) {}
      if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'none';
    }
    if (audioCtx && audioCtx.state === 'running') { try { audioCtx.suspend(); } catch (e) {} }
  }

  let altHistory = [];
  function updateAltitudeUI(rawAlt, altAcc, lat, lon) {
    if (typeof rawAlt !== 'number' || isNaN(rawAlt)) return window._tpCurrentAlt;
    if (typeof altAcc === 'number' && altAcc > 80) return window._tpCurrentAlt;
    // Compensación aproximada de geoide WGS84 -> MSL en AMBA (~16m)
    const geoidOffset = (typeof isCoordInAmba === 'function' && isCoordInAmba(lat, lon)) ? 16 : 0;
    const mslAlt = rawAlt - geoidOffset;
    altHistory.push(mslAlt);
    if (altHistory.length > 5) altHistory.shift();
    const avg = Math.round(altHistory.reduce((a, b) => a + b, 0) / altHistory.length);
    window._tpCurrentAlt = avg;
    const altEl = document.getElementById('tp-alt-badge');
    if (altEl) altEl.textContent = '⛰️ ' + avg + ' m';
    return avg;
  }

  function simplifyDPIterative(pts, tol = 3) {
    const n = pts.length;
    if (n < 3) return pts;
    const keep = new Uint8Array(n);
    keep[0] = 1; keep[n - 1] = 1;
    const stack = [[0, n - 1]];
    while (stack.length) {
      const [s, e] = stack.pop();
      let maxD = 0, idx = -1;
      const [x1, y1] = pts[s], [x2, y2] = pts[e];
      const dx = x2 - x1, dy = y2 - y1, len2 = dx * dx + dy * dy;
      for (let i = s + 1; i < e; i++) {
        let t = len2 ? ((pts[i][0] - x1) * dx + (pts[i][1] - y1) * dy) / len2 : 0;
        t = Math.max(0, Math.min(1, t));
        const d = fastDistM(pts[i][0], pts[i][1], x1 + t * dx, y1 + t * dy);
        if (d > maxD) { maxD = d; idx = i; }
      }
      if (maxD > tol && idx !== -1) {
        keep[idx] = 1;
        stack.push([s, idx], [idx, e]);
      }
    }
    const out = [];
    for (let i = 0; i < n; i++) if (keep[i]) out.push(pts[i]);
    return out;
  }
  /* Parte 6: Grabación 3D, Habilitación General de Trayectos, Etiqueta y Reanudación */
  let isRecording = false, sessionId = null, startTimeStr = '', startStreet = '', endStreet = '';
  let ramPoints = [], tripMeters = 0, liveLine = null, lastCheckpointMs = 0, ptsSinceSave = 0;
  const activeTripLayers = new Map();
  const visibleTripIds = new Set(JSON.parse(localStorage.getItem('rv_vis_trips') || '[]'));
  const routeColors = ['#facc15', '#34d399', '#f472b6', '#a78bfa', '#fb923c', '#22d3ee'];
  const EMERGENCY_KEY = 'rv_emergency_trip';

  function calcAltRange(pts) {
    let minA = Infinity, maxA = -Infinity;
    (pts || []).forEach(p => {
      if (typeof p[3] === 'number' && !isNaN(p[3])) {
        if (p[3] < minA) minA = p[3];
        if (p[3] > maxA) maxA = p[3];
      }
    });
    return minA <= maxA ? { min: minA, max: maxA } : null;
  }

  function toggleTripOnMap(trip, show) {
    if (show) visibleTripIds.add(trip.id);
    else visibleTripIds.delete(trip.id);
    localStorage.setItem('rv_vis_trips', JSON.stringify([...visibleTripIds]));

    if (typeof map === 'undefined' || !map || typeof L === 'undefined') return;
    if (activeTripLayers.has(trip.id)) {
      map.removeLayer(activeTripLayers.get(trip.id));
      activeTripLayers.delete(trip.id);
    }
    if (show && allTripsEnabled) {
      const latlngs = trip.points.map(p => [Number(p[0]), Number(p[1])]);
      if (latlngs.length >= 2) {
        const col = routeColors[trip.id % routeColors.length];
        const titleTxt = trip.label ? ('[' + trip.label + '] ' + trip.date) : trip.date;
        const altInfo = trip.altRange ? (' • ⛰️ ' + trip.altRange.min + '–' + trip.altRange.max + 'm') : '';
        const grp = L.layerGroup([
          L.polyline(latlngs, { color: col, weight: 6, opacity: 0.92 }).bindPopup(escHtml(titleTxt) + ' - ' + escHtml(trip.route) + ' (' + escHtml(trip.km) + ' km' + altInfo + ')'),
          L.circleMarker(latlngs[0], { radius: 6, color: '#fff', fillColor: '#22c55e', fillOpacity: 1 }),
          L.circleMarker(latlngs[latlngs.length - 1], { radius: 6, color: '#fff', fillColor: '#ef4444', fillOpacity: 1 })
        ]);
        grp._tpTripLayer = true;
        grp.addTo(map);
        activeTripLayers.set(trip.id, grp);
      }
    }
  }

  window._tpRefreshAllTrips = async function () {
    if (typeof map === 'undefined' || !map) return;
    if (!allTripsEnabled) {
      activeTripLayers.forEach(grp => { if (map.hasLayer(grp)) map.removeLayer(grp); });
      activeTripLayers.clear();
    } else {
      const trips = await dbGetAll('trips');
      trips.forEach(t => {
        if (t.completed !== false && visibleTripIds.has(t.id)) toggleTripOnMap(t, true);
      });
    }
  };

  function saveEmergencyLocal() {
    if (!sessionId || !ramPoints.length) return;
    try {
      const tail = ramPoints.slice(-80);
      localStorage.setItem(EMERGENCY_KEY, JSON.stringify({
        id: sessionId, date: startTimeStr, startStreet, endStreet,
        tripMeters, updatedAt: Date.now(), tail
      }));
    } catch (e) {}
  }

  const btnRec = document.getElementById('tp-btn-rec');
  const recLbl = document.getElementById('tp-rec-lbl');

  async function flushTrip(completed, customLabel) {
    if (!sessionId || ramPoints.length < 2) return;
    const cleanPts = completed ? simplifyDPIterative(ramPoints, 3) : ramPoints.slice();
    const altRange = calcAltRange(cleanPts);
    const tripObj = {
      id: sessionId,
      date: startTimeStr,
      label: (customLabel || '').trim(),
      route: (startStreet || 'Origen') + ' -> ' + (endStreet || 'Destino'),
      km: (tripMeters / 1000).toFixed(2),
      altRange,
      points: cleanPts,
      completed,
      updatedAt: Date.now()
    };
    await dbPut('trips', tripObj);
    if (completed) {
      localStorage.removeItem(EMERGENCY_KEY);
      if (!allTripsEnabled) {
        allTripsEnabled = true;
        localStorage.setItem('rv_all_trips_on', 'true');
        if (typeof syncTopMasterButtons === 'function') syncTopMasterButtons();
      }
      toggleTripOnMap(tripObj, true);
    }
  }

  function askTripLabel(metaText, defaultVal) {
    return new Promise(resolve => {
      const m = document.getElementById('trip-lbl-modal');
      const inp = document.getElementById('trip-lbl-input');
      const meta = document.getElementById('trip-lbl-meta');
      const btnOk = document.getElementById('btn-confirm-trip-lbl');
      const btnX = document.getElementById('btn-close-trip-lbl');
      if (!m || !inp || !btnOk) { resolve(defaultVal || ''); return; }
      meta.textContent = metaText;
      inp.value = defaultVal || '';
      m.classList.add('open');
      setTimeout(() => { inp.focus(); inp.select(); }, 80);
      const finish = val => {
        m.classList.remove('open');
        btnOk.onclick = null;
        if (btnX) btnX.onclick = null;
        resolve(val);
      };
      btnOk.onclick = () => finish(inp.value.trim());
      if (btnX) btnX.onclick = () => finish(defaultVal || '');
    });
  }

  let initialTripsDrawn = false;
  async function initAndRecoverTrips() {
    const trips = await dbGetAll('trips');
    let emerg = null;
    try { emerg = JSON.parse(localStorage.getItem(EMERGENCY_KEY) || 'null'); } catch (e) {}
    const openTrip = trips.find(t => t.completed === false);
    const active = openTrip || emerg;

    if (active && !isRecording) {
      const pts = openTrip ? openTrip.points.slice() : [];
      if (emerg && emerg.id === active.id && Array.isArray(emerg.tail)) {
        const lastTs = pts.length ? (pts[pts.length - 1][2] || 0) : 0;
        emerg.tail.forEach(p => { if ((p[2] || 0) > lastTs) pts.push(p); });
      }
      const lastAct = (emerg && emerg.id === active.id ? emerg.updatedAt : active.updatedAt) || active.id;
      const ageMin = (Date.now() - lastAct) / 60000;

      if (ageMin <= 45 && pts.length >= 1 && btnRec && recLbl) {
        isRecording = true;
        sessionId = active.id;
        startTimeStr = active.date;
        const parts = (active.route || '').split(' -> ');
        startStreet = (emerg && emerg.startStreet) || parts[0] || 'Origen';
        endStreet = (emerg && emerg.endStreet) || parts[1] || startStreet;
        ramPoints = pts;
        tripMeters = (emerg && emerg.id === active.id) ? emerg.tripMeters : (parseFloat(active.km || '0') * 1000);
        btnRec.classList.add('recording');
        recLbl.textContent = 'STOP';
        if (typeof map !== 'undefined' && map && typeof L !== 'undefined') {
          liveLine = L.polyline(ramPoints.map(p => [p[0], p[1]]), { color: '#38bdf8', weight: 5 });
          liveLine._tpTripLayer = true;
          liveLine.addTo(map);
        }
        startBackgroundKeepAlive();
        if (typeof speakText === 'function') speakText('Recorrido reanudado');
      } else if (pts.length >= 2) {
        const clean = simplifyDPIterative(pts, 3);
        const closed = {
          id: active.id, date: active.date, label: 'Recuperado',
          route: active.route || 'Ruta',
          km: ((emerg && emerg.id === active.id ? emerg.tripMeters / 1000 : parseFloat(active.km || '0'))).toFixed(2),
          altRange: calcAltRange(clean),
          points: clean, completed: true
        };
        await dbPut('trips', closed);
        localStorage.removeItem(EMERGENCY_KEY);
        toggleTripOnMap(closed, true);
      } else {
        if (openTrip) await dbDel('trips', openTrip.id);
        localStorage.removeItem(EMERGENCY_KEY);
      }
    }
    if (typeof map !== 'undefined' && map && !initialTripsDrawn) {
      initialTripsDrawn = true;
      if (allTripsEnabled) {
        trips.forEach(t => { if (t.completed !== false && visibleTripIds.has(t.id)) toggleTripOnMap(t, true); });
      }
    }
  }
  initAndRecoverTrips().catch(() => {});
  setTimeout(() => { if (!initialTripsDrawn) initAndRecoverTrips().catch(() => {}); }, 1200);

  if (btnRec) {
    btnRec.onclick = async () => {
      if (!isRecording) {
        if (typeof lastLat !== 'number' || typeof lastLon !== 'number') {
          if (typeof speakText === 'function') speakText('Esperando señal GPS');
          return;
        }
        isRecording = true; sessionId = Date.now();
        startTimeStr = new Date().toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' });
        startStreet = window._tpCurrentStreet || 'Inicio';
        endStreet = startStreet;
        const initPt = [Number(lastLat.toFixed(6)), Number(lastLon.toFixed(6)), Date.now()];
        if (typeof window._tpCurrentAlt === 'number') initPt.push(window._tpCurrentAlt);
        ramPoints = [initPt];
        tripMeters = 0; ptsSinceSave = 0; lastCheckpointMs = Date.now();
        saveEmergencyLocal();
        btnRec.classList.add('recording'); recLbl.textContent = 'STOP';
        if (typeof map !== 'undefined' && map && typeof L !== 'undefined') {
          if (liveLine) map.removeLayer(liveLine);
          liveLine = L.polyline([[lastLat, lastLon]], { color: '#38bdf8', weight: 5 });
          liveLine._tpTripLayer = true;
          liveLine.addTo(map);
        }
        startBackgroundKeepAlive();
        if (typeof speakText === 'function') speakText('Grabación iniciada');
      } else {
        isRecording = false; btnRec.classList.remove('recording'); recLbl.textContent = 'REC';
        stopBackgroundKeepAlive();
        if (liveLine && typeof map !== 'undefined' && map) { map.removeLayer(liveLine); liveLine = null; }
        const kmStr = (tripMeters / 1000).toFixed(2);
        const lbl = await askTripLabel((startStreet || 'Origen') + ' -> ' + (endStreet || 'Destino') + ' (' + kmStr + ' km)', '');
        await flushTrip(true, lbl);
        sessionId = null; ramPoints = [];
        if (typeof speakText === 'function') speakText('Recorrido guardado');
      }
    };
  }

  const emergencySave = () => {
    if (!isRecording) return;
    saveEmergencyLocal();
    flushTrip(false, '').catch(() => {});
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') emergencySave();
    else if (document.visibilityState === 'visible' && isRecording) startBackgroundKeepAlive();
  });
  window.addEventListener('pagehide', emergencySave);
  window.addEventListener('beforeunload', emergencySave);

  if (navigator.geolocation && navigator.geolocation.watchPosition) {
    const origWatch = navigator.geolocation.watchPosition.bind(navigator.geolocation);
    navigator.geolocation.watchPosition = function (success, error, opts) {
      return origWatch(pos => {
        if (typeof success === 'function') success(pos);
        const lat = pos.coords.latitude, lon = pos.coords.longitude;
        const acc = pos.coords.accuracy || 0;
        const spd = (pos.coords.speed || 0) * 3.6;
        const hdg = typeof lastValidHeading !== 'undefined' ? lastValidHeading : pos.coords.heading;
        const alt = updateAltitudeUI(pos.coords.altitude, pos.coords.altitudeAccuracy, lat, lon);
        checkTrafficAhead(lat, lon, hdg, spd);
        if (!isRecording || !ramPoints.length || acc > 65) return;
        const last = ramPoints[ramPoints.length - 1];
        const step = fastDistM(last[0], last[1], lat, lon);
        if (step > 8 && step < 450 && (spd > 2 || step > 18)) {
          tripMeters += step;
          endStreet = window._tpCurrentStreet || endStreet;
          const pt = [Number(lat.toFixed(6)), Number(lon.toFixed(6)), Date.now()];
          if (typeof alt === 'number') pt.push(alt);
          ramPoints.push(pt);
          if (liveLine) liveLine.addLatLng([lat, lon]);
          saveEmergencyLocal();
          ptsSinceSave++;
          const now = Date.now();
          if (ptsSinceSave >= 8 || (now - lastCheckpointMs) >= 12000) {
            ptsSinceSave = 0; lastCheckpointMs = now;
            flushTrip(false, '').catch(() => {});
          }
        }
      }, error, opts);
    };
  }
  /* Parte 7: POIs 3D, Habilitación General POIs, Exportación AAAA-MM-DD_HH-MM_Etiqueta y Mapas AMBA */
  const poiMarkersMap = new Map();
  const poiLayerGroup = typeof L !== 'undefined' ? L.layerGroup() : null;
  if (poiLayerGroup && poisVisible && typeof map !== 'undefined' && map) poiLayerGroup.addTo(map);

  function renderPoiMarker(poi) {
    if (!poiLayerGroup || typeof L === 'undefined') return;
    if (poiMarkersMap.has(poi.id)) poiLayerGroup.removeLayer(poiMarkersMap.get(poi.id));
    const pinEl = document.createElement('div');
    pinEl.className = 'poi-pin';
    const icon = L.divIcon({ className: '', html: pinEl, iconSize: new L.Point(22, 22), iconAnchor: new L.Point(11, 22) });
    const altTxt = typeof poi.alt === 'number' ? (' • ⛰️ ' + poi.alt + ' m') : '';
    const m = L.marker([poi.lat, poi.lon], { icon })
      .bindPopup('📍 ' + escHtml(poi.label) + ' (' + escHtml(poi.date) + altTxt + ') - ' + escHtml(poi.street))
      .addTo(poiLayerGroup);
    poiMarkersMap.set(poi.id, m);
  }
  dbGetAll('pois').then(pois => pois.forEach(renderPoiMarker)).catch(() => {});

  const chkShowPois = document.getElementById('chk-show-pois');
  window._tpRefreshAllPois = function () {
    if (chkShowPois) chkShowPois.checked = poisVisible;
    if (!poiLayerGroup || typeof map === 'undefined' || !map) return;
    if (poisVisible) {
      if (!map.hasLayer(poiLayerGroup)) poiLayerGroup.addTo(map);
    } else {
      if (map.hasLayer(poiLayerGroup)) map.removeLayer(poiLayerGroup);
    }
  };

  const poiModal = document.getElementById('poi-modal');
  const poiInput = document.getElementById('poi-input');
  let pendingPoi = null;

  document.getElementById('tp-btn-poi').onclick = () => {
    if (typeof lastLat !== 'number' || typeof lastLon !== 'number') {
      if (typeof speakText === 'function') speakText('Esperando señal GPS');
      return;
    }
    const nowStr = new Date().toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' });
    const st = window._tpCurrentStreet || 'Ubicación GPS';
    const alt = typeof window._tpCurrentAlt === 'number' ? window._tpCurrentAlt : null;
    pendingPoi = { id: Date.now(), lat: Number(lastLat.toFixed(6)), lon: Number(lastLon.toFixed(6)), alt, date: nowStr, street: st };
    document.getElementById('poi-meta').textContent = nowStr + (alt !== null ? (' • ⛰️ ' + alt + ' m') : '') + ' • ' + st;
    poiInput.value = 'AUTO'; poiModal.classList.add('open');
    setTimeout(() => { poiInput.focus(); poiInput.select(); }, 80);
  };
  document.getElementById('btn-close-poi').onclick = () => poiModal.classList.remove('open');
  document.getElementById('btn-save-poi').onclick = async () => {
    if (!pendingPoi) return;
    pendingPoi.label = (poiInput.value || 'AUTO').trim() || 'AUTO';
    await dbPut('pois', pendingPoi);
    if (!poisVisible) {
      poisVisible = true; localStorage.setItem('rv_pois_visible', 'true');
      if (typeof syncTopMasterButtons === 'function') syncTopMasterButtons();
      window._tpRefreshAllPois();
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
      const a = document.createElement('a');
      a.href = url; a.download = file.name; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    });
  }

  function buildTripFileBaseName(trip, labelStr) {
    const d = new Date(trip.id || Date.now());
    const pad = n => String(n).padStart(2, '0');
    const stamp = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}-${pad(d.getMinutes())}`;
    const cleanLbl = String(labelStr || '').trim()
      .replace(/[\/:*?"<>|]+/g, '')
      .replace(/\s+/g, '_');
    return cleanLbl ? `${stamp}_${cleanLbl}` : stamp;
  }

  async function shareTripFiles(trip) {
    const lbl = await askTripLabel('Nombre para el archivo (' + trip.date + ')', trip.label || '');
    if (lbl !== (trip.label || '')) {
      trip.label = lbl;
      await dbPut('trips', trip);
    }
    const baseName = buildTripFileBaseName(trip, lbl);
    const kmlTitle = lbl ? (lbl + ' - ' + trip.route) : trip.route;
    const kmlCoords = trip.points.map(p => p[1] + ',' + p[0] + ',' + (typeof p[3] === 'number' ? p[3] : 0)).join('
');
    const kml = '<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>' + escHtml(kmlTitle) + '</name><Placemark><name>' + escHtml(baseName) + ' (' + trip.km + ' km)</name><LineString><altitudeMode>absolute</altitudeMode><coordinates>' + kmlCoords + '</coordinates></LineString></Placemark></Document></kml>';
    const gpxPts = trip.points.map(p => {
      const eleTag = typeof p[3] === 'number' ? ('<ele>' + p[3] + '</ele>') : '';
      return '<trkpt lat="' + p[0] + '" lon="' + p[1] + '">' + eleTag + '<time>' + new Date(p[2] || trip.id).toISOString() + '</time></trkpt>';
    }).join('');
    const gpx = '<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="RadarVial" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>' + escHtml(kmlTitle) + '</name><trkseg>' + gpxPts + '</trkseg></trk></gpx>';
    await shareFilesUniversal([
      new File([kml], baseName + '.kml', { type: 'application/vnd.google-earth.kml+xml' }),
      new File([gpx], baseName + '.gpx', { type: 'application/gpx+xml' })
    ], baseName);
  }

  document.getElementById('btn-export-csv').onclick = async () => {
    const pois = await dbGetAll('pois');
    if (!pois.length) { if (typeof speakText === 'function') speakText('No hay puntos guardados'); return; }
    const escCsv = v => '"' + String(v).replace(/["<>{}|]/g, '').trim() + '"';
    const rows = ['Nombre,Fecha,Calle,Latitud,Longitud,Altitud_m'];
    pois.forEach(p => rows.push([escCsv(p.label), escCsv(p.date), escCsv(p.street), p.lat, p.lon, typeof p.alt === 'number' ? p.alt : ''].join(',')));
    const slug = new Date().toLocaleDateString('es-AR').replace(/\//g, '-');
    await shareFilesUniversal([new File([rows.join('
')], 'pois_' + slug + '.csv', { type: 'text/csv;charset=utf-8' })], 'POIs Radar Vial');
  };

  const modal = document.getElementById('trips-modal'), listEl = document.getElementById('tp-list'), toolbarEl = document.getElementById('tp-toolbar');
  const tabTrips = document.getElementById('tab-trips'), tabPois = document.getElementById('tab-pois'), tabMaps = document.getElementById('tab-maps');
  if (chkShowPois) {
    chkShowPois.checked = poisVisible;
    chkShowPois.onchange = () => {
      poisVisible = chkShowPois.checked; localStorage.setItem('rv_pois_visible', String(poisVisible));
      if (typeof syncTopMasterButtons === 'function') syncTopMasterButtons();
      window._tpRefreshAllPois();
    };
  }

  function centerAndHold(latlngs) {
    modal.classList.remove('open');
    setFreeExploration(true);
    if (typeof map === 'undefined' || !map || typeof L === 'undefined') return;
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

  function setActiveTab(activeTab) {
    [tabTrips, tabPois, tabMaps].forEach(t => { if (t) t.classList.toggle('active', t === activeTab); });
    toolbarEl.style.display = (activeTab === tabPois) ? 'flex' : 'none';
  }

  async function renderTripsTab() {
    setActiveTab(tabTrips);
    const trips = await dbGetAll('trips');
    const finished = trips.filter(t => t.completed !== false);
    listEl.textContent = finished.length ? '' : 'No hay recorridos grabados.';
    finished.forEach(t => {
      const card = document.createElement('div'); card.className = 'trip-card';
      const top = document.createElement('div'); top.className = 'trip-top';
      const lbl = document.createElement('label'); lbl.className = 'chk-wrap';
      const chk = document.createElement('input'); chk.type = 'checkbox'; chk.checked = visibleTripIds.has(t.id);
      chk.onchange = () => {
        if (chk.checked && !allTripsEnabled) {
          allTripsEnabled = true;
          localStorage.setItem('rv_all_trips_on', 'true');
          if (typeof syncTopMasterButtons === 'function') syncTopMasterButtons();
        }
        toggleTripOnMap(t, chk.checked);
      };
      const spDate = document.createElement('span'); spDate.className = 'trip-date';
      spDate.textContent = t.label ? (t.date + ' • ' + t.label) : t.date;
      lbl.append(chk, spDate);
      const spKm = document.createElement('span'); spKm.className = 'trip-km';
      const altTxt = t.altRange ? (' | ⛰️ ' + t.altRange.min + '–' + t.altRange.max + 'm') : '';
      spKm.textContent = t.km + ' km' + altTxt;
      top.append(lbl, spKm);
      const rt = document.createElement('div'); rt.className = 'trip-route'; rt.textContent = t.route;
      const btns = document.createElement('div'); btns.className = 'trip-btns';
      const bFocus = makeBtn('🎯 Enfocar', '#2563eb', () => {
        if (!allTripsEnabled) {
          allTripsEnabled = true;
          localStorage.setItem('rv_all_trips_on', 'true');
          if (typeof syncTopMasterButtons === 'function') syncTopMasterButtons();
        }
        if (!chk.checked) { chk.checked = true; toggleTripOnMap(t, true); }
        const pts = t.points.map(p => [Number(p[0]), Number(p[1])]);
        if (pts.length >= 2) centerAndHold(pts);
      });
      const bShare = makeBtn('📤 Enviar', '#16a34a', async () => { await shareTripFiles(t); renderTripsTab(); });
      const bDel = makeBtn('🗑', '#dc2626', async () => { toggleTripOnMap(t, false); await dbDel('trips', t.id); card.remove(); });
      bDel.style.flex = '0 0 40px';
      btns.append(bFocus, bShare, bDel); card.append(top, rt, btns); listEl.appendChild(card);
    });
  }

  async function renderPoisTab() {
    setActiveTab(tabPois);
    if (chkShowPois) chkShowPois.checked = poisVisible;
    const pois = await dbGetAll('pois');
    listEl.textContent = pois.length ? '' : 'No hay POIs guardados.';
    pois.forEach(p => {
      const card = document.createElement('div'); card.className = 'trip-card';
      const top = document.createElement('div'); top.className = 'trip-top';
      const spLbl = document.createElement('span'); spLbl.className = 'trip-date'; spLbl.textContent = '📍 ' + p.label;
      const spDate = document.createElement('span'); spDate.className = 'trip-km';
      spDate.textContent = p.date + (typeof p.alt === 'number' ? (' • ⛰️ ' + p.alt + 'm') : '');
      top.append(spLbl, spDate);
      const rt = document.createElement('div'); rt.className = 'trip-route'; rt.textContent = p.street;
      const btns = document.createElement('div'); btns.className = 'trip-btns';
      const bFocus = makeBtn('🎯 Ver mapa', '#2563eb', () => {
        if (!poisVisible) {
          poisVisible = true; localStorage.setItem('rv_pois_visible', 'true');
          if (typeof syncTopMasterButtons === 'function') syncTopMasterButtons();
          window._tpRefreshAllPois();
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

  let ambaDownloading = false;
  function buildAmbaTileList() {
    const list = [];
    const addRange = (b, zMin, zMax) => {
      for (let z = zMin; z <= zMax; z++) {
        const n = Math.pow(2, z);
        const x1 = Math.floor((b.minLon + 180) / 360 * n);
        const x2 = Math.floor((b.maxLon + 180) / 360 * n);
        const yLat = lat => Math.floor((1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * n);
        const y1 = yLat(b.maxLat), y2 = yLat(b.minLat);
        for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) list.push({ z, x, y });
      }
    };
    addRange(AMBA_BOUNDS, 11, 13);
    addRange({ minLat: -34.82, maxLat: -34.42, minLon: -58.78, maxLon: -58.30 }, 14, 15);
    return list;
  }

  async function renderMapsTab() {
    setActiveTab(tabMaps);
    listEl.innerHTML = '';
    const stats = await getTileStats();
    const ambaMB = (stats.ambaBytes / (1024 * 1024)).toFixed(1);
    const roamMB = (stats.roamBytes / (1024 * 1024)).toFixed(1);

    const card1 = document.createElement('div'); card1.className = 'trip-card';
    card1.innerHTML = `<div class="trip-top"><span class="trip-date">🗺️ Mapa Permanente CABA + GBA</span><span class="trip-km">${ambaMB} MB (${stats.ambaCount})</span></div><div class="trip-route">Descarga una sola vez CABA y Gran Buenos Aires para uso sin internet.</div>`;
    const prog = document.createElement('div');
    prog.style.cssText = 'font-size:12px;color:#38bdf8;font-weight:700;margin-bottom:8px;display:none;';
    const btnDl = makeBtn('📥 Descargar CABA + GBA Offline', '#0284c7', async () => {
      if (ambaDownloading) return;
      const tpl = window._tpBaseTileTemplate || 'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png';
      const tiles = buildAmbaTileList();
      ambaDownloading = true;
      prog.style.display = 'block';
      let done = 0;
      for (const t of tiles) {
        if (!ambaDownloading) break;
        const key = `${t.z}_${t.x}_${t.y}`;
        const ex = await dbGet('tiles', key);
        if (!ex) {
          try {
            const u = tpl.replace('{s}', 'a').replace('{z}', t.z).replace('{x}', t.x).replace('{y}', t.y).replace('{r}', '');
            const r = await fetch(u, { mode: 'cors' });
            if (r.ok) {
              const b = await r.blob();
              await dbPut('tiles', { key, zone: 'amba', blob: b, size: b.size, ts: Date.now() });
            }
          } catch (e) {}
          await new Promise(r => setTimeout(r, 45));
        }
        done++;
        if (done % 15 === 0 || done === tiles.length) {
          prog.textContent = `Descargando AMBA: ${Math.round(done * 100 / tiles.length)}% (${done}/${tiles.length})`;
        }
      }
      ambaDownloading = false;
      renderMapsTab();
    });
    card1.append(prog, btnDl);

    const card2 = document.createElement('div'); card2.className = 'trip-card';
    card2.innerHTML = `<div class="trip-top"><span class="trip-date">🧳 Mapas Temporales de Viajes</span><span class="trip-km">${roamMB} MB (${stats.roamCount})</span></div><div class="trip-route">Se cargan automáticamente fuera de AMBA (El Calafate, Córdoba, rutas). Podés vaciarlos sin borrar CABA + GBA.</div>`;
    const btnClr = makeBtn('🧹 Vaciar mapas de viajes (Mantener AMBA)', '#dc2626', async () => {
      await clearRoamingTiles();
      if (typeof speakText === 'function') speakText('Mapas de viajes vaciados');
      renderMapsTab();
    });
    card2.append(btnClr);
    listEl.append(card1, card2);
  }

  document.getElementById('tp-btn-trips').onclick = () => { modal.classList.add('open'); renderTripsTab(); };
  tabTrips.onclick = renderTripsTab;
  tabPois.onclick = renderPoisTab;
  if (tabMaps) tabMaps.onclick = renderMapsTab;
  document.getElementById('btn-close-modal').onclick = () => { ambaDownloading = false; modal.classList.remove('open'); };
})();

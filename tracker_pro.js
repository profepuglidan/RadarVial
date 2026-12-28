/* tracker_pro.js v11.5 - Optimizado, sincronizado y auditado */
(function () {
  if (window._trackerProLoaded) return;
  window._trackerProLoaded = true;

  const MALVINAS_ICON = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCABAAFsDASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAAAwUEBgcCAQD/xAA1EAACAQIFAgQEBAUFAAAAAAABAgMEEQAFEiExBkETIlFhFDJxgQcjkaEVJbHR4TNCUmLB/8QAGQEAAwEBAQAAAAAAAAAAAAAAAQMEAgUA/8QAIxEAAQQBBAIDAQAAAAAAAAAAAQACAyERBBIiMRNBUZHR8P/aAAwDAQACEQMRAD8AStPLFUIALA8Am1/phlBVk1Cxuugm3p+2FlVTR19N4EiAqTqtzhdVxHLUiRHneYvZQxLlh/xBINgP2xyQGvr2rTlt+lodKGYg329cM1jGktqAxT6OtqoaUxiVGmUAtZbab8evpjrLsyr2GqtEKIb3tISLi21yNz39sTmJyaHBWmQWiI18+hwqlNpGJuEAsP74A2axyVsVJGNc8guqLuW+n9uceyTgOVlQx3FxqUgkeuC1jgM4QJBOAihiSLGx+mJKOVUDn6YimRIIS7hbDv6YHTZrCXjLjRHJcB2G2x3GCSXdBe67TQsSpLN+uF1XVIl7seL4JWVtMNIWdGf0Xe31wprXVrlQtvXthYFrRXMlRqLMTe5/XAWlS+6gH6YiStsHUi3fEe5O+thihJR6GRRKNWDZpOrWVVDeu18J1q9Evhn5gLnbj6+mDVLy/Dl4Fikf/te37YzjkEcoCVOXOzx5xWNltZH/AKNTGzskyd9QAtfi6/fBzU1OSzvOaSeqMioyPCVkppEBuW0seSLbjffva2AJDVPlfxdHCad0mJWSBfEEcw3K3IsWsQfNzcYv/QzVDKYOtctqsspAoMeYBBFALjYOrA6STvceUe18dWJzCMGiP75UcjXA1YKqM2T1uaZElTJUUmYwxsZIoliY6bkFlBFmNjsODbk4GkGeUb+GsVe1PUEB4JI/iJCmoFtLs35Y9rnftjXM3bp/LK80jSVspS3iSLoIX76eMA64qum+l8voKidszqWrj+TFSqpYqOW44HH3w0P05J2uOR31+pZZMBYF9d/ioGcT09Dm0eXR1BQzJ4hFSQqIpO3mJ9v84bZLk0dHHVNUOsiVel3gZAVWQC2pT3uLfoMUqAU0OYpU51ls1VTVbO1RHCQ8sSm4TStiH0X+UWvY25xvvT3SGVTZHQzRVNTKskCMHKCMPtzoK+W/pgaZ0AkL9tIztm2Bm61muaVGW5WqRVdNajk1FpFQkRAC99gWN/XttiLQ5AKinDyVMiqxJRSm+m/lJv6ix4GNdrug8praaSGaarMcilGCsq3HcfLirH8OHZc2y6nzHMKKkuppp/E1sbr5hc7kEk3FwR7jh0hge7kyvpKYJWtp1/azXqDL/wCFOmh3kikXlhbzC1/64UByRcXt9cWDrfpet6djhp6jqkV8SaR8M9MRNpHBMgHyi/JO+KzDHJ4S2Y2tjl6lrA/gMBWwl23mclL6h4hUSJJXtTvIPLEqn8/fZAeL8bdxe2LPPQR5dlaTJJJVOIWlez6Y/MAI1FxcuCSWXiw5xVapY5oXWZQ6tsRifkBlqKZcugzWJI6VjIaOpuyqL3Vu2pBa+m5tfG9O1sg2ntCZxZyCadOdS53kEjHJqoxU1XLH8SngCbcMBqRSLaipI+n0xpHReVZHSdTV+e57mavmS1s5gkklZjLC6BbuLW332FvfjFRj6eoKmRKkyxEk21UkjRqwtuo0tbnfucR+rc8rMkkoIMnWkcMp1QykiyiwG4Nx6Y6LdJ4mF0pwAo3anyODYxavnWMPTIkqs1XPqeCjVNcsKqxLWFtK7cngAW5xmP8AF6rq7qKl+KENDGAIILys4p4QLiNlA+YnzMwN9gLWGE01ZndVSx0+YVompIzqZOWk3uC5tuFPAFvfFi6Ap5hNVy1CSFTpkickaHuPK2ns1u++3cbjEkMEU0u2L32qZJpI490nrpax0PT9NdNUfi1WY0lVmTeZ30klTbdVuN+++2I3TfXWXdO/yPPatVpacWpcz0EQSIbsVY76St9IvzbFM6mrcxoaA1dC9O0UZDOJQxuo5Fx68Xttiv13WGV1FDAK2glqKvVaWmSxaG1iTc2uPpzxi9+mji47sEfKjZPJJy25C3RPxE6VeZYos+y5y6F0InBB9vb74yrq/wDErNMwzdl6PzdDT6SsroPEijN/9hZQWOw4sBv64oGay5RLmFcHooooXS9JbypO2xs5tdCb8X7Ee2J2VSaEDSoFFvlHA++ObqJTGFbEzdaNXw5pm9R4/UGaVGYMr+LGkjaY42PcINr/ANMe207AiwwaprE8Pypb784WtMSxIVd/XEBc59uVOA3pL0FzYjbBajKY6pY3EhjmiOpGsLhuxBxFEx20gW9MToqm5sRbbGyCLaUKNFcw12bUOWS5XFCs8jSGValmESxg8iMKLhr39hfAaGhn1GarmkmlIAu7FrAcKL9ucMfHUjscSKeRHN2QY1JqJHgBxpBsTGnICS5l4hkRYWdJbgoyC5VuxGGeV9SwUNXV0davgZTVOyK1xopjazXsbAEi9hsCTgmY5fFURsLyRsRsyNYr7g4WR5fHFHonnkqWOxMhF7emGabVeGwsSwCSiu4aqvyR6mly8R1NAX8sNWW3UcGM76b83sRcAjbEOj8eVyktMsMcjEuzzGR334/fkk3wVKBKRQtDoS7X0yXKn9wbffE+ipioDTvGWB2Ci3/uBJqS4YzXpeZCGnK+p8qpYIiixqFLatPIB9gcdzSKLIDx64M7qDcHjCutbzFuD6YmBLjkpxGBSLLMdItqbATO9/lv72x9ExMQLEA848M8d9go+3+cMIqlhf/Z";

  const style = document.createElement('style');
  style.textContent = [
    '#street-name, #street-bar, .street-header, [id*="street"] { display:none !important; visibility:hidden !important; height:0 !important; overflow:hidden !important; }',
    '#bottom-card { display:flex !important; visibility:visible !important; opacity:1 !important; flex-direction:column !important; padding:10px 10px 12px 10px !important; gap:9px !important; }',
    '@media (orientation: landscape) { #bottom-card { padding:6px 10px 8px 10px !important; gap:5px !important; min-height:0 !important; } #limit-sign { width:124px !important; height:124px !important; border-width:11px !important; } #limit-number { font-size:56px !important; } #radar-alert { left:146px !important; } }',
    '#limit-sign { width:152px !important; height:152px !important; border-width:14px !important; top:14px !important; left:12px !important; }',
    '#limit-number { font-size:70px !important; letter-spacing:-3px !important; }',
    '#radar-alert { left:174px !important; top:14px !important; transition:left 0.15s ease; }',
    'body.tp-hide-limit-sign #limit-sign { display:none !important; visibility:hidden !important; opacity:0 !important; }',
    'body.tp-hide-limit-sign #radar-alert { left:12px !important; top:14px !important; }',
    '#tp-top-circles { position:fixed; top:12px; right:12px; z-index:1060; display:flex; flex-direction:row; align-items:center; gap:4px; }',
    '.tp-circle-btn { width:38px; height:38px; border-radius:50%; border:2px solid rgba(255,255,255,0.28); font-size:15px; display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 4px 12px rgba(0,0,0,0.65); padding:0; flex-shrink:0; box-sizing:border-box; }',
    '@media (max-width: 410px) { .tp-circle-btn { width:33px !important; height:33px !important; font-size:13px !important; } #tp-top-circles { gap:3px !important; } }',
    '.tp-circle-btn:active { transform:scale(0.92); }',
    '.tp-toggle-on { background:#0284c7 !important; border-color:#bae6fd !important; color:#fff !important; }',
    '.tp-toggle-off { background:#1e293b !important; border-color:rgba(255,255,255,0.15) !important; color:#64748b !important; opacity:0.8; }',
    '#tp-telemetry-box { position:fixed; top:58px; right:12px; z-index:1055; background:rgba(15,23,42,0.92); border:1.5px solid rgba(56,189,248,0.65); border-radius:12px; padding:6px 10px; color:#f8fafc; font-size:11px; font-weight:800; font-variant-numeric:tabular-nums; box-shadow:0 4px 14px rgba(0,0,0,0.65); display:none; flex-direction:column; gap:2px; pointer-events:none; }',
    '#tp-telemetry-box span { color:#38bdf8; }',
    '#tp-metrics-row { display:flex !important; width:100% !important; align-items:center !important; justify-content:space-between !important; gap:6px !important; }',
    '#col-speed, #col-odo { display:flex !important; flex-direction:column !important; align-items:center !important; justify-content:center !important; flex:1 1 0 !important; min-width:0 !important; visibility:visible !important; opacity:1 !important; border:none !important; box-shadow:none !important; }',
    '#col-speed::before, #col-speed::after, #col-odo::before, #col-odo::after { display:none !important; content:none !important; }',
    '#tp-center-badge { display:flex !important; align-items:center; justify-content:center; flex:0 0 auto; padding:0 2px; border:none !important; background:transparent !important; }',
    '#tp-malvinas-img { width:76px; height:50px; object-fit:cover; border-radius:8px; border:none !important; box-shadow:0 3px 10px rgba(0,0,0,0.75); display:block; }',
    '#speed-val { font-size:clamp(36px, 10.5vw, 50px) !important; font-variant-numeric:tabular-nums; }',
    '#odo-val { font-size:clamp(32px, 9.5vw, 44px) !important; font-variant-numeric:tabular-nums; }',
    '#reset-odo-btn { display:none !important; }',
    '#tp-btn-bar { display:grid; grid-template-columns:repeat(4, 1fr); gap:6px; width:100%; }',
    '.tp-action-btn { height:40px; border-radius:12px; border:1px solid rgba(255,255,255,0.2); background:#1e293b; color:#f8fafc; font-size:clamp(11px, 3.1vw, 13px); font-weight:800; display:flex; align-items:center; justify-content:center; gap:4px; cursor:pointer; white-space:nowrap; overflow:hidden; padding:0 4px; }',
    '.tp-action-btn:active { transform:scale(0.95); }',
    '#tp-btn-poi { background:#0f766e; border-color:#5eead4; }',
    '#tp-btn-rec.recording { background:#dc2626; border-color:#fca5a5; animation:pulseRec 1.4s infinite; }',
    '#tp-btn-rec.armed { background:#d97706; border-color:#fde047; animation:pulseRec 1.8s infinite; }',
    '#tp-btn-reset.confirm { background:#dc2626; border-color:#facc15; }',
    '.rec-dot { width:8px; height:8px; border-radius:50%; background:#94a3b8; flex-shrink:0; }',
    '#tp-btn-rec.recording .rec-dot, #tp-btn-rec.armed .rec-dot { background:#fff; }',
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
    '.trip-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; gap:6px; }',
    '.trip-date { font-size:12px; font-weight:700; color:#38bdf8; }',
    '.trip-km { font-size:12px; font-weight:800; color:#f8fafc; white-space:nowrap; }',
    '.trip-route { font-size:13px; color:#cbd5e1; margin-bottom:8px; }',
    '.trip-btns { display:flex; gap:6px; align-items:center; }',
    '.t-btn { flex:1; padding:8px 6px; border-radius:8px; border:none; font-size:12px; font-weight:700; color:#fff; cursor:pointer; }',
    '.chk-wrap { display:flex; align-items:center; gap:6px; font-size:12px; font-weight:700; color:#e2e8f0; cursor:pointer; user-select:none; }',
    '.chk-wrap input { width:18px; height:18px; accent-color:#38bdf8; }',
    '#poi-input, #trip-lbl-input { width:100%; padding:12px; border-radius:10px; border:1px solid #38bdf8; background:#1e293b; color:#fff; font-size:16px; font-weight:700; margin:12px 0; user-select:text; }',
    '.poi-pin { width:22px; height:22px; background:#0d9488; border:3px solid #fff; border-radius:50% 50% 50% 0; transform:rotate(-45deg); box-shadow:0 2px 6px rgba(0,0,0,.6); }',
    '.leaflet-tooltip.poi-map-lbl { background:rgba(15,23,42,.92) !important; color:#f8fafc !important; border:1.5px solid #5eead4 !important; border-radius:6px !important; padding:2px 6px !important; font-size:11px !important; font-weight:800 !important; white-space:nowrap !important; max-width:140px !important; overflow:hidden !important; text-overflow:ellipsis !important; box-shadow:0 2px 6px rgba(0,0,0,.75) !important; pointer-events:none !important; }',
    '.leaflet-tooltip.poi-map-lbl::before { border-top-color:#5eead4 !important; }',
    'body.tp-hide-poi-labels .leaflet-tooltip.poi-map-lbl { display:none !important; opacity:0 !important; }',
    '#tp-btn-recenter { position:fixed; bottom:162px; right:14px; z-index:1050; background:#0284c7; border:2px solid #bae6fd; color:#fff; padding:10px 14px; border-radius:999px; font-size:13px; font-weight:800; display:none; align-items:center; gap:6px; box-shadow:0 6px 18px rgba(0,0,0,.65); cursor:pointer; }'
  ].join('\n');
  document.head.appendChild(style);

  let radarsEnabled = localStorage.getItem('rv_radars_on') !== 'false';
  let telemetryEnabled = localStorage.getItem('rv_telemetry_on') === 'true';
  let allTripsShown = localStorage.getItem('rv_all_trips_on') === 'true';
  let poisVisible = localStorage.getItem('rv_pois_visible') !== 'false';
  let poiLabelsVisible = localStorage.getItem('rv_poi_labels_on') !== 'false';
  let limitSignEnabled = localStorage.getItem('rv_limit_sign_on') !== 'false';
  window._tpCurrentStreet = '';
  window._tpCurrentAlt = null;
  window._tpLastLat = null;
  window._tpLastLon = null;

  function pad2(n) { return String(n).padStart(2, '0'); }
  function sanitizeFilePart(s) { return String(s || '').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function stripLeadingStamp(raw) {
    return String(raw || '').trim()
      .replace(/^\d{4}-\d{2}-\d{2}\s+\d{4}(?:\s+\d{4})?\s*/, '')
      .replace(/^\d{1,2}\/\d{1,2}\/\d{2,4}[,\s]+\d{1,2}:\d{2}\s*/, '')
      .trim();
  }
  function parseValidTs(tsVal, dateStr) {
    const n = Number(tsVal);
    if (!isNaN(n) && n > 1600000000000) return n;
    if (typeof dateStr === 'string') {
      const m = dateStr.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})[,\s]+(\d{1,2}):(\d{2})/);
      if (m) {
        const yr = m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3]);
        const d = new Date(yr, Number(m[2]) - 1, Number(m[1]), Number(m[4]), Number(m[5]));
        if (!isNaN(d.getTime())) return d.getTime();
      }
    }
    return null;
  }
  function fmtDateHHMM(ts) {
    const d = new Date(ts || Date.now());
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}${pad2(d.getMinutes())}`;
  }
  function fmtHHMM(ts) {
    const d = new Date(ts || Date.now());
    return `${pad2(d.getHours())}${pad2(d.getMinutes())}`;
  }
  function formatRangeStampLabel(startTs, endTs, label, forFilename) {
    const sTs = parseValidTs(startTs, null) || Date.now();
    const eTs = parseValidTs(endTs, null) || sTs;
    const cleanLbl = stripLeadingStamp(label);
    const base = `${fmtDateHHMM(sTs)} ${fmtHHMM(eTs)}${cleanLbl ? ' ' + cleanLbl : ''}`;
    return forFilename ? sanitizeFilePart(base) : base;
  }
  function formatTripHeader(tripOrObj, forFilename) {
    const startTs = parseValidTs(tripOrObj && tripOrObj.id, tripOrObj && tripOrObj.date) || Date.now();
    const pts = tripOrObj && Array.isArray(tripOrObj.points) ? tripOrObj.points : [];
    const lastPtTs = pts.length && pts[pts.length - 1][2] ? Number(pts[pts.length - 1][2]) : null;
    const endTs = parseValidTs(tripOrObj && tripOrObj.endId, null) || parseValidTs(lastPtTs, null) || startTs;
    return formatRangeStampLabel(startTs, endTs, tripOrObj && tripOrObj.label, forFilename);
  }
  function formatPoiStampLabel(poiOrId, labelOpt, forFilename) {
    const isObj = poiOrId && typeof poiOrId === 'object';
    const ts = parseValidTs(isObj ? poiOrId.id : poiOrId, isObj ? poiOrId.date : null) || Date.now();
    const rawLbl = isObj ? poiOrId.label : labelOpt;
    const cleanLbl = stripLeadingStamp(rawLbl);
    const base = `${fmtDateHHMM(ts)}${cleanLbl ? ' ' + cleanLbl : ''}`;
    return forFilename ? sanitizeFilePart(base) : base;
  }

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function whenMapReady(cb) {
    if (typeof map !== 'undefined' && map) { cb(); return; }
    let tries = 0;
    const iv = setInterval(() => {
      tries++;
      if (typeof map !== 'undefined' && map) { clearInterval(iv); cb(); }
      else if (tries > 80) clearInterval(iv);
    }, 150);
  }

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
    '<div id="tp-top-circles">' +
      '<button id="tp-btn-all-trips" class="tp-circle-btn" title="Ver todos los trayectos">🛣️</button>' +
      '<button id="tp-btn-all-pois" class="tp-circle-btn" title="Ver todos los POIs">📌</button>' +
      '<button id="tp-btn-tel" class="tp-circle-btn" title="Coordenadas y Altura">🛰️</button>' +
      '<button id="tp-btn-lim" class="tp-circle-btn" title="Velocidad máxima">🛑</button>' +
      '<button id="tp-btn-rad" class="tp-circle-btn" title="Radares">📡</button>' +
    '</div>' +
    '<div id="tp-telemetry-box">' +
      '<div>LAT: <span id="tp-tel-lat">--</span></div>' +
      '<div>LON: <span id="tp-tel-lon">--</span></div>' +
      '<div>ALT: <span id="tp-tel-alt">-- m</span></div>' +
    '</div>' +
    '<button id="tp-btn-recenter">🎯 Mi ubicación</button>' +
    '<div id="trips-modal" class="tp-modal"><div class="modal-box">' +
      '<div class="modal-header"><div style="display:flex;align-items:center;gap:8px;"><img src="' + MALVINAS_ICON + '" style="width:34px;height:22px;border-radius:4px;"><h3>Guardados y Mapas</h3></div><button id="btn-close-modal" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;">✕</button></div>' +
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
  let topAligned = false;
  function hidePanelToggleAndAlignTop() {
    if (topAligned) return;
    const topCircles = document.getElementById('tp-top-circles');
    const telBox = document.getElementById('tp-telemetry-box');
    const nativeBtns = Array.from(document.querySelectorAll('button')).filter(b => {
      if (b.closest('#tp-top-circles') || b.closest('#bottom-card') || b.closest('.tp-modal') || b.style.display === 'none') return false;
      const r = b.getBoundingClientRect();
      return r.top >= 0 && r.top <= 70 && r.width >= 30 && r.width <= 60 && Math.abs(r.width - r.height) <= 10;
    });
    if (nativeBtns.length > 0 && topCircles) {
      topAligned = true;
      nativeBtns.sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
      const isNorthBtn = b => /north|norte|compass|brujula|heading|orient|rotat|🧭/i.test((b.id || '') + ' ' + (b.title || '') + ' ' + (b.getAttribute('aria-label') || '') + ' ' + (b.textContent || ''));
      nativeBtns.forEach(b => {
        if (isNorthBtn(b)) b.addEventListener('click', () => { if (typeof setFreeExploration === 'function') setFreeExploration(false); }, true);
      });
      if (nativeBtns.length >= 4) {
        const lastBtn = nativeBtns[nativeBtns.length - 1];
        if (!isNorthBtn(lastBtn)) { lastBtn.style.setProperty('display', 'none', 'important'); nativeBtns.pop(); }
      }
      const firstRect = nativeBtns[0].getBoundingClientRect();
      const isNarrow = window.innerWidth <= 410;
      const targetH = isNarrow ? '33px' : Math.round(firstRect.height) + 'px';
      const targetW = isNarrow ? '33px' : Math.round(firstRect.width) + 'px';
      const parentBar = nativeBtns[0].parentElement;
      if (parentBar && getComputedStyle(parentBar).display.includes('flex')) {
        if (isNarrow) parentBar.style.gap = '3px';
        Array.from(topCircles.children).forEach(btn => {
          btn.style.width = targetW; btn.style.height = targetH;
          parentBar.insertBefore(btn, nativeBtns[0]);
        });
        topCircles.remove();
      } else {
        topCircles.style.top = Math.round(firstRect.top) + 'px';
        topCircles.style.right = Math.round(window.innerWidth - firstRect.left + 4) + 'px';
        Array.from(topCircles.children).forEach(btn => { btn.style.width = targetW; btn.style.height = targetH; });
      }
      if (telBox) telBox.style.top = (Math.round(firstRect.bottom) + 8) + 'px';
    }
  }
  setTimeout(hidePanelToggleAndAlignTop, 180);
  setTimeout(hidePanelToggleAndAlignTop, 800);

  const btnLim = document.getElementById('tp-btn-lim');
  function syncLimitSignState(announce) {
    if (btnLim) {
      btnLim.classList.toggle('tp-toggle-on', limitSignEnabled);
      btnLim.classList.toggle('tp-toggle-off', !limitSignEnabled);
    }
    document.body.classList.toggle('tp-hide-limit-sign', !limitSignEnabled);
    const limEl = document.getElementById('limit-sign');
    if (limEl) limEl.style.display = limitSignEnabled ? '' : 'none';
    if (announce && typeof speakText === 'function') {
      speakText(limitSignEnabled ? 'Velocidad máxima visible' : 'Velocidad máxima oculta');
    }
  }
  if (btnLim) {
    btnLim.onclick = () => {
      limitSignEnabled = !limitSignEnabled;
      localStorage.setItem('rv_limit_sign_on', String(limitSignEnabled));
      syncLimitSignState(true);
    };
  }
  syncLimitSignState(false);

  if (typeof HTMLMediaElement !== 'undefined' && !HTMLMediaElement.prototype._tpPlayHooked) {
    HTMLMediaElement.prototype._tpPlayHooked = true;
    const origMediaPlay = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      if (!limitSignEnabled && this.id !== 'tp-silent-keepalive') {
        const srcTxt = ((this.src || '') + ' ' + (this.id || '')).toLowerCase();
        if (/speed|limit|over|warn|beep|alert|alarm|tone|ding/.test(srcTxt) && !/radar/.test(srcTxt)) {
          return Promise.resolve();
        }
      }
      return origMediaPlay.apply(this, arguments);
    };
  }

  const btnTel = document.getElementById('tp-btn-tel');
  const telBox = document.getElementById('tp-telemetry-box');
  const telLatEl = document.getElementById('tp-tel-lat');
  const telLonEl = document.getElementById('tp-tel-lon');
  const telAltEl = document.getElementById('tp-tel-alt');

  function updateTelemetryOverlay(lat, lon, alt) {
    if (!telemetryEnabled) return;
    if (telLatEl && typeof lat === 'number') telLatEl.textContent = lat.toFixed(6);
    if (telLonEl && typeof lon === 'number') telLonEl.textContent = lon.toFixed(6);
    if (telAltEl) telAltEl.textContent = (typeof alt === 'number' && !isNaN(alt)) ? alt + ' m' : '-- m';
  }
  function syncTelemetryState() {
    if (btnTel) { btnTel.classList.toggle('tp-toggle-on', telemetryEnabled); btnTel.classList.toggle('tp-toggle-off', !telemetryEnabled); }
    if (telBox) telBox.style.display = telemetryEnabled ? 'flex' : 'none';
    if (telemetryEnabled && typeof window._tpLastLat === 'number' && typeof window._tpLastLon === 'number') {
      updateTelemetryOverlay(window._tpLastLat, window._tpLastLon, window._tpCurrentAlt);
    }
  }
  if (btnTel) btnTel.onclick = () => { telemetryEnabled = !telemetryEnabled; localStorage.setItem('rv_telemetry_on', String(telemetryEnabled)); syncTelemetryState(); };
  syncTelemetryState();

  let resetTimer = null;
  const tpReset = document.getElementById('tp-btn-reset');
  if (tpReset) {
    tpReset.onclick = () => {
      if (!tpReset.classList.contains('confirm')) {
        tpReset.classList.add('confirm'); tpReset.textContent = '¿Cero?';
        resetTimer = setTimeout(() => { tpReset.classList.remove('confirm'); tpReset.textContent = '↻ 0.0'; }, 3000);
      } else {
        clearTimeout(resetTimer); tpReset.classList.remove('confirm'); tpReset.textContent = '↻ 0.0';
        if (typeof odoMeters !== 'undefined') odoMeters = 0;
        if (typeof lastOdoLat !== 'undefined') lastOdoLat = null;
        if (typeof lastOdoLon !== 'undefined') lastOdoLon = null;
        const odoEl = document.getElementById('odo-val');
        if (odoEl) odoEl.textContent = '0.0';
        localStorage.setItem('rv_odo_km', '0');
        const origReset = document.getElementById('reset-odo-btn');
        if (origReset) origReset.click();
      }
    };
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
    return new Promise(res => {
      const tx = db.transaction(store, 'readonly');
      const req = tx.objectStore(store).getAll();
      req.onsuccess = () => res((req.result || []).sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0)));
      req.onerror = () => res([]);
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

  function isAmba(lat, lon) { return lat >= -34.98 && lat <= -34.35 && lon >= -58.95 && lon <= -57.90; }
  if (typeof L !== 'undefined' && L.TileLayer) {
    const origCreateTile = L.TileLayer.prototype.createTile;
    L.TileLayer.prototype.createTile = function (coords, done) {
      const tile = origCreateTile.call(this, coords, done);
      const url = tile.src;
      if (!url || !url.startsWith('http')) return tile;
      const key = coords.z + '/' + coords.x + '/' + coords.y;
      dbGet('tiles', key).then(rec => {
        if (rec && rec.blob) {
          const objUrl = URL.createObjectURL(rec.blob);
          tile.onload = () => URL.revokeObjectURL(objUrl);
          tile.src = objUrl;
        } else if (coords.z >= 10 && coords.z <= 16) {
          fetch(url, { mode: 'cors' }).then(r => r.ok ? r.blob() : null).then(blob => {
            if (!blob) return;
            const c = this._map ? this._map.getCenter() : null;
            const zone = (c && isAmba(c.lat, c.lng)) ? 'amba' : 'roaming';
            dbPut('tiles', { key, blob, zone, size: blob.size, ts: Date.now() }).catch(() => {});
          }).catch(() => {});
        }
      }).catch(() => {});
      return tile;
    };
  }
  function syncRadarState() {
    if (btnRad) { btnRad.classList.toggle('tp-toggle-on', radarsEnabled); btnRad.classList.toggle('tp-toggle-off', !radarsEnabled); }
    const ra = document.getElementById('radar-alert');
    if (ra && !radarsEnabled) ra.style.setProperty('display', 'none', 'important');
    else if (ra && radarsEnabled) ra.style.removeProperty('display');
    if (typeof map !== 'undefined' && map) {
      map.eachLayer(l => {
        if (!l || l === map || l._url || l._tpUserTrip) return;
        const isPos = (typeof userMarker !== 'undefined' && l === userMarker) || (typeof userCircle !== 'undefined' && l === userCircle);
        if (!isPos && l.setOpacity) l.setOpacity(radarsEnabled ? 1 : 0);
      });
    }
  }
  if (btnRad) {
    btnRad.onclick = () => {
      radarsEnabled = !radarsEnabled;
      localStorage.setItem('rv_radars_on', String(radarsEnabled));
      syncRadarState();
      if (typeof speakText === 'function') speakText(radarsEnabled ? 'Radares activados' : 'Radares desactivados');
    };
  }
  syncRadarState();

  function installRuntimeInterceptors() {
    if (typeof window.speakText === 'function' && !window.speakText._tpWrapped) {
      const origSpeak = window.speakText;
      const wrappedSpeak = function (txt) {
        const s = String(txt || '');
        if (!radarsEnabled && /radar|cámara|camara|fotomulta|control/i.test(s)) return;
        if (!limitSignEnabled && /velocidad|límite|limite|exceso|máxima|maxima|despacio|supera|km\/h/i.test(s)) return;
        return origSpeak.apply(this, arguments);
      };
      wrappedSpeak._tpWrapped = true;
      window.speakText = wrappedSpeak;
    }
    if (typeof window.applySpeedLimit === 'function' && !window.applySpeedLimit._tpWrapped) {
      const origLimit = window.applySpeedLimit;
      const wrappedLimit = function () {
        const res = origLimit.apply(this, arguments);
        if (!limitSignEnabled) {
          const ls = document.getElementById('limit-sign');
          if (ls) ls.style.setProperty('display', 'none', 'important');
        }
        return res;
      };
      wrappedLimit._tpWrapped = true;
      window.applySpeedLimit = wrappedLimit;
    }
    if (typeof map !== 'undefined' && map && !map._tpSafeHooked) {
      map._tpSafeHooked = true;
      const origSetView = map.setView.bind(map);
      const origPanTo = map.panTo.bind(map);
      map.setView = function (center, zoom, options) {
        if (window._tpFocusLock && !(options && options._tpForce)) return this;
        const z = (!window._tpFocusLock && userCustomZoom !== null) ? userCustomZoom : zoom;
        return origSetView(center, z, options);
      };
      map.panTo = function (center, options) {
        if (window._tpFocusLock && !(options && options._tpForce)) return this;
        return origPanTo(center, options);
      };
      map.on('dragstart', () => setFreeExploration(true));
      map.on('zoomend', () => {
        if (!window._tpFocusLock && typeof map.getZoom === 'function') userCustomZoom = map.getZoom();
      });
    }
  }
  installRuntimeInterceptors();
  setTimeout(installRuntimeInterceptors, 400);
  setTimeout(installRuntimeInterceptors, 1500);

  let userCustomZoom = null;
  window._tpFocusLock = false;
  const btnRecenter = document.getElementById('tp-btn-recenter');
  function setFreeExploration(locked) {
    window._tpFocusLock = locked;
    if (btnRecenter) btnRecenter.style.display = locked ? 'flex' : 'none';
  }
  if (btnRecenter) {
    btnRecenter.onclick = () => {
      setFreeExploration(false);
      userCustomZoom = null;
      const c = getCurCoords();
      if (typeof map !== 'undefined' && map && c) {
        map.setView([c.lat, c.lon], 16, { _tpForce: true });
      }
    };
  }

  const tripPolylines = new Map();
  const visibleTripIds = new Set();
  const btnAllTrips = document.getElementById('tp-btn-all-trips');

  function syncAllTripsBtnVisual(active) {
    allTripsShown = active;
    localStorage.setItem('rv_all_trips_on', String(active));
    if (btnAllTrips) {
      btnAllTrips.classList.toggle('tp-toggle-on', active);
      btnAllTrips.classList.toggle('tp-toggle-off', !active);
    }
  }
  syncAllTripsBtnVisual(allTripsShown);

  function toggleTripOnMap(trip, show) {
    whenMapReady(() => {
      if (show) {
        if (tripPolylines.has(trip.id)) return;
        const pts = trip.points.map(p => [Number(p[0]), Number(p[1])]);
        if (pts.length < 2) return;
        const header = formatTripHeader(trip, false);
        const line = L.polyline(pts, { color: '#f97316', weight: 6, opacity: 0.9, renderer: L.canvas({ padding: 0.5 }) }).addTo(map);
        line._tpUserTrip = true;
        line.bindPopup(escHtml(header) + ' (' + trip.km + ' km)');
        tripPolylines.set(trip.id, line);
        visibleTripIds.add(trip.id);
      } else {
        if (tripPolylines.has(trip.id)) { map.removeLayer(tripPolylines.get(trip.id)); tripPolylines.delete(trip.id); }
        visibleTripIds.delete(trip.id);
      }
    });
  }

  if (btnAllTrips) {
    btnAllTrips.onclick = async () => {
      setFreeExploration(true);
      const next = !allTripsShown;
      syncAllTripsBtnVisual(next);
      const trips = await dbGetAll('trips');
      const finished = trips.filter(t => t.completed !== false);
      finished.forEach(t => toggleTripOnMap(t, next));
      if (typeof speakText === 'function') speakText(next ? 'Trayectos visibles' : 'Trayectos ocultos');
    };
  }

  const wayCache = new Map();
  const spatialCache = { lat: 0, lon: 0, ts: 0, fetching: false };
  const OVERPASS_MIRRORS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'];
  let mirrorIdx = 0;

  function haversineMeters(lat1, lon1, lat2, lon2) {
    const R = 6371000, dLat = (lat2 - lat1) * Math.PI / 180, dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function pointToSegmentDistMeters(plat, plon, alat, alon, blat, blon) {
    const cosLat = Math.cos(plat * Math.PI / 180);
    const px = plon * 111320 * cosLat, py = plat * 110540;
    const ax = alon * 111320 * cosLat, ay = alat * 110540;
    const bx = blon * 111320 * cosLat, by = blat * 110540;
    const dx = bx - ax, dy = by - ay, lenSq = dx * dx + dy * dy;
    let t = lenSq > 0 ? ((px - ax) * dx + (py - ay) * dy) / lenSq : 0;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
  }

  function findBestWayOffline(lat, lon) {
    let bestWay = null, bestDist = Infinity;
    for (const w of wayCache.values()) {
      const geom = w.geometry;
      if (!geom || geom.length < 2) continue;
      for (let i = 0; i < geom.length - 1; i++) {
        const d = pointToSegmentDistMeters(lat, lon, geom[i].lat, geom[i].lon, geom[i + 1].lat, geom[i + 1].lon);
        if (d < bestDist) { bestDist = d; bestWay = w; }
      }
    }
    return bestDist <= 38 ? bestWay : null;
  }

  async function fetchWaysAround(lat, lon) {
    if (spatialCache.fetching || navigator.onLine === false) return;
    if (Date.now() - spatialCache.ts < 8000 && haversineMeters(lat, lon, spatialCache.lat, spatialCache.lon) < 500) return;
    spatialCache.fetching = true;
    const q = `[out:json][timeout:4];way(around:1200,${lat},${lon})["highway"]["name"];out geom;`;
    for (let attempt = 0; attempt < OVERPASS_MIRRORS.length; attempt++) {
      const url = OVERPASS_MIRRORS[(mirrorIdx + attempt) % OVERPASS_MIRRORS.length];
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 3500);
      try {
        const resp = await fetch(url, { method: 'POST', body: q, signal: ctrl.signal });
        clearTimeout(tid);
        if (!resp.ok) continue;
        const data = await resp.json();
        if (wayCache.size > 1000) wayCache.clear();
        (data.elements || []).forEach(el => { if (el.type === 'way' && el.geometry) wayCache.set(el.id, el); });
        spatialCache.lat = lat; spatialCache.lon = lon; spatialCache.ts = Date.now();
        mirrorIdx = (mirrorIdx + attempt) % OVERPASS_MIRRORS.length;
        break;
      } catch (e) { clearTimeout(tid); }
    }
    spatialCache.fetching = false;
  }

  window.queryRoadData = async function (lat, lon) {
    window._tpLastLat = lat; window._tpLastLon = lon;
    let w = findBestWayOffline(lat, lon);
    if (!w) { await fetchWaysAround(lat, lon); w = findBestWayOffline(lat, lon); }
    else fetchWaysAround(lat, lon);
    if (!w || !w.tags) return null;
    const name = w.tags.name || w.tags.ref || '';
    if (name) window._tpCurrentStreet = name;
    const rawMax = w.tags.maxspeed;
    let limit = null;
    if (rawMax) {
      const m = String(rawMax).match(/\d+/);
      if (m) limit = parseInt(m[0], 10);
      else if (/urban/i.test(rawMax)) limit = 40;
      else if (/rural/i.test(rawMax)) limit = 110;
    }
    if (!limit) {
      const hw = w.tags.highway;
      limit = hw === 'motorway' ? 130 : hw === 'trunk' ? 100 : (hw === 'primary' || hw === 'secondary') ? 60 : 40;
    }
    return { name, limit, est: !rawMax };
  };

  let wakeLock = null, silentAudio = null, silentBlobUrl = null;
  function createModulatedSilentWav() {
    if (silentBlobUrl) return silentBlobUrl;
    const sr = 8000, frames = sr * 10, buf = new ArrayBuffer(44 + frames * 2), v = new DataView(buf);
    const wStr = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    wStr(0, 'RIFF'); v.setUint32(4, 36 + frames * 2, true); wStr(8, 'WAVE'); wStr(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true);
    v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); wStr(36, 'data'); v.setUint32(40, frames * 2, true);
    for (let i = 0; i < frames; i++) v.setInt16(44 + i * 2, i % 2 === 0 ? 1 : -1, true);
    silentBlobUrl = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
    return silentBlobUrl;
  }
  async function startBackgroundKeepAlive() {
    try { if ('wakeLock' in navigator && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); } } catch (e) {}
    try {
      if (!silentAudio) { silentAudio = new Audio(createModulatedSilentWav()); silentAudio.loop = true; silentAudio.volume = 0.01; }
      await silentAudio.play();
    } catch (e) {}
  }
  function stopBackgroundKeepAlive() {
    if (wakeLock) { try { wakeLock.release(); } catch (e) {} wakeLock = null; }
    if (silentAudio) { try { silentAudio.pause(); } catch (e) {} }
  }
  window.addEventListener('beforeunload', () => { if (silentBlobUrl) { try { URL.revokeObjectURL(silentBlobUrl); } catch (e) {} } });
  function sqSegDist(p, p1, p2) {
    let x = p1[0], y = p1[1], dx = p2[0] - x, dy = p2[1] - y;
    if (dx !== 0 || dy !== 0) {
      const t = ((p[0] - x) * dx + (p[1] - y) * dy) / (dx * dx + dy * dy);
      if (t > 1) { x = p2[0]; y = p2[1]; } else if (t > 0) { x += dx * t; y += dy * t; }
    }
    return (p[0] - x) ** 2 + (p[1] - y) ** 2;
  }
  function simplifyDPIterative(points, sqTol) {
    const len = points.length;
    if (len <= 2) return points;
    const markers = new Uint8Array(len), stack = [[0, len - 1]];
    markers[0] = markers[len - 1] = 1;
    while (stack.length) {
      const [first, last] = stack.pop();
      let maxSq = 0, idx = 0;
      for (let i = first + 1; i < last; i++) {
        const sq = sqSegDist(points[i], points[first], points[last]);
        if (sq > maxSq) { idx = i; maxSq = sq; }
      }
      if (maxSq > sqTol) { markers[idx] = 1; stack.push([first, idx], [idx, last]); }
    }
    const out = [];
    for (let i = 0; i < len; i++) if (markers[i]) out.push(points[i]);
    return out;
  }

  let isRecording = false, recArmed = false, activeTripId = null, activeDateStr = '', ramPoints = [], tripMeters = 0, liveLine = null;
  let startStreet = '', endStreet = '', minAlt = null, maxAlt = null, lastCheckpointMs = 0, lastEmergSaveMs = 0, unsavedPts = 0;
  let smoothLat = null, smoothLon = null, prevRawPt = null;
  const btnRec = document.getElementById('tp-btn-rec'), recLbl = document.getElementById('tp-rec-lbl');

  function setRecButtonState(state) {
    if (!btnRec || !recLbl) return;
    if (state === 'rec') { btnRec.classList.add('recording'); recLbl.textContent = 'STOP'; }
    else if (state === 'armed') { btnRec.classList.add('recording'); recLbl.textContent = 'GPS...'; }
    else { btnRec.classList.remove('recording'); recLbl.textContent = 'REC'; }
  }

  function updateAltBounds(alt) {
    if (typeof alt !== 'number' || isNaN(alt)) return;
    window._tpCurrentAlt = alt;
    if (minAlt === null || alt < minAlt) minAlt = alt;
    if (maxAlt === null || alt > maxAlt) maxAlt = alt;
  }

  function emergencySave() {
    if (!isRecording || !activeTripId || ramPoints.length === 0) return;
    const tail = ramPoints.slice(-80);
    try { localStorage.setItem('rv_emergency_trip', JSON.stringify({ id: activeTripId, date: activeDateStr, km: (tripMeters / 1000).toFixed(2), startStreet, endStreet: window._tpCurrentStreet || endStreet, minAlt, maxAlt, tail, updatedAt: Date.now() })); } catch (e) {}
    dbPut('trips', { id: activeTripId, date: activeDateStr, km: (tripMeters / 1000).toFixed(2), startStreet, endStreet: window._tpCurrentStreet || endStreet, altRange: minAlt !== null ? { min: minAlt, max: maxAlt } : null, points: ramPoints.slice(), completed: false, updatedAt: Date.now() }).catch(() => {});
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') emergencySave();
    else if (isRecording) startBackgroundKeepAlive();
  });
  window.addEventListener('pagehide', emergencySave);
  window.addEventListener('beforeunload', emergencySave);

  const tripLblModal = document.getElementById('trip-lbl-modal'), tripLblInput = document.getElementById('trip-lbl-input');
  let pendingFinishedTrip = null;
  function askTripLabelModal(tripObj) {
    pendingFinishedTrip = tripObj;
    const lblBtn = document.getElementById('btn-confirm-trip-lbl');
    if (lblBtn) lblBtn.disabled = false;
    document.getElementById('trip-lbl-meta').textContent = `${formatTripHeader(tripObj, false)} • ${tripObj.km} km (${tripObj.points.length} pts)`;
    tripLblInput.value = '';
    tripLblModal.classList.add('open');
    setTimeout(() => tripLblInput.focus(), 80);
  }
  async function finalizeTripSave(customLabel) {
    if (!pendingFinishedTrip) return;
    const t = pendingFinishedTrip; pendingFinishedTrip = null;
    t.label = (customLabel || '').trim();
    tripLblModal.classList.remove('open');
    await dbPut('trips', t);
    if (allTripsShown) toggleTripOnMap(t, true);
    if (typeof speakText === 'function') speakText('Recorrido guardado');
  }
  document.getElementById('btn-confirm-trip-lbl').onclick = function () {
    if (this.disabled) return;
    this.disabled = true;
    finalizeTripSave(tripLblInput.value);
  };
  document.getElementById('btn-close-trip-lbl').onclick = () => finalizeTripSave('');

  (async function recoverInterruptedTrip() {
    try {
      const trips = await dbGetAll('trips');
      const openTrip = trips.find(t => t.completed === false);
      let emerg = null;
      try { emerg = JSON.parse(localStorage.getItem('rv_emergency_trip') || 'null'); } catch (e) {}
      const cand = openTrip || (emerg ? { id: emerg.id, date: emerg.date, km: emerg.km, startStreet: emerg.startStreet, endStreet: emerg.endStreet, altRange: emerg.minAlt !== null ? { min: emerg.minAlt, max: emerg.maxAlt } : null, points: emerg.tail || [], updatedAt: emerg.updatedAt } : null);
      if (!cand || !cand.points || cand.points.length === 0) return;
      if (emerg && emerg.id === cand.id && emerg.tail && emerg.tail.length) {
        const lastSavedTs = cand.points[cand.points.length - 1][2] || 0;
        emerg.tail.forEach(pt => { if ((pt[2] || 0) > lastSavedTs) cand.points.push(pt); });
        if (Number(emerg.km) > Number(cand.km)) cand.km = emerg.km;
      }
      const ageMin = (Date.now() - (cand.updatedAt || cand.id)) / 60000;
      if (ageMin <= 45) {
        isRecording = true; activeTripId = cand.id; activeDateStr = cand.date; ramPoints = cand.points;
        const lastPt = ramPoints[ramPoints.length - 1];
        smoothLat = lastPt[0]; smoothLon = lastPt[1]; prevRawPt = { lat: lastPt[0], lon: lastPt[1], ts: lastPt[2] || Date.now() };
        tripMeters = Math.round((parseFloat(cand.km) || 0) * 1000);
        startStreet = cand.startStreet || ''; endStreet = cand.endStreet || '';
        if (cand.altRange) { minAlt = cand.altRange.min; maxAlt = cand.altRange.max; }
        setRecButtonState('rec');
        whenMapReady(() => {
          liveLine = L.polyline(ramPoints.map(p => [p[0], p[1]]), { color: '#38bdf8', weight: 6, opacity: 0.95 }).addTo(map);
          liveLine._tpUserTrip = true;
        });
        startBackgroundKeepAlive();
        if (typeof speakText === 'function') speakText('Recorrido reanudado');
      } else {
        if (cand.points.length >= 2) {
          const lastPt = cand.points[cand.points.length - 1];
          const closed = { ...cand, endId: lastPt[2] || Date.now(), label: 'Recuperado', points: simplifyDPIterative(cand.points, 0.000045 ** 2), completed: true };
          await dbPut('trips', closed);
        } else { await dbDel('trips', cand.id); }
        localStorage.removeItem('rv_emergency_trip');
      }
    } catch (e) {}
  })();

  dbGetAll('trips').then(trips => {
    const finished = trips.filter(t => t.completed !== false);
    if (allTripsShown && finished.length) finished.forEach(t => toggleTripOnMap(t, true));
  }).catch(() => {});

  function startRecordingNow(c, altVal) {
    isRecording = true; recArmed = false; activeTripId = Date.now();
    activeDateStr = formatTripHeader({ id: activeTripId, endId: activeTripId, label: '' }, false);
    smoothLat = c.lat; smoothLon = c.lon; prevRawPt = { lat: c.lat, lon: c.lon, ts: activeTripId };
    ramPoints = [[Number(c.lat.toFixed(6)), Number(c.lon.toFixed(6)), activeTripId, altVal]];
    tripMeters = 0; minAlt = altVal; maxAlt = altVal; startStreet = window._tpCurrentStreet || ''; endStreet = startStreet;
    lastCheckpointMs = Date.now(); lastEmergSaveMs = Date.now(); unsavedPts = 0;
    setRecButtonState('rec');
    whenMapReady(() => {
      liveLine = L.polyline([[c.lat, c.lon]], { color: '#38bdf8', weight: 6, opacity: 0.95 }).addTo(map);
      liveLine._tpUserTrip = true;
    });
    startBackgroundKeepAlive(); emergencySave();
    if (typeof speakText === 'function') speakText('Grabando recorrido');
  }

  function processTrackSample(lat, lon, acc, spdRaw, alt) {
    window._tpLastLat = lat; window._tpLastLon = lon;
    const altVal = (typeof alt === 'number' && !isNaN(alt)) ? Math.round(alt) : null;
    if (altVal !== null) updateAltBounds(altVal);
    updateTelemetryOverlay(lat, lon, altVal);
    if (recArmed && !isRecording && acc <= 40) { startRecordingNow({ lat, lon }, altVal); return; }
    if (!isRecording || acc > 28) return;
    const now = Date.now();
    if (smoothLat === null || smoothLon === null) { smoothLat = lat; smoothLon = lon; prevRawPt = { lat, lon, ts: now }; return; }
    const rawStep = haversineMeters(smoothLat, smoothLon, lat, lon);
    const dtSec = prevRawPt ? Math.max(0.5, (now - prevRawPt.ts) / 1000) : 1;
    const spd = (typeof spdRaw === 'number' && !isNaN(spdRaw)) ? spdRaw * 3.6 : (rawStep / dtSec) * 3.6;
    if (rawStep <= 6 || rawStep >= 450 || (spd <= 2.5 && rawStep <= 14)) return;
    const alpha = acc <= 10 ? 0.65 : (acc <= 18 ? 0.48 : 0.35);
    const fLat = smoothLat + alpha * (lat - smoothLat);
    const fLon = smoothLon + alpha * (lon - smoothLon);
    const step = haversineMeters(smoothLat, smoothLon, fLat, fLon);
    if (step <= 5) return;
    if (ramPoints.length >= 2 && spd > 15 && step < 35) {
      const p1 = ramPoints[ramPoints.length - 2], p2 = ramPoints[ramPoints.length - 1];
      const v1x = p2[1] - p1[1], v1y = p2[0] - p1[0], v2x = fLon - p2[1], v2y = fLat - p2[0];
      const mag = Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y);
      if (mag > 0 && ((v1x * v2x + v1y * v2y) / mag) < -0.25) return;
    }
    smoothLat = fLat; smoothLon = fLon; prevRawPt = { lat, lon, ts: now };
    tripMeters += step;
    if (window._tpCurrentStreet) { if (!startStreet) startStreet = window._tpCurrentStreet; endStreet = window._tpCurrentStreet; }
    const pt = [Number(fLat.toFixed(6)), Number(fLon.toFixed(6)), now, altVal];
    ramPoints.push(pt); unsavedPts++;
    if (liveLine) liveLine.addLatLng([pt[0], pt[1]]);
    if (now - lastEmergSaveMs >= 4000) {
      lastEmergSaveMs = now;
      try { localStorage.setItem('rv_emergency_trip', JSON.stringify({ id: activeTripId, date: activeDateStr, km: (tripMeters / 1000).toFixed(2), startStreet, endStreet, minAlt, maxAlt, tail: ramPoints.slice(-80), updatedAt: now })); } catch (e) {}
    }
    if (unsavedPts >= 8 || now - lastCheckpointMs >= 12000) {
      unsavedPts = 0; lastCheckpointMs = now;
      dbPut('trips', { id: activeTripId, date: activeDateStr, km: (tripMeters / 1000).toFixed(2), startStreet, endStreet, altRange: minAlt !== null ? { min: minAlt, max: maxAlt } : null, points: ramPoints.slice(), completed: false, updatedAt: now }).catch(() => {});
    }
  }

  let watchHooked = false;
  if (navigator.geolocation && navigator.geolocation.watchPosition) {
    const origWatch = navigator.geolocation.watchPosition.bind(navigator.geolocation);
    navigator.geolocation.watchPosition = function (success, error, options) {
      watchHooked = true;
      const wrapped = pos => {
        if (pos && pos.coords) processTrackSample(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy || 999, pos.coords.speed, pos.coords.altitude);
        if (typeof success === 'function') success(pos);
      };
      return origWatch(wrapped, error, Object.assign({ enableHighAccuracy: true, maximumAge: 0, timeout: 10000 }, options || {}));
    };
  }
  setInterval(() => {
    if (!watchHooked && (isRecording || recArmed)) {
      const c = getCurCoords();
      if (c) processTrackSample(c.lat, c.lon, 10, null, window._tpCurrentAlt);
    }
  }, 1500);

  btnRec.onclick = async () => {
    if (recArmed && !isRecording) {
      recArmed = false; setRecButtonState('idle');
      if (typeof speakText === 'function') speakText('Grabación cancelada');
      return;
    }
    if (!isRecording) {
      const c = getCurCoords();
      if (!c) {
        recArmed = true; setRecButtonState('armed');
        if (typeof speakText === 'function') speakText('Esperando señal GPS para grabar');
        return;
      }
      const altVal = typeof window._tpCurrentAlt === 'number' ? window._tpCurrentAlt : null;
      startRecordingNow(c, altVal);
    } else {
      isRecording = false; recArmed = false; stopBackgroundKeepAlive();
      setRecButtonState('idle');
      localStorage.removeItem('rv_emergency_trip');
      if (liveLine && typeof map !== 'undefined' && map) { map.removeLayer(liveLine); liveLine = null; }
      const endTs = Date.now();
      if (ramPoints.length >= 2) {
        const finalPts = simplifyDPIterative(ramPoints, 0.000045 ** 2);
        const tripObj = { id: activeTripId, endId: endTs, date: activeDateStr, km: (tripMeters / 1000).toFixed(2), startStreet, endStreet, altRange: minAlt !== null ? { min: minAlt, max: maxAlt } : null, points: finalPts, completed: true };
        await dbPut('trips', tripObj);
        askTripLabelModal(tripObj);
      } else {
        await dbDel('trips', activeTripId);
        if (typeof speakText === 'function') speakText('Recorrido muy corto descartado');
      }
      ramPoints = []; activeTripId = null; smoothLat = null; smoothLon = null; prevRawPt = null;
    }
  };
  const btnAllPois = document.getElementById('tp-btn-all-pois');
  const chkShowPoiLbls = document.getElementById('chk-show-poi-lbls');
  const poiMarkersMap = new Map();
  const poiLayerGroup = typeof L !== 'undefined' ? L.layerGroup() : null;
  if (poiLayerGroup) poiLayerGroup._tpUserTrip = true;

  function setPoiLabelsVisibility(show) {
    poiLabelsVisible = show;
    localStorage.setItem('rv_poi_labels_on', String(poiLabelsVisible));
    document.body.classList.toggle('tp-hide-poi-labels', !poiLabelsVisible);
    if (chkShowPoiLbls) chkShowPoiLbls.checked = poiLabelsVisible;
    if (poisVisible) {
      poiMarkersMap.forEach(m => {
        if (poiLabelsVisible) m.openTooltip();
        else m.closeTooltip();
      });
    }
  }
  setPoiLabelsVisibility(poiLabelsVisible);
  if (chkShowPoiLbls) chkShowPoiLbls.onchange = () => setPoiLabelsVisibility(chkShowPoiLbls.checked);

  function setPoisVisibility(show, announce) {
    poisVisible = show;
    localStorage.setItem('rv_pois_visible', String(poisVisible));
    if (btnAllPois) { btnAllPois.classList.toggle('tp-toggle-on', poisVisible); btnAllPois.classList.toggle('tp-toggle-off', !poisVisible); }
    whenMapReady(() => {
      if (!poiLayerGroup) return;
      if (poisVisible) {
        if (!map.hasLayer(poiLayerGroup)) poiLayerGroup.addTo(map);
        setPoiLabelsVisibility(poiLabelsVisible);
      } else if (map.hasLayer(poiLayerGroup)) {
        map.removeLayer(poiLayerGroup);
      }
    });
    if (announce && typeof speakText === 'function') speakText(poisVisible ? 'POIs visibles' : 'POIs ocultos');
  }
  if (btnAllPois) {
    btnAllPois.onclick = () => {
      setFreeExploration(true);
      setPoisVisibility(!poisVisible, true);
    };
  }
  setPoisVisibility(poisVisible, false);

  function renderPoiMarker(poi) {
    whenMapReady(() => {
      if (!poiLayerGroup) return;
      if (poiMarkersMap.has(poi.id)) poiLayerGroup.removeLayer(poiMarkersMap.get(poi.id));
      const pinEl = document.createElement('div');
      pinEl.className = 'poi-pin';
      const icon = L.divIcon({ className: '', html: pinEl, iconSize: new L.Point(22, 22), iconAnchor: new L.Point(11, 22) });
      const onlyLbl = stripLeadingStamp(poi.label) || 'AUTO';
      const m = L.marker([poi.lat, poi.lon], { icon })
        .bindPopup('📍 ' + escHtml(onlyLbl))
        .bindTooltip(escHtml(onlyLbl), { permanent: true, direction: 'top', offset: [0, -24], interactive: false, className: 'poi-map-lbl' });
      m._tpUserTrip = true; m.addTo(poiLayerGroup); poiMarkersMap.set(poi.id, m);
      if (poisVisible && poiLabelsVisible) m.openTooltip();
      else m.closeTooltip();
    });
  }
  dbGetAll('pois').then(pois => pois.forEach(renderPoiMarker)).catch(() => {});

  const poiModal = document.getElementById('poi-modal');
  const poiInput = document.getElementById('poi-input');
  const btnSavePoi = document.getElementById('btn-save-poi');
  let pendingPoi = null;

  document.getElementById('tp-btn-poi').onclick = () => {
    const c = getCurCoords();
    if (!c) { if (typeof speakText === 'function') speakText('Esperando señal GPS'); return; }
    const nowId = Date.now();
    const nowStr = formatPoiStampLabel(nowId, '', false);
    const altVal = typeof window._tpCurrentAlt === 'number' ? window._tpCurrentAlt : null;
    pendingPoi = { id: nowId, lat: Number(c.lat.toFixed(6)), lon: Number(c.lon.toFixed(6)), alt: altVal, date: nowStr, street: '' };
    document.getElementById('poi-meta').textContent = altVal !== null ? `${nowStr} • ⛰️ ${altVal} m` : nowStr;
    poiInput.value = 'AUTO'; btnSavePoi.disabled = false; poiModal.classList.add('open');
    setTimeout(() => { poiInput.focus(); poiInput.select(); }, 80);
  };
  document.getElementById('btn-close-poi').onclick = () => { poiModal.classList.remove('open'); pendingPoi = null; };
  btnSavePoi.onclick = async () => {
    if (!pendingPoi || btnSavePoi.disabled) return;
    btnSavePoi.disabled = true;
    const item = pendingPoi; pendingPoi = null;
    item.label = (poiInput.value || 'AUTO').trim() || 'AUTO';
    await dbPut('pois', item);
    if (!poisVisible) setPoisVisibility(true, false);
    renderPoiMarker(item); poiModal.classList.remove('open');
    if (typeof speakText === 'function') speakText('Punto ' + item.label + ' guardado');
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
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    });
  }

  async function exportTripDirect(trip) {
    const filePrefix = formatTripHeader(trip, true);
    const docTitle = formatTripHeader(trip, false);
    const kmlCoords = trip.points.map(p => p[1] + ',' + p[0] + ',' + (typeof p[3] === 'number' ? p[3] : 0)).join('\n');
    const kml = '<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>' + escHtml(docTitle) + '</name><Placemark><name>' + escHtml(docTitle) + ' (' + trip.km + ' km)</name><LineString><altitudeMode>absolute</altitudeMode><coordinates>' + kmlCoords + '</coordinates></LineString></Placemark></Document></kml>';
    const gpxPts = trip.points.map(p => '<trkpt lat="' + p[0] + '" lon="' + p[1] + '">' + (typeof p[3] === 'number' ? '<ele>' + p[3] + '</ele>' : '') + '<time>' + new Date(p[2] || trip.id).toISOString() + '</time></trkpt>').join('');
    const gpx = '<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="RadarVial" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>' + escHtml(docTitle) + '</name><trkseg>' + gpxPts + '</trkseg></trk></gpx>';
    await shareFilesUniversal([
      new File([kml], filePrefix + '.kml', { type: 'application/vnd.google-earth.kml+xml' }),
      new File([gpx], filePrefix + '.gpx', { type: 'application/gpx+xml' })
    ], docTitle);
  }

  document.getElementById('btn-export-csv').onclick = async () => {
    const pois = await dbGetAll('pois');
    if (!pois.length) { if (typeof speakText === 'function') speakText('No hay puntos guardados'); return; }
    const escCsv = v => '"' + String(v).replace(/["<>{}|]/g, '').trim() + '"';
    const rows = ['Nombre_Completo,Etiqueta,Fecha_Hora,Latitud,Longitud,Altitud_m'];
    let minTs = Infinity, maxTs = -Infinity;
    pois.forEach(p => {
      const ts = parseValidTs(p.id, p.date) || Date.now();
      if (ts < minTs) minTs = ts;
      if (ts > maxTs) maxTs = ts;
      const fullTitle = formatPoiStampLabel(p, null, false);
      const stampOnly = formatPoiStampLabel(ts, '', false);
      rows.push([escCsv(fullTitle), escCsv(stripLeadingStamp(p.label) || 'AUTO'), escCsv(stampOnly), p.lat, p.lon, typeof p.alt === 'number' ? p.alt : ''].join(','));
    });
    const fileStamp = formatRangeStampLabel(minTs, maxTs, 'POIs', true);
    const docTitle = formatRangeStampLabel(minTs, maxTs, 'POIs', false);
    await shareFilesUniversal([new File([rows.join('\n')], fileStamp + '.csv', { type: 'text/csv;charset=utf-8' })], docTitle);
  };

  const modal = document.getElementById('trips-modal'), listEl = document.getElementById('tp-list'), toolbarEl = document.getElementById('tp-toolbar');
  const tabTrips = document.getElementById('tab-trips'), tabPois = document.getElementById('tab-pois'), tabMaps = document.getElementById('tab-maps');

  function centerAndHold(latlngs) {
    modal.classList.remove('open'); setFreeExploration(true);
    whenMapReady(() => {
      map.invalidateSize();
      if (latlngs.length === 1) map.setView(latlngs[0], 17, { _tpForce: true });
      else {
        const b = L.latLngBounds(latlngs);
        map.setView(b.getCenter(), Math.min(16, map.getBoundsZoom(b, false, new L.Point(160, 160))), { _tpForce: true });
      }
    });
  }

  function makeBtn(txt, bg, act) {
    const b = document.createElement('button');
    b.className = 't-btn'; b.style.background = bg; b.textContent = txt; b.dataset.act = act;
    return b;
  }

  function setActiveTab(tab) {
    [tabTrips, tabPois, tabMaps].forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    toolbarEl.style.display = tab === tabPois ? 'flex' : 'none';
  }

  const itemsCacheMap = new Map();
  let currentListMode = 'trips';

  listEl.onclick = async e => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const card = btn.closest('.trip-card');
    if (!card || card.dataset.busy === '1') return;
    const id = Number(card.dataset.id);
    const item = itemsCacheMap.get(id);
    if (!item) return;
    const act = btn.dataset.act;
    if (currentListMode === 'trips') {
      if (act === 'focus') {
        const chk = card.querySelector('input[type="checkbox"]');
        if (chk && !chk.checked) {
          chk.checked = true; toggleTripOnMap(item, true);
          const allChks = Array.from(listEl.querySelectorAll('input[type="checkbox"]'));
          syncAllTripsBtnVisual(allChks.length > 0 && allChks.every(c => c.checked));
        }
        const pts = item.points.map(p => [Number(p[0]), Number(p[1])]);
        if (pts.length >= 2) centerAndHold(pts);
      } else if (act === 'share') {
        exportTripDirect(item);
      } else if (act === 'del') {
        card.dataset.busy = '1'; toggleTripOnMap(item, false); await dbDel('trips', id);
        itemsCacheMap.delete(id); card.remove();
        const remChks = Array.from(listEl.querySelectorAll('input[type="checkbox"]'));
        syncAllTripsBtnVisual(remChks.length > 0 && remChks.every(c => c.checked));
        if (!remChks.length) listEl.textContent = 'No hay recorridos grabados.';
      }
    } else if (currentListMode === 'pois') {
      if (act === 'focus') {
        if (!poisVisible) setPoisVisibility(true, false);
        centerAndHold([[item.lat, item.lon]]);
        if (poiMarkersMap.has(id)) poiMarkersMap.get(id).openPopup();
      } else if (act === 'maps') {
        window.open('https://www.google.com/maps/dir/?api=1&destination=' + item.lat + ',' + item.lon, '_blank');
      } else if (act === 'del') {
        card.dataset.busy = '1'; await dbDel('pois', id);
        if (poiMarkersMap.has(id) && poiLayerGroup) { poiLayerGroup.removeLayer(poiMarkersMap.get(id)); poiMarkersMap.delete(id); }
        itemsCacheMap.delete(id); card.remove();
        if (!listEl.children.length) listEl.textContent = 'No hay POIs guardados.';
      }
    }
  };

  async function renderTripsTab() {
    currentListMode = 'trips'; setActiveTab(tabTrips); itemsCacheMap.clear();
    const trips = await dbGetAll('trips');
    const finished = trips.filter(t => t.completed !== false);
    if (!finished.length) { listEl.textContent = 'No hay recorridos grabados.'; return; }
    listEl.textContent = '';
    const frag = document.createDocumentFragment();
    finished.forEach(t => {
      itemsCacheMap.set(Number(t.id), t);
      const card = document.createElement('div'); card.className = 'trip-card'; card.dataset.id = t.id;
      const top = document.createElement('div'); top.className = 'trip-top';
      const lbl = document.createElement('label'); lbl.className = 'chk-wrap';
      const chk = document.createElement('input'); chk.type = 'checkbox'; chk.checked = visibleTripIds.has(t.id);
      chk.onchange = () => {
        toggleTripOnMap(t, chk.checked);
        const allChks = Array.from(listEl.querySelectorAll('input[type="checkbox"]'));
        syncAllTripsBtnVisual(allChks.length > 0 && allChks.every(c => c.checked));
      };
      const spDate = document.createElement('span'); spDate.className = 'trip-date';
      spDate.textContent = formatTripHeader(t, false);
      lbl.append(chk, spDate);
      const altStr = t.altRange ? ` • ⛰️ ${t.altRange.min}-${t.altRange.max}m` : '';
      const spKm = document.createElement('span'); spKm.className = 'trip-km'; spKm.textContent = t.km + ' km' + altStr;
      top.append(lbl, spKm);
      const btns = document.createElement('div'); btns.className = 'trip-btns';
      const bFocus = makeBtn('🎯 Enfocar', '#2563eb', 'focus');
      const bShare = makeBtn('📤 Enviar', '#16a34a', 'share');
      const bDel = makeBtn('🗑', '#dc2626', 'del'); bDel.style.flex = '0 0 40px';
      btns.append(bFocus, bShare, bDel); card.append(top, btns); frag.appendChild(card);
    });
    listEl.appendChild(frag);
  }

  async function renderPoisTab() {
    currentListMode = 'pois'; setActiveTab(tabPois); itemsCacheMap.clear();
    if (chkShowPoiLbls) chkShowPoiLbls.checked = poiLabelsVisible;
    const pois = await dbGetAll('pois');
    if (!pois.length) { listEl.textContent = 'No hay POIs guardados.'; return; }
    listEl.textContent = '';
    const frag = document.createDocumentFragment();
    pois.forEach(p => {
      itemsCacheMap.set(Number(p.id), p);
      const card = document.createElement('div'); card.className = 'trip-card'; card.dataset.id = p.id;
      const top = document.createElement('div'); top.className = 'trip-top';
      const spLbl = document.createElement('span'); spLbl.className = 'trip-date';
      spLbl.textContent = '📍 ' + formatPoiStampLabel(p, null, false);
      const spDate = document.createElement('span'); spDate.className = 'trip-km';
      spDate.textContent = typeof p.alt === 'number' ? '⛰️ ' + p.alt + 'm' : '';
      top.append(spLbl, spDate);
      const btns = document.createElement('div'); btns.className = 'trip-btns';
      const bFocus = makeBtn('🎯 Ver mapa', '#2563eb', 'focus');
      const bMaps = makeBtn('Ir (Maps)', '#0d9488', 'maps');
      const bDel = makeBtn('🗑', '#dc2626', 'del'); bDel.style.flex = '0 0 40px';
      btns.append(bFocus, bMaps, bDel); card.append(top, btns); frag.appendChild(card);
    });
    listEl.appendChild(frag);
  }

  let ambaDownloading = false;
  async function downloadAmbaTiles(statusEl) {
    if (ambaDownloading) return;
    ambaDownloading = true;
    let baseUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    if (typeof map !== 'undefined' && map) {
      map.eachLayer(l => { if (l._url && l._url.includes('{z}') && l._url.includes('{x}')) baseUrl = l._url; });
    }
    const lon2x = (lon, z) => Math.floor((lon + 180) / 360 * Math.pow(2, z));
    const lat2y = (lat, z) => Math.floor((1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * Math.pow(2, z));
    const queue = [];
    for (let z = 11; z <= 14; z++) {
      for (let x = lon2x(-58.95, z); x <= lon2x(-57.90, z); x++) {
        for (let y = lat2y(-34.35, z); y <= lat2y(-34.98, z); y++) queue.push({ z, x, y });
      }
    }
    let done = 0, saved = 0;
    const subs = ['a', 'b', 'c'];
    for (const t of queue) {
      if (!ambaDownloading) break;
      const key = `${t.z}/${t.x}/${t.y}`;
      const ex = await dbGet('tiles', key);
      if (!ex) {
        const u = baseUrl.replace('{s}', subs[(t.x + t.y) % 3]).replace('{z}', t.z).replace('{x}', t.x).replace('{y}', t.y);
        try {
          const r = await fetch(u, { mode: 'cors' });
          if (r.ok) { const blob = await r.blob(); await dbPut('tiles', { key, blob, zone: 'amba', size: blob.size, ts: Date.now() }); saved++; }
        } catch (e) {}
        await new Promise(r => setTimeout(r, 220));
      }
      done++;
      if ((done % 15 === 0 || done === queue.length) && document.body.contains(statusEl)) {
        statusEl.textContent = `Descargando AMBA: ${Math.round((done / queue.length) * 100)}% (${saved} nuevos)`;
      }
    }
    ambaDownloading = false;
    if (document.body.contains(statusEl)) statusEl.textContent = `AMBA listo (${done} cuadrantes verificados).`;
  }

  async function renderMapsTab() {
    currentListMode = 'maps'; setActiveTab(tabMaps); listEl.textContent = '';
    const db = await getDB();
    const tx = db.transaction('tiles', 'readonly');
    const allTiles = await new Promise(res => { const r = tx.objectStore('tiles').getAll(); r.onsuccess = () => res(r.result || []); });
    let ambaBytes = 0, ambaCnt = 0, roamBytes = 0, roamCnt = 0;
    allTiles.forEach(t => {
      if (t.zone === 'amba') { ambaCnt++; ambaBytes += (t.size || 15000); }
      else { roamCnt++; roamBytes += (t.size || 15000); }
    });
    const card = document.createElement('div'); card.className = 'trip-card';
    const top = document.createElement('div'); top.className = 'trip-top';
    const titleSpan = document.createElement('span'); titleSpan.className = 'trip-date';
    titleSpan.textContent = '🗺️ Almacenamiento Offline';
    top.appendChild(titleSpan);
    const routeDiv = document.createElement('div'); routeDiv.className = 'trip-route';
    const line1 = document.createElement('div'); line1.textContent = `• CABA + GBA (Fijo): ${ambaCnt} cuadrantes (${(ambaBytes / 1048576).toFixed(1)} MB)`;
    const line2 = document.createElement('div'); line2.textContent = `• Viajes (Calafate/Córdoba/Otros): ${roamCnt} cuadrantes (${(roamBytes / 1048576).toFixed(1)} MB)`;
    routeDiv.append(line1, line2);
    const progEl = document.createElement('div'); progEl.id = 'amba-prog'; progEl.style.cssText = 'font-size:12px;color:#38bdf8;margin-bottom:8px;';
    const btns = document.createElement('div'); btns.className = 'trip-btns';
    const bDl = document.createElement('button'); bDl.className = 't-btn'; bDl.style.background = '#0284c7'; bDl.textContent = '📥 Descargar AMBA'; bDl.onclick = () => downloadAmbaTiles(progEl);
    const bClean = document.createElement('button'); bClean.className = 't-btn'; bClean.style.background = '#dc2626'; bClean.textContent = '🧹 Vaciar Viajes';
    bClean.onclick = async () => {
      const wtx = db.transaction('tiles', 'readwrite');
      const req = wtx.objectStore('tiles').index('by_zone').openCursor('roaming');
      req.onsuccess = e => { const c = e.target.result; if (c) { c.delete(); c.continue(); } };
      wtx.oncomplete = () => renderMapsTab();
    };
    btns.append(bDl, bClean); card.append(top, routeDiv, progEl, btns); listEl.appendChild(card);
  }

  document.getElementById('tp-btn-trips').onclick = () => { modal.classList.add('open'); renderTripsTab(); };
  tabTrips.onclick = renderTripsTab;
  tabPois.onclick = renderPoisTab;
  tabMaps.onclick = renderMapsTab;
  document.getElementById('btn-close-modal').onclick = () => { ambaDownloading = false; modal.classList.remove('open'); };
})();

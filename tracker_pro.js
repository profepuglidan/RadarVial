/* tracker_pro.js v11.0 - Formato AAAA-MM-DD HHMM HHMM Etiqueta, sin calles en lista y exportacion directa */
(function () {
  if (window._trackerProLoaded) return;
  window._trackerProLoaded = true;

  const MALVINAS_ICON = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCABAAFsDASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAAAwUEBgcCAQD/xAA1EAACAQIFAgQEBAUFAAAAAAABAgMEEQAFEiExBkETIlFhFDJxgQcjkaEVJbHR4TNCUmLB/8QAGQEAAwEBAQAAAAAAAAAAAAAAAQMEAgUA/8QAIxEAAQQBBAIDAQAAAAAAAAAAAQACAyERBBIiMRNBUZHR8P/aAAwDAQACEQMRAD8AStPLFUIALA8Am1/phlBVk1Cxuugm3p+2FlVTR19N4EiAqTqtzhdVxHLUiRHneYvZQxLlh/xBINgP2xyQGvr2rTlt+lodKGYg329cM1jGktqAxT6OtqoaUxiVGmUAtZbab8evpjrLsyr2GqtEKIb3tISLi21yNz39sTmJyaHBWmQWiI18+hwqlNpGJuEAsP74A2axyVsVJGNc8guqLuW+n9uceyTgOVlQx3FxqUgkeuC1jgM4QJBOAihiSLGx+mJKOVUDn6YimRIIS7hbDv6YHTZrCXjLjRHJcB2G2x3GCSXdBe67TQsSpLN+uF1XVIl7seL4JWVtMNIWdGf0Xe31wprXVrlQtvXthYFrRXMlRqLMTe5/XAWlS+6gH6YiStsHUi3fEe5O+thihJR6GRRKNWDZpOrWVVDeu18J1q9Evhn5gLnbj6+mDVLy/Dl4Fikf/te37YzjkEcoCVOXOzx5xWNltZH/AKNTGzskyd9QAtfi6/fBzU1OSzvOaSeqMioyPCVkppEBuW0seSLbjffva2AJDVPlfxdHCad0mJWSBfEEcw3K3IsWsQfNzcYv/QzVDKYOtctqsspAoMeYBBFALjYOrA6STvceUe18dWJzCMGiP75UcjXA1YKqM2T1uaZElTJUUmYwxsZIoliY6bkFlBFmNjsODbk4GkGeUb+GsVe1PUEB4JI/iJCmoFtLs35Y9rnftjXM3bp/LK80jSVspS3iSLoIX76eMA64qum+l8voKidszqWrj+TFSqpYqOW44HH3w0P05J2uOR31+pZZMBYF9d/ioGcT09Dm0eXR1BQzJ4hFSQqIpO3mJ9v84bZLk0dHHVNUOsiVel3gZAVWQC2pT3uLfoMUqAU0OYpU51ls1VTVbO1RHCQ8sSm4TStiH0X+UWvY25xvvT3SGVTZHQzRVNTKskCMHKCMPtzoK+W/pgaZ0AkL9tIztm2Bm61muaVGW5WqRVdNajk1FpFQkRAC99gWN/XttiLQ5AKinDyVMiqxJRSm+m/lJv6ix4GNdrug8praaSGaarMcilGCsq3HcfLirH8OHZc2y6nzHMKKkuppp/E1sbr5hc7kEk3FwR7jh0hge7kyvpKYJWtp1/azXqDL/wCFOmh3kikXlhbzC1/64UByRcXt9cWDrfpet6djhp6jqkV8SaR8M9MRNpHBMgHyi/JO+KzDHJ4S2Y2tjl6lrA/gMBWwl23mclL6h4hUSJJXtTvIPLEqn8/fZAeL8bdxe2LPPQR5dlaTJJJVOIWlez6Y/MAI1FxcuCSWXiw5xVapY5oXWZQ6tsRifkBlqKZcugzWJI6VjIaOpuyqL3Vu2pBa+m5tfG9O1sg2ntCZxZyCadOdS53kEjHJqoxU1XLH8SngCbcMBqRSLaipI+n0xpHReVZHSdTV+e57mavmS1s5gkklZjLC6BbuLW332FvfjFRj6eoKmRKkyxEk21UkjRqwtuo0tbnfucR+rc8rMkkoIMnWkcMp1QykiyiwG4Nx6Y6LdJ4mF0pwAo3anyODYxavnWMPTIkqs1XPqeCjVNcsKqxLWFtK7cngAW5xmP8AF6rq7qKl+KENDGAIILys4p4QLiNlA+YnzMwN9gLWGE01ZndVSx0+YVompIzqZOWk3uC5tuFPAFvfFi6Ap5hNVy1CSFTpkickaHuPK2ns1u++3cbjEkMEU0u2L32qZJpI490nrpax0PT9NdNUfi1WY0lVmTeZ30klTbdVuN+++2I3TfXWXdO/yPPatVpacWpcz0EQSIbsVY76St9IvzbFM6mrcxoaA1dC9O0UZDOJQxuo5Fx68Xttiv13WGV1FDAK2glqKvVaWmSxaG1iTc2uPpzxi9+mji47sEfKjZPJJy25C3RPxE6VeZYos+y5y6F0InBB9vb74yrq/wDErNMwzdl6PzdDT6SsroPEijN/9hZQWOw4sBv64oGay5RLmFcHooooXS9JbypO2xs5tdCb8X7Ee2J2VSaEDSoFFvlHA++ObqJTGFbEzdaNXw5pm9R4/UGaVGYMr+LGkjaY42PcINr/ANMe207AiwwaprE8Pypb784WtMSxIVd/XEBc59uVOA3pL0FzYjbBajKY6pY3EhjmiOpGsLhuxBxFEx20gW9MToqm5sRbbGyCLaUKNFcw12bUOWS5XFCs8jSGValmESxg8iMKLhr39hfAaGhn1GarmkmlIAu7FrAcKL9ucMfHUjscSKeRHN2QY1JqJHgBxpBsTGnICS5l4hkRYWdJbgoyC5VuxGGeV9SwUNXV0davgZTVOyK1xopjazXsbAEi9hsCTgmY5fFURsLyRsRsyNYr7g4WR5fHFHonnkqWOxMhF7emGabVeGwsSwCSiu4aqvyR6mly8R1NAX8sNWW3UcGM76b83sRcAjbEOj8eVyktMsMcjEuzzGR334/fkk3wVKBKRQtDoS7X0yXKn9wbffE+ipioDTvGWB2Ci3/uBJqS4YzXpeZCGnK+p8qpYIiixqFLatPIB9gcdzSKLIDx64M7qDcHjCutbzFuD6YmBLjkpxGBSLLMdItqbATO9/lv72x9ExMQLEA848M8d9go+3+cMIqlhf/Z";

  const style = document.createElement('style');
  style.textContent = [
    '#street-name, #street-bar, .street-header, [id*="street"] { display:none !important; visibility:hidden !important; height:0 !important; overflow:hidden !important; }',
    '#bottom-card { display:flex !important; visibility:visible !important; opacity:1 !important; flex-direction:column !important; justify-content:flex-end !important; padding:8px 10px 10px 10px !important; gap:7px !important; min-height:0 !important; height:auto !important; }',
    '#limit-sign { width:146px !important; height:146px !important; border-width:13px !important; top:12px !important; left:12px !important; }',
    '#limit-number { font-size:66px !important; letter-spacing:-3px !important; }',
    '@media (orientation: landscape) { #limit-sign { width:116px !important; height:116px !important; border-width:11px !important; } #limit-number { font-size:52px !important; } #bottom-card { padding:6px 10px 8px 10px !important; gap:5px !important; } .tp-action-btn { height:34px !important; } #tp-malvinas-img { width:64px !important; height:42px !important; } }',
    'body.tp-hide-limit-sign #limit-sign { display:none !important; visibility:hidden !important; }',
    '#radar-alert { left:168px !important; top:12px !important; transition:left 0.18s ease; }',
    'body.tp-hide-limit-sign #radar-alert { left:12px !important; top:12px !important; }',
    '#tp-top-circles { position:fixed; top:12px; right:12px; z-index:1060; display:flex; flex-direction:row; align-items:center; gap:4px; }',
    '.tp-circle-btn { width:38px; height:38px; border-radius:50%; border:2px solid rgba(255,255,255,0.28); font-size:15px; display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 4px 12px rgba(0,0,0,0.65); padding:0; flex-shrink:0; box-sizing:border-box; }',
    '@media (max-width: 410px) { .tp-circle-btn { width:33px !important; height:33px !important; font-size:13px !important; } #tp-top-circles { gap:3px !important; right:8px !important; } }',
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
    '#speed-val { font-size:clamp(34px, 9vw, 48px) !important; font-variant-numeric:tabular-nums; line-height:1.05 !important; }',
    '#odo-val { font-size:clamp(30px, 8.5vw, 44px) !important; font-variant-numeric:tabular-nums; line-height:1.05 !important; }',
    '#reset-odo-btn { display:none !important; }',
    '#tp-btn-bar { display:grid; grid-template-columns:repeat(4, 1fr); gap:6px; width:100%; }',
    '.tp-action-btn { height:40px; border-radius:12px; border:1px solid rgba(255,255,255,0.2); background:#1e293b; color:#f8fafc; font-size:clamp(11px, 3.1vw, 13px); font-weight:800; display:flex; align-items:center; justify-content:center; gap:4px; cursor:pointer; white-space:nowrap; overflow:hidden; padding:0 4px; }',
    '.tp-action-btn:active { transform:scale(0.95); }',
    '#tp-btn-poi { background:#0f766e; border-color:#5eead4; }',
    '#tp-btn-rec.armed { background:#d97706; border-color:#fde047; animation:pulseRec 1.4s infinite; }',
    '#tp-btn-rec.recording { background:#dc2626; border-color:#fca5a5; animation:pulseRec 1.4s infinite; }',
    '#tp-btn-reset.confirm { background:#dc2626; border-color:#facc15; }',
    '.rec-dot { width:8px; height:8px; border-radius:50%; background:#94a3b8; flex-shrink:0; }',
    '#tp-btn-rec.armed .rec-dot, #tp-btn-rec.recording .rec-dot { background:#fff; }',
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
    '.trip-km { font-size:13px; font-weight:800; color:#f8fafc; white-space:nowrap; }',
    '.trip-route { font-size:13px; color:#cbd5e1; margin-bottom:8px; }',
    '.trip-btns { display:flex; gap:6px; align-items:center; }',
    '.t-btn { flex:1; padding:8px 6px; border-radius:8px; border:none; font-size:12px; font-weight:700; color:#fff; cursor:pointer; }',
    '.chk-wrap { display:flex; align-items:center; gap:6px; font-size:12px; font-weight:700; color:#e2e8f0; cursor:pointer; user-select:none; }',
    '.chk-wrap input { width:18px; height:18px; accent-color:#38bdf8; }',
    '#poi-input, #trip-lbl-input { width:100%; padding:12px; border-radius:10px; border:1px solid #38bdf8; background:#1e293b; color:#fff; font-size:16px; font-weight:700; margin:12px 0; user-select:text; box-sizing:border-box; }',
    '.poi-pin { width:22px; height:22px; background:#0d9488; border:3px solid #fff; border-radius:50% 50% 50% 0; transform:rotate(-45deg); box-shadow:0 2px 6px rgba(0,0,0,.6); }',
    '.leaflet-tooltip.poi-map-lbl { background:rgba(15,23,42,.92) !important; color:#f8fafc !important; border:1.5px solid #5eead4 !important; border-radius:6px !important; padding:2px 6px !important; font-size:11px !important; font-weight:800 !important; white-space:nowrap !important; box-shadow:0 2px 6px rgba(0,0,0,.75) !important; pointer-events:none !important; }',
    '.leaflet-tooltip.poi-map-lbl::before { display:none !important; }',
    'body.tp-hide-poi-labels .leaflet-tooltip.poi-map-lbl { display:none !important; }',
    '#tp-btn-recenter { position:fixed; bottom:148px; right:14px; z-index:1050; background:#0284c7; border:2px solid #bae6fd; color:#fff; padding:9px 13px; border-radius:999px; font-size:13px; font-weight:800; display:none; align-items:center; gap:6px; box-shadow:0 6px 18px rgba(0,0,0,.65); cursor:pointer; }'
  ].join('\n');
  document.head.appendChild(style);

  let radarsEnabled = localStorage.getItem('rv_radars_on') !== 'false';
  let limitSignEnabled = localStorage.getItem('rv_limit_sign_on') !== 'false';
  let telemetryEnabled = localStorage.getItem('rv_telemetry_on') === 'true';
  let allTripsShown = localStorage.getItem('rv_all_trips_on') === 'true';
  let poisVisible = localStorage.getItem('rv_pois_visible') !== 'false';
  let poiLabelsVisible = localStorage.getItem('rv_poi_labels_on') !== 'false';
  let _tpLastLat = null, _tpLastLon = null;
  window._tpCurrentStreet = '';
  window._tpCurrentAlt = null;

  function pad2(n) { return String(n).padStart(2, '0'); }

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
    if (poiOrTs && typeof poiOrTs === 'object') {
      ts = parseValidTs(poiOrTs.id, poiOrTs.date);
      rawLbl = (poiOrTs.label || '').trim();
    } else {
      ts = parseValidTs(poiOrTs, null) || Date.now();
      rawLbl = (labelOpt || '').trim();
    }
    const d = new Date(ts || Date.now());
    const stamp = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}${pad2(d.getMinutes())}`;
    const cleanLbl = rawLbl.replace(/^\d{4}-\d{2}-\d{2}\s+\d{4}(?:\s+\d{4})?\s*/, '').trim();
    const out = cleanLbl ? `${stamp} ${cleanLbl}` : stamp;
    return forFilename ? out.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim() : out;
  }

  function formatRangeStampLabel(startTs, endTs, label, forFilename) {
    const d1 = new Date(startTs || Date.now());
    const d2 = new Date(endTs || startTs || Date.now());
    const datePart = `${d1.getFullYear()}-${pad2(d1.getMonth() + 1)}-${pad2(d1.getDate())}`;
    const hStart = `${pad2(d1.getHours())}${pad2(d1.getMinutes())}`;
    const hEnd = `${pad2(d2.getHours())}${pad2(d2.getMinutes())}`;
    const cleanLbl = String(label || '').replace(/^\d{4}-\d{2}-\d{2}\s+\d{4}(?:\s+\d{4})?\s*/, '').trim();
    const out = cleanLbl ? `${datePart} ${hStart} ${hEnd} ${cleanLbl}` : `${datePart} ${hStart} ${hEnd}`;
    return forFilename ? out.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim() : out;
  }

  function formatTripHeader(trip, forFilename) {
    const startTs = parseValidTs(trip.id, trip.date) || Date.now();
    let endTs = parseValidTs(trip.endId, null);
    if (!endTs && Array.isArray(trip.points) && trip.points.length > 0) {
      const lastPt = trip.points[trip.points.length - 1];
      endTs = parseValidTs(lastPt[2], null);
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
    colSpeed.style.display = 'flex'; colSpeed.style.borderRight = 'none';
    colOdo.style.display = 'flex'; colOdo.style.borderLeft = 'none';
    metricsRow.appendChild(colSpeed); metricsRow.appendChild(centerBadge); metricsRow.appendChild(colOdo);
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
    if (!topCircles) return;
    const nativeBtns = Array.from(document.querySelectorAll('button')).filter(b => {
      if (b.closest('#tp-top-circles') || b.closest('#bottom-card') || b.closest('.tp-modal') || b.style.display === 'none') return false;
      const r = b.getBoundingClientRect();
      return r.top >= 0 && r.top <= 70 && r.width >= 30 && r.width <= 60 && Math.abs(r.width - r.height) <= 10;
    });
    if (nativeBtns.length > 0) {
      nativeBtns.sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
      if (nativeBtns.length >= 4) {
        const panelBtn = nativeBtns[nativeBtns.length - 1];
        panelBtn.style.setProperty('display', 'none', 'important');
        nativeBtns.pop();
      }
      const isSmall = window.innerWidth <= 410;
      const firstRect = nativeBtns[0].getBoundingClientRect();
      const targetTop = Math.round(firstRect.top) + 'px';
      const targetH = isSmall ? '33px' : Math.round(firstRect.height) + 'px';
      const targetW = isSmall ? '33px' : Math.round(firstRect.width) + 'px';
      const parentBar = nativeBtns[0].parentElement;
      if (parentBar && getComputedStyle(parentBar).display.includes('flex')) {
        if (isSmall) parentBar.style.gap = '3px';
        Array.from(topCircles.children).forEach(btn => {
          btn.style.width = targetW; btn.style.height = targetH;
          parentBar.insertBefore(btn, nativeBtns[0]);
        });
        topCircles.remove();
      } else {
        topCircles.style.top = targetTop;
        topCircles.style.right = Math.round(window.innerWidth - firstRect.left + 4) + 'px';
        Array.from(topCircles.children).forEach(btn => { btn.style.width = targetW; btn.style.height = targetH; });
      }
      if (telBox) telBox.style.top = (Math.round(firstRect.bottom) + 8) + 'px';
      topAligned = true;
    }
  }
  setTimeout(hidePanelToggleAndAlignTop, 180);
  setTimeout(hidePanelToggleAndAlignTop, 800);
  const btnLimit = document.getElementById('tp-btn-limit');
  function syncLimitSignState() {
    if (btnLimit) {
      btnLimit.classList.toggle('tp-toggle-on', limitSignEnabled);
      btnLimit.classList.toggle('tp-toggle-off', !limitSignEnabled);
    }
    document.body.classList.toggle('tp-hide-limit-sign', !limitSignEnabled);
    const ls = document.getElementById('limit-sign');
    if (ls && !limitSignEnabled) ls.style.setProperty('display', 'none', 'important');
    else if (ls && limitSignEnabled && ls.style.display === 'none') ls.style.removeProperty('display');
  }
  if (btnLimit) {
    btnLimit.onclick = () => {
      limitSignEnabled = !limitSignEnabled;
      localStorage.setItem('rv_limit_sign_on', String(limitSignEnabled));
      syncLimitSignState();
    };
  }
  syncLimitSignState();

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
    if (btnTel) {
      btnTel.classList.toggle('tp-toggle-on', telemetryEnabled);
      btnTel.classList.toggle('tp-toggle-off', !telemetryEnabled);
    }
    if (telBox) telBox.style.display = telemetryEnabled ? 'flex' : 'none';
    const c = getCurCoords();
    if (telemetryEnabled && c) updateTelemetryOverlay(c.lat, c.lon, window._tpCurrentAlt);
  }

  if (btnTel) {
    btnTel.onclick = () => {
      telemetryEnabled = !telemetryEnabled;
      localStorage.setItem('rv_telemetry_on', String(telemetryEnabled));
      syncTelemetryState();
    };
  }
  syncTelemetryState();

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
        const origReset = document.getElementById('reset-odo-btn');
        if (origReset) { try { origReset.click(); } catch (e) {} }
        const odoEl = document.getElementById('odo-val');
        if (odoEl) odoEl.textContent = '0.0';
        localStorage.setItem('rv_odo_km', '0');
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
      tx.onerror = e => {
        if (e.target.error?.name === 'QuotaExceededError' && store === 'tiles') pruneRoamingTiles();
        rej(e.target.error);
      };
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
      req.onsuccess = () => res(req.result.sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0)));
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
  function escHtml(s) {
    return String(s).replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&#39;', '"': '&quot;' }[c]));
  }
  function isCoordInAmba(lat, lon) {
    return lat >= -35.05 && lat <= -34.30 && lon >= -59.05 && lon <= -57.85;
  }

  let pruningLock = false;
  async function pruneRoamingTiles() {
    if (pruningLock) return;
    pruningLock = true;
    try {
      const db = await getDB();
      const tx = db.transaction('tiles', 'readwrite');
      const idx = tx.objectStore('tiles').index('by_zone');
      const req = idx.getAll('roaming');
      req.onsuccess = () => {
        const items = req.result || [];
        let totalBytes = items.reduce((acc, it) => acc + (it.size || 15000), 0);
        if (totalBytes <= 60 * 1024 * 1024) return;
        items.sort((a, b) => (a.ts || 0) - (b.ts || 0));
        for (const it of items) {
          if (totalBytes <= 45 * 1024 * 1024) break;
          tx.objectStore('tiles').delete(it.key);
          totalBytes -= (it.size || 15000);
        }
      };
      tx.oncomplete = () => { pruningLock = false; };
      tx.onerror = () => { pruningLock = false; };
    } catch (e) { pruningLock = false; }
  }

  whenMapReady(() => {
    if (L.TileLayer && !L.TileLayer.prototype._tpOfflinePatched) {
      L.TileLayer.prototype._tpOfflinePatched = true;
      L.TileLayer.prototype.createTile = function (coords, done) {
        const url = this.getTileUrl(coords);
        const tile = document.createElement('img');
        tile.alt = '';
        tile.setAttribute('role', 'presentation');
        if (this.options.crossOrigin || this.options.crossOrigin === '') tile.crossOrigin = this.options.crossOrigin === true ? '' : this.options.crossOrigin;
        const tileKey = `${coords.z}/${coords.x}/${coords.y}`;
        dbGet('tiles', tileKey).then(rec => {
          if (rec && rec.blob) {
            const objUrl = URL.createObjectURL(rec.blob);
            tile.onload = () => { URL.revokeObjectURL(objUrl); done(null, tile); };
            tile.onerror = () => { URL.revokeObjectURL(objUrl); done(new Error('TileBlobError'), tile); };
            tile.src = objUrl;
          } else {
            fetch(url, { mode: 'cors' }).then(r => r.ok ? r.blob() : Promise.reject()).then(blob => {
              const n = Math.pow(2, coords.z);
              const lon = (coords.x / n) * 360 - 180;
              const latRad = Math.atan(Math.sinh(Math.PI * (1 - 2 * coords.y / n)));
              const lat = latRad * 180 / Math.PI;
              const zone = isCoordInAmba(lat, lon) ? 'amba' : 'roaming';
              dbPut('tiles', { key: tileKey, blob, zone, size: blob.size, ts: Date.now() }).then(() => {
                if (zone === 'roaming' && Math.random() < 0.05) pruneRoamingTiles();
              }).catch(() => {});
              const objUrl = URL.createObjectURL(blob);
              tile.onload = () => { URL.revokeObjectURL(objUrl); done(null, tile); };
              tile.onerror = () => { URL.revokeObjectURL(objUrl); done(new Error('TileImgError'), tile); };
              tile.src = objUrl;
            }).catch(e => done(e, tile));
          }
        });
        return tile;
      };
    }
  });

  let userCustomZoom = null;
  let hiddenRadarLayers = [];
  const btnRecenter = document.getElementById('tp-btn-recenter');
  const btnRad = document.getElementById('tp-btn-rad');

  function isRadarLeafletLayer(layer) {
    if (!layer || layer._tpUserTrip) return false;
    const html = String(layer.options?.icon?.options?.html || '').toLowerCase();
    const cls = String(layer.options?.icon?.options?.className || '').toLowerCase();
    const pop = String(layer._popup?.getContent?.() || '').toLowerCase();
    const col = String(layer.options?.color || layer.options?.fillColor || '').toLowerCase();
    return html.includes('radar') || html.includes('cam') || html.includes('📷') || html.includes('📡') ||
      cls.includes('radar') || pop.includes('radar') || pop.includes('cámara') || pop.includes('fotocontrol') ||
      (typeof L !== 'undefined' && layer instanceof L.Circle && (col === '#ef4444' || col === 'red' || col === '#dc2626'));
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
        hiddenRadarLayers.forEach(l => { if (!map.hasLayer(l)) l.addTo(map); });
        hiddenRadarLayers = [];
      }
    }
    document.querySelectorAll('[class*="radar"], [id*="radar"]').forEach(el => {
      if (el.id === 'tp-btn-rad' || el.closest('#tp-top-circles')) return;
      el.style.visibility = radarsEnabled ? 'visible' : 'hidden';
      if (!radarsEnabled && el.id === 'radar-alert') el.style.display = 'none';
    });
  }

  function installRuntimeInterceptors() {
    if (typeof window.speakText === 'function' && !window._tpSpeakPatched) {
      window._tpSpeakPatched = true;
      const origSpeak = window.speakText;
      window.speakText = function (txt) {
        if (!radarsEnabled && /radar|cámara|camara|fotocontrol|velocidad máxima|precaución/i.test(String(txt || ''))) return;
        return origSpeak.apply(this, arguments);
      };
    }
    if (typeof window.applySpeedLimit === 'function' && !window._tpLimitPatched) {
      window._tpLimitPatched = true;
      const origApply = window.applySpeedLimit;
      window.applySpeedLimit = function () {
        const res = origApply.apply(this, arguments);
        syncLimitSignState();
        return res;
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
        return origAddLayer(layer);
      };
    }
  }
  installRuntimeInterceptors();
  setTimeout(installRuntimeInterceptors, 800);

  if (btnRad) {
    btnRad.onclick = () => {
      radarsEnabled = !radarsEnabled;
      localStorage.setItem('rv_radars_on', String(radarsEnabled));
      syncRadarState();
    };
  }
  syncRadarState();

  function setFreeExploration(locked) {
    window._tpFocusLock = locked;
    if (btnRecenter) btnRecenter.style.display = locked ? 'flex' : 'none';
  }

  whenMapReady(() => {
    if (!map._tpViewPatched) {
      map._tpViewPatched = true;
      const origMapSetView = map.setView.bind(map);
      const origMapPanTo = map.panTo.bind(map);
      map.setView = function (center, zoom, opts) {
        if (window._tpFocusLock && !opts?._tpForce) return map;
        const targetZoom = (userCustomZoom !== null && !opts?._tpResetZoom) ? userCustomZoom : zoom;
        return origMapSetView(center, targetZoom, opts);
      };
      map.panTo = function (center, opts) {
        if (window._tpFocusLock && !opts?._tpForce) return map;
        return origMapPanTo(center, opts);
      };
      map.on('dragstart', () => setFreeExploration(true));
      map.on('zoomend', () => { if (!window._tpFocusLock) userCustomZoom = map.getZoom(); });

      const recenterNow = () => {
        userCustomZoom = null;
        setFreeExploration(false);
        const c = getCurCoords();
        if (c && typeof L !== 'undefined') origMapSetView(new L.LatLng(c.lat, c.lon), 16, { _tpResetZoom: true, _tpForce: true });
      };
      if (btnRecenter) btnRecenter.onclick = recenterNow;
      const colSpd = document.getElementById('col-speed');
      if (colSpd) colSpd.onclick = recenterNow;
      document.querySelectorAll('button').forEach(b => {
        if (!b.closest('#tp-top-circles') && !b.closest('#bottom-card') && !b.closest('.tp-modal')) {
          b.addEventListener('click', () => { userCustomZoom = null; setFreeExploration(false); });
        }
      });
    }
  });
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

  function isCoordInCaba(lat, lon) {
    return lat >= -34.706 && lat <= -34.526 && lon >= -58.532 && lon <= -58.335;
  }

  function computeUniversalLimit(tags, lat, lon) {
    const hw = tags.highway || '';
    if (isWayColectora(tags)) return { limit: 40, est: false };
    if (tags.maxspeed) {
      const m = parseInt(tags.maxspeed, 10);
      if (!isNaN(m) && m >= 20 && m <= 130) return { limit: m, est: false };
    }
    if ((tags['zone:maxspeed'] || '').includes('30') || hw === 'living_street') return { limit: 30, est: false };
    const inCaba = isCoordInCaba(lat, lon);
    const inAmba = isCoordInAmba(lat, lon);
    if (hw === 'motorway' || hw === 'motorway_link') return { limit: inAmba ? 100 : 120, est: true };
    if (hw === 'trunk' || hw === 'trunk_link') return { limit: inAmba ? 80 : 110, est: true };
    if (hw === 'primary' || hw === 'secondary' || hw === 'tertiary') return { limit: inCaba ? 50 : 60, est: true };
    return { limit: inCaba ? 30 : 40, est: true };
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

    if (wayCache.size > 1000) wayCache.clear();
    let info = wayCache.get(wId);
    if (!info) {
      const lim = computeUniversalLimit(best.way.tags || {}, lat, lon);
      info = { name: best.way.tags?.name || '', limit: lim.limit, est: lim.est };
      wayCache.set(wId, info);
    }
    window._tpCurrentStreet = info.name;
    if (typeof applySpeedLimit === 'function') applySpeedLimit(info.limit, info.est);
  }

  async function fetchWaysAround(qLat, qLon) {
    if (spatialCache.fetching || navigator.onLine === false) return;
    spatialCache.fetching = true;
    const q = `[out:json][timeout:4];way(around:420,${qLat.toFixed(5)},${qLon.toFixed(5)})["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service|motorway_link|trunk_link)$"];out geom;`;
    const endpoints = [
      'https://overpass-api.de/api/interpreter',
      'https://kumi.systems/api/interpreter'
    ];
    for (const url of endpoints) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 3500);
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
    _tpLastLat = lat;
    _tpLastLon = lon;
    updateTelemetryOverlay(lat, lon, window._tpCurrentAlt);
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

  let isRecording = false, isArmedRec = false, sessionId = null, startTimeStr = '', startStreet = '', endStreet = '';
  let ramPoints = [], tripMeters = 0, liveLine = null, lastCheckpointMs = 0, ptsSinceSave = 0, lastEmergSaveMs = 0;
  let altBuffer = [], smoothLat = null, smoothLon = null, lastRawSampleMs = 0;
  const activeTripLayers = new Map();
  const visibleTripIds = new Set(JSON.parse(localStorage.getItem('rv_vis_trips') || '[]'));
  const routeColors = ['#facc15', '#34d399', '#f472b6', '#a78bfa', '#fb923c', '#22d3ee'];
  const EMERGENCY_KEY = 'rv_emergency_trip';

  function updateAltitudeUI(rawAlt) {
    if (typeof rawAlt === 'number' && !isNaN(rawAlt)) {
      altBuffer.push(rawAlt);
      if (altBuffer.length > 5) altBuffer.shift();
      window._tpCurrentAlt = Math.round(altBuffer.reduce((a, b) => a + b, 0) / altBuffer.length);
    }
  }

  function calcMinMaxAlt(pts) {
    let minA = Infinity, maxA = -Infinity;
    for (const p of pts) {
      if (typeof p[3] === 'number' && !isNaN(p[3])) {
        if (p[3] < minA) minA = p[3];
        if (p[3] > maxA) maxA = p[3];
      }
    }
    return minA <= maxA ? { min: Math.round(minA), max: Math.round(maxA) } : null;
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
      const lat1 = pts[s][0], lon1 = pts[s][1];
      const lat2 = pts[e][0], lon2 = pts[e][1];
      const cosLat = Math.cos(((lat1 + lat2) * 0.5) * Math.PI / 180);
      const x1 = lon1 * cosLat, y1 = lat1, x2 = lon2 * cosLat, y2 = lat2;
      const dx = x2 - x1, dy = y2 - y1, len2 = dx * dx + dy * dy;
      for (let i = s + 1; i < e; i++) {
        const px = pts[i][1] * cosLat, py = pts[i][0];
        let t = len2 ? ((px - x1) * dx + (py - y1) * dy) / len2 : 0;
        t = Math.max(0, Math.min(1, t));
        const d = fastDistM(pts[i][0], pts[i][1], y1 + t * dy, (x1 + t * dx) / cosLat);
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
  const btnAllTrips = document.getElementById('tp-btn-all-trips');
  let tripsToggleSeq = 0;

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
      if (activeTripLayers.has(trip.id)) {
        map.removeLayer(activeTripLayers.get(trip.id));
        activeTripLayers.delete(trip.id);
      }
      if (show) {
        visibleTripIds.add(trip.id);
        const latlngs = trip.points.map(p => [Number(p[0]), Number(p[1])]);
        if (latlngs.length >= 2) {
          const col = routeColors[trip.id % routeColors.length];
          const headTxt = formatTripHeader(trip, false);
          const poly = L.polyline(latlngs, { color: col, weight: 6, opacity: 0.92, smoothFactor: 1.5 })
            .bindPopup(escHtml(headTxt) + ' (' + escHtml(trip.km) + ' km)');
          const cStart = L.circleMarker(latlngs[0], { radius: 6, color: '#fff', fillColor: '#22c55e', fillOpacity: 1 });
          const cEnd = L.circleMarker(latlngs[latlngs.length - 1], { radius: 6, color: '#fff', fillColor: '#ef4444', fillOpacity: 1 });
          poly._tpUserTrip = true; cStart._tpUserTrip = true; cEnd._tpUserTrip = true;
          const grp = L.layerGroup([poly, cStart, cEnd]);
          grp._tpUserTrip = true; grp.addTo(map);
          activeTripLayers.set(trip.id, grp);
        }
      } else {
        visibleTripIds.delete(trip.id);
      }
      localStorage.setItem('rv_vis_trips', JSON.stringify([...visibleTripIds]));
    });
  }

  async function setAllTripsVisibility(show) {
    const seq = ++tripsToggleSeq;
    syncAllTripsBtnVisual(show);
    const trips = await dbGetAll('trips');
    if (seq !== tripsToggleSeq) return;
    const finished = trips.filter(t => t.completed !== false);
    finished.forEach(t => toggleTripOnMap(t, show));
    if (typeof speakText === 'function') speakText(show ? ('Mostrando ' + finished.length + ' trayectos') : 'Trayectos ocultos');
  }
  if (btnAllTrips) btnAllTrips.onclick = () => setAllTripsVisibility(!allTripsShown);

  function saveEmergencyLocal() {
    if (!sessionId || !ramPoints.length) return;
    try {
      localStorage.setItem(EMERGENCY_KEY, JSON.stringify({
        id: sessionId, date: startTimeStr, startStreet, endStreet,
        tripMeters, updatedAt: Date.now(), tail: ramPoints.slice(-80)
      }));
    } catch (e) {}
  }

  const btnRec = document.getElementById('tp-btn-rec');
  const recLbl = document.getElementById('tp-rec-lbl');

  async function flushTrip(completed, customLabel) {
    if (!sessionId || ramPoints.length < 2) return null;
    const nowEnd = Date.now();
    const cleanPts = completed ? simplifyDPIterative(ramPoints, 3) : ramPoints.slice();
    const tripObj = {
      id: sessionId,
      endId: completed ? nowEnd : null,
      date: startTimeStr,
      label: (customLabel || '').trim(),
      route: (startStreet || 'Origen') + ' -> ' + (endStreet || 'Destino'),
      km: (tripMeters / 1000).toFixed(2),
      altRange: calcMinMaxAlt(cleanPts),
      points: cleanPts,
      completed,
      updatedAt: nowEnd
    };
    await dbPut('trips', tripObj);
    if (completed) { localStorage.removeItem(EMERGENCY_KEY); toggleTripOnMap(tripObj, true); }
    return tripObj;
  }

  function startRecordingAt(lat, lon) {
    isArmedRec = false; isRecording = true; sessionId = Date.now();
    startTimeStr = formatPoiStampLabel(sessionId, '', false);
    startStreet = window._tpCurrentStreet || 'Origen'; endStreet = startStreet;
    smoothLat = lat; smoothLon = lon; lastRawSampleMs = Date.now();
    ramPoints = [[Number(lat.toFixed(6)), Number(lon.toFixed(6)), Date.now(), window._tpCurrentAlt]];
    tripMeters = 0; ptsSinceSave = 0; lastCheckpointMs = Date.now(); lastEmergSaveMs = Date.now();
    saveEmergencyLocal();
    if (btnRec && recLbl) { btnRec.classList.remove('armed'); btnRec.classList.add('recording'); recLbl.textContent = 'STOP'; }
    whenMapReady(() => {
      if (liveLine) map.removeLayer(liveLine);
      liveLine = L.polyline([[lat, lon]], { color: '#38bdf8', weight: 5 });
      liveLine._tpUserTrip = true; liveLine.addTo(map);
    });
    startBackgroundKeepAlive();
    if (typeof speakText === 'function') speakText('Grabación iniciada');
  }

  dbGetAll('trips').then(async trips => {
    let emerg = null;
    try { emerg = JSON.parse(localStorage.getItem(EMERGENCY_KEY) || 'null'); } catch (e) {}
    const openTrip = trips.find(t => t.completed === false);
    const active = openTrip || emerg;
    if (active) {
      const pts = openTrip ? openTrip.points.slice() : [];
      if (emerg && emerg.id === active.id && Array.isArray(emerg.tail)) {
        const lastTs = pts.length ? (pts[pts.length - 1][2] || 0) : 0;
        emerg.tail.forEach(p => { if ((p[2] || 0) > lastTs) pts.push(p); });
      }
      const lastAct = (emerg && emerg.id === active.id ? emerg.updatedAt : active.updatedAt) || active.id;
      const ageMin = (Date.now() - lastAct) / 60000;
      if (ageMin <= 45 && pts.length >= 1 && btnRec && recLbl) {
        isRecording = true; sessionId = active.id; startTimeStr = active.date;
        const parts = (active.route || '').split(' -> ');
        startStreet = (emerg && emerg.startStreet) || parts[0] || 'Origen';
        endStreet = (emerg && emerg.endStreet) || parts[1] || startStreet;
        ramPoints = pts;
        const lastP = pts[pts.length - 1];
        smoothLat = lastP[0]; smoothLon = lastP[1]; lastRawSampleMs = Date.now();
        tripMeters = (emerg && emerg.id === active.id) ? emerg.tripMeters : (parseFloat(active.km || '0') * 1000);
        btnRec.classList.add('recording'); recLbl.textContent = 'STOP';
        whenMapReady(() => {
          liveLine = L.polyline(ramPoints.map(p => [p[0], p[1]]), { color: '#38bdf8', weight: 5 });
          liveLine._tpUserTrip = true; liveLine.addTo(map);
        });
        startBackgroundKeepAlive();
        if (typeof speakText === 'function') speakText('Recorrido reanudado');
      } else if (pts.length >= 2) {
        const closedPts = simplifyDPIterative(pts, 3);
        const lastPtTs = parseValidTs(closedPts[closedPts.length - 1][2], null) || lastAct || Date.now();
        const closed = {
          id: active.id, endId: lastPtTs, date: active.date, label: 'Recuperado',
          route: (active.route || 'Ruta') + ' (Recuperado)',
          km: ((emerg && emerg.id === active.id ? emerg.tripMeters / 1000 : parseFloat(active.km || '0'))).toFixed(2),
          altRange: calcMinMaxAlt(closedPts), points: closedPts, completed: true
        };
        await dbPut('trips', closed); localStorage.removeItem(EMERGENCY_KEY); toggleTripOnMap(closed, true);
      } else {
        if (openTrip) await dbDel('trips', openTrip.id);
        localStorage.removeItem(EMERGENCY_KEY);
      }
    }
    const finished = trips.filter(t => t.completed !== false);
    finished.forEach(t => { if (allTripsShown || visibleTripIds.has(t.id)) toggleTripOnMap(t, true); });
  }).catch(() => {});

  const tripLblModal = document.getElementById('trip-lbl-modal');
  const tripLblInput = document.getElementById('trip-lbl-input');
  const btnConfirmTripLbl = document.getElementById('btn-confirm-trip-lbl');
  let onTripLabelConfirm = null;

  function askTripLabel(metaText, initialVal, cb) {
    onTripLabelConfirm = cb;
    document.getElementById('trip-lbl-meta').textContent = metaText;
    tripLblInput.value = initialVal || ''; btnConfirmTripLbl.disabled = false;
    tripLblModal.classList.add('open');
    setTimeout(() => { tripLblInput.focus(); tripLblInput.select(); }, 80);
  }
  btnConfirmTripLbl.onclick = () => {
    if (btnConfirmTripLbl.disabled) return;
    btnConfirmTripLbl.disabled = true;
    const val = (tripLblInput.value || '').trim();
    tripLblModal.classList.remove('open');
    if (onTripLabelConfirm) { const fn = onTripLabelConfirm; onTripLabelConfirm = null; fn(val); }
  };
  document.getElementById('btn-close-trip-lbl').onclick = () => {
    tripLblModal.classList.remove('open');
    if (onTripLabelConfirm) { const fn = onTripLabelConfirm; onTripLabelConfirm = null; fn(''); }
  };

  if (btnRec) {
    btnRec.onclick = async () => {
      if (!isRecording && !isArmedRec) {
        const c = getCurCoords();
        if (!c) {
          isArmedRec = true; btnRec.classList.add('armed'); recLbl.textContent = 'GPS...';
          if (typeof speakText === 'function') speakText('Esperando señal GPS para iniciar');
          return;
        }
        startRecordingAt(c.lat, c.lon);
      } else if (isArmedRec && !isRecording) {
        isArmedRec = false; btnRec.classList.remove('armed'); recLbl.textContent = 'REC';
      } else {
        isRecording = false; isArmedRec = false;
        btnRec.classList.remove('recording', 'armed'); recLbl.textContent = 'REC';
        stopBackgroundKeepAlive();
        if (liveLine && typeof map !== 'undefined' && map) { map.removeLayer(liveLine); liveLine = null; }
        const kmTxt = (tripMeters / 1000).toFixed(2) + ' km';
        askTripLabel('Recorrido: ' + kmTxt + ' • Escribí una etiqueta:', '', async lbl => {
          await flushTrip(true, lbl);
          sessionId = null; ramPoints = []; smoothLat = null; smoothLon = null;
          if (typeof speakText === 'function') speakText('Recorrido guardado');
        });
      }
    };
  }

  const emergencySave = () => { if (isRecording) { saveEmergencyLocal(); flushTrip(false).catch(() => {}); } };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') emergencySave();
    else if (document.visibilityState === 'visible' && isRecording) startBackgroundKeepAlive();
  });
  document.addEventListener('pointerdown', () => {
    if (isRecording && silentAudio && silentAudio.paused) { try { silentAudio.play(); } catch (e) {} }
  }, { passive: true });
  window.addEventListener('pagehide', emergencySave);
  window.addEventListener('beforeunload', () => {
    emergencySave();
    if (silentBlobUrl) { try { URL.revokeObjectURL(silentBlobUrl); } catch (e) {} }
  });

  function processTrackSample(lat, lon, acc, rawSpdKmh) {
    _tpLastLat = lat; _tpLastLon = lon;
    updateTelemetryOverlay(lat, lon, window._tpCurrentAlt);
    if (isArmedRec && acc <= 35) { startRecordingAt(lat, lon); return; }
    if (!isRecording || !ramPoints.length || acc > 28) return;
    const now = Date.now();
    const dtSec = lastRawSampleMs ? Math.max(0.5, (now - lastRawSampleMs) / 1000) : 1;
    lastRawSampleMs = now;
    const alpha = acc <= 10 ? 0.65 : (acc <= 18 ? 0.45 : 0.30);
    smoothLat = smoothLat === null ? lat : (smoothLat + alpha * (lat - smoothLat));
    smoothLon = smoothLon === null ? lon : (smoothLon + alpha * (lon - smoothLon));
    const last = ramPoints[ramPoints.length - 1];
    const step = fastDistM(last[0], last[1], smoothLat, smoothLon);
    const effSpd = (typeof rawSpdKmh === 'number' && !isNaN(rawSpdKmh) && rawSpdKmh > 0) ? rawSpdKmh : ((step / dtSec) * 3.6);
    if (step <= 7 || step >= 450 || (effSpd <= 3 && step <= 15)) return;
    if (ramPoints.length >= 2 && effSpd > 15 && step < 35) {
      const prev = ramPoints[ramPoints.length - 2];
      const b1 = Math.atan2(last[1] - prev[1], last[0] - prev[0]) * 180 / Math.PI;
      const b2 = Math.atan2(smoothLon - last[1], smoothLat - last[0]) * 180 / Math.PI;
      if (angleDiff((b1 + 360) % 360, (b2 + 360) % 360) > 75) return;
    }
    tripMeters += step; endStreet = window._tpCurrentStreet || endStreet;
    ramPoints.push([Number(smoothLat.toFixed(6)), Number(smoothLon.toFixed(6)), now, window._tpCurrentAlt]);
    if (liveLine) liveLine.addLatLng([smoothLat, smoothLon]);
    if (now - lastEmergSaveMs >= 4000) { lastEmergSaveMs = now; saveEmergencyLocal(); }
    ptsSinceSave++;
    if (ptsSinceSave >= 8 || (now - lastCheckpointMs) >= 12000) {
      ptsSinceSave = 0; lastCheckpointMs = now; flushTrip(false).catch(() => {});
    }
  }

  let watchHooked = false;
  if (navigator.geolocation && navigator.geolocation.watchPosition) {
    const origWatch = navigator.geolocation.watchPosition.bind(navigator.geolocation);
    navigator.geolocation.watchPosition = function (success, error, opts) {
      watchHooked = true;
      return origWatch(pos => {
        if (typeof success === 'function') success(pos);
        updateAltitudeUI(pos.coords.altitude);
        const spdKmh = pos.coords.speed !== null && pos.coords.speed !== undefined ? pos.coords.speed * 3.6 : null;
        processTrackSample(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy || 10, spdKmh);
      }, error, opts);
    };
  }
  setInterval(() => {
    if (watchHooked || (!isRecording && !isArmedRec)) return;
    const c = getCurCoords();
    if (c) processTrackSample(c.lat, c.lon, 10, typeof currentSpeed === 'number' ? currentSpeed : null);
  }, 1500);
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
  }
  setPoiLabelsVisibility(poiLabelsVisible);
  if (chkShowPoiLbls) chkShowPoiLbls.onchange = () => setPoiLabelsVisibility(chkShowPoiLbls.checked);

  function setPoisVisibility(show, announce) {
    poisVisible = show;
    localStorage.setItem('rv_pois_visible', String(poisVisible));
    if (btnAllPois) { btnAllPois.classList.toggle('tp-toggle-on', poisVisible); btnAllPois.classList.toggle('tp-toggle-off', !poisVisible); }
    whenMapReady(() => {
      if (!poiLayerGroup) return;
      if (poisVisible) { if (!map.hasLayer(poiLayerGroup)) poiLayerGroup.addTo(map); }
      else if (map.hasLayer(poiLayerGroup)) map.removeLayer(poiLayerGroup);
    });
    if (announce && typeof speakText === 'function') speakText(poisVisible ? 'POIs visibles' : 'POIs ocultos');
  }
  if (btnAllPois) btnAllPois.onclick = () => setPoisVisibility(!poisVisible, true);
  setPoisVisibility(poisVisible, false);

  function cleanPoiStreet(st) {
    const s = (st || '').trim();
    return (!s || /^ubicaci[oó]n gps$/i.test(s)) ? '' : s;
  }

  function renderPoiMarker(poi) {
    whenMapReady(() => {
      if (!poiLayerGroup) return;
      if (poiMarkersMap.has(poi.id)) poiLayerGroup.removeLayer(poiMarkersMap.get(poi.id));
      const pinEl = document.createElement('div');
      pinEl.className = 'poi-pin';
      const icon = L.divIcon({ className: '', html: pinEl, iconSize: new L.Point(22, 22), iconAnchor: new L.Point(11, 22) });
      const titleFmt = formatPoiStampLabel(poi, null, false);
      const altTxt = typeof poi.alt === 'number' ? ' • ⛰️ ' + poi.alt + ' m' : '';
      const stClean = cleanPoiStreet(poi.street);
      const stTxt = stClean ? ' - ' + escHtml(stClean) : '';
      const m = L.marker([poi.lat, poi.lon], { icon })
        .bindPopup('📍 ' + escHtml(titleFmt) + altTxt + stTxt)
        .bindTooltip(escHtml(titleFmt), { permanent: true, direction: 'top', offset: [0, -24], interactive: false, className: 'poi-map-lbl' });
      m._tpUserTrip = true; m.addTo(poiLayerGroup); poiMarkersMap.set(poi.id, m);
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
    const st = cleanPoiStreet(window._tpCurrentStreet);
    const altVal = typeof window._tpCurrentAlt === 'number' ? window._tpCurrentAlt : null;
    pendingPoi = { id: nowId, lat: Number(c.lat.toFixed(6)), lon: Number(c.lon.toFixed(6)), alt: altVal, date: nowStr, street: st };
    const metaParts = [nowStr];
    if (st) metaParts.push(st);
    if (altVal !== null) metaParts.push('⛰️ ' + altVal + ' m');
    document.getElementById('poi-meta').textContent = metaParts.join(' • ');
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
    const rows = ['Nombre_Completo,Etiqueta,Fecha_Hora,Calle,Latitud,Longitud,Altitud_m'];
    let minTs = Infinity, maxTs = -Infinity;
    pois.forEach(p => {
      const ts = parseValidTs(p.id, p.date) || Date.now();
      if (ts < minTs) minTs = ts;
      if (ts > maxTs) maxTs = ts;
      const fullTitle = formatPoiStampLabel(p, null, false);
      const stampOnly = formatPoiStampLabel(ts, '', false);
      rows.push([escCsv(fullTitle), escCsv(p.label), escCsv(stampOnly), escCsv(cleanPoiStreet(p.street)), p.lat, p.lon, typeof p.alt === 'number' ? p.alt : ''].join(','));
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
    listEl.textContent = finished.length ? '' : 'No hay recorridos grabados.';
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
      btns.append(bFocus, bShare, bDel); card.append(top, btns); listEl.appendChild(card);
    });
  }

  async function renderPoisTab() {
    currentListMode = 'pois'; setActiveTab(tabPois); itemsCacheMap.clear();
    if (chkShowPoiLbls) chkShowPoiLbls.checked = poiLabelsVisible;
    const pois = await dbGetAll('pois');
    listEl.textContent = pois.length ? '' : 'No hay POIs guardados.';
    pois.forEach(p => {
      itemsCacheMap.set(Number(p.id), p);
      const card = document.createElement('div'); card.className = 'trip-card'; card.dataset.id = p.id;
      const top = document.createElement('div'); top.className = 'trip-top';
      const spLbl = document.createElement('span'); spLbl.className = 'trip-date';
      spLbl.textContent = '📍 ' + formatPoiStampLabel(p, null, false);
      const spDate = document.createElement('span'); spDate.className = 'trip-km';
      spDate.textContent = typeof p.alt === 'number' ? '⛰️ ' + p.alt + 'm' : '';
      top.append(spLbl, spDate);
      const stClean = cleanPoiStreet(p.street);
      const rt = document.createElement('div'); rt.className = 'trip-route';
      if (stClean) rt.textContent = stClean; else rt.style.display = 'none';
      const btns = document.createElement('div'); btns.className = 'trip-btns';
      const bFocus = makeBtn('🎯 Ver mapa', '#2563eb', 'focus');
      const bMaps = makeBtn('Ir (Maps)', '#0d9488', 'maps');
      const bDel = makeBtn('🗑', '#dc2626', 'del'); bDel.style.flex = '0 0 40px';
      btns.append(bFocus, bMaps, bDel); card.append(top, rt, btns); listEl.appendChild(card);
    });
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

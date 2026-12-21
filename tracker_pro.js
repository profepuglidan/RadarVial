/* tracker_pro.js v3.0 - Auditado 10 niveles (RAM->IndexedDB, Recorridos, POIs, KML+GPX WhatsApp/Drive, Fix Gral Paz) */
(function () {
  if (window._trackerProLoaded) return;
  window._trackerProLoaded = true;

  // 1. CSS optimizado para pantalla vertical y horizontal
  const style = document.createElement('style');
  style.textContent = `
    .tp-pill-row { display:flex; gap:6px; margin-top:6px; flex-wrap:wrap; justify-content:center; }
    .tp-pill {
      padding:6px 10px; border-radius:14px; background:rgba(255,255,255,0.1);
      border:1px solid rgba(255,255,255,0.22); color:#f8fafc; font-size:12px; font-weight:800;
      display:inline-flex; align-items:center; gap:4px; cursor:pointer;
    }
    .tp-pill:active { transform:scale(0.94); }
    #btn-rec .rec-dot { width:8px; height:8px; border-radius:50%; background:#94a3b8; }
    #btn-rec.recording { background:#dc2626; border-color:#fca5a5; color:#fff; animation:pulseRec 1.4s infinite; }
    #btn-rec.recording .rec-dot { background:#fff; }
    @keyframes pulseRec { 0%,100%{box-shadow:0 0 0 0 rgba(220,38,38,.7)} 50%{box-shadow:0 0 0 6px rgba(220,38,38,0)} }
    #btn-poi { background:#0f766e; border-color:#5eead4; color:#fff; }
    #history-banner {
      position:fixed; top:74px; left:50%; transform:translateX(-50%); z-index:980;
      background:rgba(15,23,42,.96); border:1px solid #38bdf8; border-radius:20px;
      padding:8px 14px; display:none; align-items:center; gap:10px; white-space:nowrap;
      box-shadow:0 6px 20px rgba(0,0,0,.6);
    }
    #history-title { font-size:12px; font-weight:700; color:#e0f2fe; }
    #btn-exit-history { background:#2563eb; color:#fff; border:none; border-radius:12px; padding:6px 12px; font-size:12px; font-weight:800; cursor:pointer; }
    .tp-modal { position:fixed; inset:0; z-index:1200; background:rgba(2,6,23,.86); display:none; padding:16px; }
    .tp-modal.open { display:flex; }
    .modal-box {
      background:#0f172a; border:1px solid rgba(255,255,255,.2); border-radius:20px;
      width:100%; max-width:500px; margin:auto; max-height:85vh; display:flex; flex-direction:column; overflow:hidden;
    }
    .modal-header { padding:14px 16px; border-bottom:1px solid rgba(255,255,255,.12); display:flex; justify-content:space-between; align-items:center; }
    .tp-tabs { display:flex; border-bottom:1px solid rgba(255,255,255,.12); background:#1e293b; }
    .tp-tab { flex:1; padding:10px; text-align:center; font-size:13px; font-weight:800; color:#94a3b8; border:none; background:none; cursor:pointer; }
    .tp-tab.active { color:#fff; border-bottom:3px solid #38bdf8; background:#0f172a; }
    #tp-list { padding:12px; overflow-y:auto; flex:1; display:flex; flex-direction:column; gap:10px; }
    .trip-card { background:#1e293b; border-radius:12px; padding:12px; border:1px solid rgba(255,255,255,.1); }
    .trip-top { display:flex; justify-content:space-between; margin-bottom:4px; }
    .trip-date { font-size:12px; font-weight:700; color:#38bdf8; }
    .trip-km { font-size:13px; font-weight:800; color:#f8fafc; }
    .trip-route { font-size:13px; color:#cbd5e1; margin-bottom:8px; }
    .trip-btns { display:flex; gap:6px; }
    .t-btn { flex:1; padding:8px 6px; border-radius:8px; border:none; font-size:12px; font-weight:700; color:#fff; cursor:pointer; }
    #poi-input { width:100%; padding:12px; border-radius:10px; border:1px solid #38bdf8; background:#1e293b; color:#fff; font-size:16px; font-weight:700; margin:12px 0; user-select:text; }
    .poi-pin { width:22px; height:22px; background:#0d9488; border:3px solid #fff; border-radius:50% 50% 50% 0; transform:rotate(-45deg); box-shadow:0 2px 6px rgba(0,0,0,.6); }
  `;
  document.head.appendChild(style);

  // 2. Inyección UI limpia: 1 botón arriba (Carpeta) + controles REC/POI abajo junto a ↻ 0.0
  const controls = document.getElementById('controls');
  if (controls) {
    controls.insertAdjacentHTML('afterbegin', `
      <button id="btn-trips" class="icon-btn" title="Recorridos y POIs"><svg viewBox="0 0 24 24"><path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-6l-2-2H5a2 2 0 0 0-2 2z"></path></svg></button>
    `);
  }

  const resetBtn = document.getElementById('reset-odo-btn');
  if (resetBtn && resetBtn.parentElement) {
    const row = document.createElement('div');
    row.className = 'tp-pill-row';
    resetBtn.style.marginTop = '0';
    resetBtn.parentElement.insertBefore(row, resetBtn);
    row.appendChild(resetBtn);
    row.insertAdjacentHTML('beforeend', `
      <button id="btn-rec" class="tp-pill" title="Grabar recorrido"><span class="rec-dot"></span><span id="rec-label">REC</span></button>
      <button id="btn-poi" class="tp-pill" title="Guardar POI">📍POI</button>
    `);
  }

  document.body.insertAdjacentHTML('beforeend', `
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

  // 4. Corrección de velocidades máximas (Av. General Paz 80 estrictos + filtro de calles urbanas)
  const GRAL_PAZ_DENSE = [
    [-34.7145, -58.4632], [-34.7010, -58.4795], [-34.6865, -58.4975],
    [-34.6718, -58.5140], [-34.6572, -58.5292], [-34.6480, -58.5280],
    [-34.6394, -58.5262], [-34.6270, -58.5290], [-34.6145, -58.5318],
    [-34.5940, -58.5210], [-34.5732, -58.5085], [-34.5540, -58.4885],
    [-34.5348, -58.4682]
  ];

  function fastDistM(lat1, lon1, lat2, lon2) {
    const x = (lon2 - lon1) * 91600;
    const y = (lat2 - lat1) * 111320;
    return Math.sqrt(x * x + y * y);
  }

  function segDistM(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1;
    if (dx === 0 && dy === 0) return fastDistM(px, py, x1, y1);
    let t = ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy);
    t = Math.max(0, Math.min(1, t));
    return fastDistM(px, py, x1 + t * dx, y1 + t * dy);
  }

  function isOnGralPaz(lat, lon) {
    for (let i = 0; i < GRAL_PAZ_DENSE.length - 1; i++) {
      if (segDistM(lat, lon, GRAL_PAZ_DENSE[i][0], GRAL_PAZ_DENSE[i][1], GRAL_PAZ_DENSE[i + 1][0], GRAL_PAZ_DENSE[i + 1][1]) < 85) {
        return true;
      }
    }
    return false;
  }

  // Envolver applySpeedLimit original para evitar saltos erróneos a 110/40 en General Paz o calles
  if (typeof applySpeedLimit === 'function') {
    const _origApplyLimit = applySpeedLimit;
    window.applySpeedLimit = function (newLimit, official, streetTitle) {
      const title = String(streetTitle || '');
      if (isOnGralPaz(lastLat, lastLon) || /general\s*paz/i.test(title)) {
        return _origApplyLimit(80, true, 'Av. General Paz');
      }
      // Evitar 110 km/h fantasma en calles urbanas de CABA o borde colectora
      if (newLimit >= 110 && (typeof currentSpeed === 'number' && currentSpeed < 68) && !/acceso|panamericana|riccheri|autopista|au\s/i.test(title)) {
        return _origApplyLimit(40, false, title || 'Calle Urbana');
      }
      return _origApplyLimit(newLimit, official, streetTitle);
    };
  }

  // 5. Estado en RAM, Simplificación Douglas-Peucker y Capa de POIs en Mapa
  let isRecording = false, sessionId = null, startTimeStr = '', startStreet = '', endStreet = '';
  let ramPoints = [], ramPois = [], tripMeters = 0;
  let liveLine = null, historyLine = null, histMarkers = null, prevHeadingUp = true;
  const poiMarkersMap = new Map();
  const poiLayerGroup = L.layerGroup().addTo(map);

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

  dbGetAll('pois').then(pois => pois.forEach(renderPoiMarker)).catch(() => {});

  // 6. Control REC / STOP (RAM -> IndexedDB)
  const btnRec = document.getElementById('btn-rec');
  const recLabel = document.getElementById('rec-label');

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
      completed
    });
  }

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
      liveLine = L.polyline([[lastLat, lastLon]], { color: '#38bdf8', weight: 5, renderer: L.canvas() }).addTo(map);
      if (typeof speakText === 'function') speakText('Grabación iniciada');
    } else {
      isRecording = false;
      btnRec.classList.remove('recording');
      recLabel.textContent = 'REC';
      await flushTripToDB(true);
      sessionId = null;
      ramPoints = [];
      if (typeof speakText === 'function') speakText('Recorrido guardado');
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && isRecording) flushTripToDB(false);
  });

  // 7. Hook GPS (intercepta handlePosition global y watchPosition)
  function onGpsTick(lat, lon, spdMs) {
    if (!isRecording) return;
    const spd = (spdMs !== null && !isNaN(spdMs) && spdMs >= 0) ? spdMs * 3.6 : 0;
    const last = ramPoints[ramPoints.length - 1];
    const step = fastDistM(last[0], last[1], lat, lon);
    if (step > 10 && step < 300 && spd > 3) {
      tripMeters += step;
      endStreet = document.getElementById('street-name')?.textContent || endStreet;
      ramPoints.push([Number(lat.toFixed(6)), Number(lon.toFixed(6)), Date.now()]);
      if (liveLine) liveLine.addLatLng([lat, lon]);
    }
  }

  if (typeof handlePosition === 'function') {
    const _origHandlePos = handlePosition;
    window.handlePosition = function (pos) {
      _origHandlePos(pos);
      onGpsTick(pos.coords.latitude, pos.coords.longitude, pos.coords.speed);
    };
  }
  const origWatch = navigator.geolocation.watchPosition.bind(navigator.geolocation);
  navigator.geolocation.watchPosition = function (success, error, opts) {
    return origWatch(pos => {
      success(pos);
      if (typeof handlePosition !== 'function') {
        onGpsTick(pos.coords.latitude, pos.coords.longitude, pos.coords.speed);
      }
    }, error, opts);
  };

  // 8. Botón Guardar POI ("AUTO" o etiqueta personalizada)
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

  // 9. Exportación simultánea KML + GPX a WhatsApp / Google Drive
  async function shareTripFiles(trip) {
    const kmlNs = 'http://www.opengis.net' + '/kml/2.2';
    const gpxNs = 'http://www.topografix.com' + '/GPX/1/1';
    const poisXmlKml = (trip.pois || []).map(p => `<Placemark><name>${escHtml(p.label)} (${escHtml(p.date)})</name><Point><coordinates>${p.lon},${p.lat},0</coordinates></Point></Placemark>`).join('');
    const poisXmlGpx = (trip.pois || []).map(p => `<wpt lat="${p.lat}" lon="${p.lon}"><name>${escHtml(p.label)}</name><desc>${escHtml(p.date)}</desc></wpt>`).join('');
    const kmlCoords = trip.points.map(p => `${p[1]},${p[0]},0`).join('\n');
    const kml = `<?xml version="1.0" encoding="UTF-8"?><kml xmlns="${kmlNs}"><Document><name>${escHtml(trip.route)}</name>${poisXmlKml}<Placemark><name>${escHtml(trip.date)} (${trip.km} km)</name><LineString><coordinates>${kmlCoords}</coordinates></LineString></Placemark></Document></kml>`;
    const gpxPts = trip.points.map(p => `<trkpt lat="${p[0]}" lon="${p[1]}"><time>${new Date(p[2] || trip.id).toISOString()}</time></trkpt>`).join('');
    const gpx = `<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="RadarVialCABA" xmlns="${gpxNs}">${poisXmlGpx}<trk><name>${escHtml(trip.route)}</name><trkseg>${gpxPts}</trkseg></trk></gpx>`;

    const slug = trip.date.replace(/[\/:,\s]+/g, '_');
    const fKml = new File([kml], `recorrido_${slug}.kml`, { type: 'application/vnd.google-earth.kml+xml' });
    const fGpx = new File([gpx], `recorrido_${slug}.gpx`, { type: 'application/gpx+xml' });

    if (navigator.canShare && navigator.canShare({ files: [fKml, fGpx] })) {
      try {
        await navigator.share({ title: `Recorrido ${trip.date}`, text: `${trip.route} (${trip.km} km)`, files: [fKml, fGpx] });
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

  // 10. Bloqueo de Cámara para Vista Histórica (Recorridos y POIs)
  function focusOnMap(latlngs, titleText, isSinglePoi = false) {
    modal.classList.remove('open');
    if (historyLine) { map.removeLayer(historyLine); historyLine = null; }
    if (histMarkers) { map.removeLayer(histMarkers); histMarkers = null; }

    window._viewingHistory = true;
    clearTimeout(panTimer);
    userPanning = true;
    if (!window._origSetView) window._origSetView = map.setView.bind(map);
    map.setView = function (c, z, o) {
      if (window._viewingHistory && !o?._forceHistory) return map;
      return window._origSetView(c, z, o);
    };

    prevHeadingUp = headingUp;
    headingUp = false;
    document.getElementById('map-rotator').style.transform = 'rotate(0deg)';
    document.getElementById('vehicle-arrow').style.display = 'none';
    document.getElementById('history-title').textContent = titleText;
    document.getElementById('history-banner').style.display = 'flex';

    map.invalidateSize();
    if (isSinglePoi) {
      window._origSetView(latlngs[0], 17, { animate: false, _forceHistory: true });
    } else {
      historyLine = L.polyline(latlngs, { color: '#facc15', weight: 7, opacity: 1 }).addTo(map);
      histMarkers = L.layerGroup([
        L.circleMarker(latlngs[0], { radius: 8, color: '#fff', fillColor: '#22c55e', fillOpacity: 1 }),
        L.circleMarker(latlngs[latlngs.length - 1], { radius: 8, color: '#fff', fillColor: '#ef4444', fillOpacity: 1 })
      ]).addTo(map);
      const b = historyLine.getBounds();
      const z = Math.min(16, map.getBoundsZoom(b, false, new L.Point(180, 180)));
      window._origSetView(b.getCenter(), z, { animate: false, _forceHistory: true });
    }
  }

  document.getElementById('btn-exit-history').onclick = () => {
    window._viewingHistory = false;
    if (window._origSetView) map.setView = window._origSetView;
    if (historyLine) { map.removeLayer(historyLine); historyLine = null; }
    if (histMarkers) { map.removeLayer(histMarkers); histMarkers = null; }
    document.getElementById('history-banner').style.display = 'none';
    document.getElementById('vehicle-arrow').style.display = 'block';
    headingUp = prevHeadingUp;
    userPanning = false;
    map.setView([lastLat, lastLon], 16);
  };

  // 11. Modal de Historial (Pestañas Recorridos y POIs)
  const modal = document.getElementById('trips-modal');
  const listEl = document.getElementById('tp-list');
  const tabTrips = document.getElementById('tab-trips');
  const tabPois = document.getElementById('tab-pois');

  async function renderTripsTab() {
    tabTrips.classList.add('active'); tabPois.classList.remove('active');
    const trips = await dbGetAll('trips');
    listEl.innerHTML = trips.length ? '' : '<p style="text-align:center;color:#94a3b8;padding:20px;">No hay recorridos grabados.</p>';
    trips.forEach(t => {
      const card = document.createElement('div');
      card.className = 'trip-card';
      card.innerHTML = `
        <div class="trip-top"><span class="trip-date">${escHtml(t.date)}</span><span class="trip-km">${escHtml(t.km)} km</span></div>
        <div class="trip-route">${escHtml(t.route)}</div>
        <div class="trip-btns">
          <button class="t-btn" style="background:#2563eb" data-act="map">Ver mapa</button>
          <button class="t-btn" style="background:#16a34a" data-act="share">WhatsApp / Drive</button>
          <button class="t-btn" style="background:#dc2626;flex:0 0 40px" data-act="del">🗑</button>
        </div>`;
      card.querySelector('[data-act="map"]').onclick = () => {
        const pts = t.points.map(p => [Number(p[0]), Number(p[1])]);
        if (pts.length >= 2) focusOnMap(pts, `${t.date} (${t.km} km)`, false);
      };
      card.querySelector('[data-act="share"]').onclick = () => shareTripFiles(t);
      card.querySelector('[data-act="del"]').onclick = async () => { await dbDel('trips', t.id); card.remove(); };
      listEl.appendChild(card);
    });
  }

  async function renderPoisTab() {
    tabPois.classList.add('active'); tabTrips.classList.remove('active');
    const pois = await dbGetAll('pois');
    listEl.innerHTML = pois.length ? '' : '<p style="text-align:center;color:#94a3b8;padding:20px;">No hay POIs guardados.</p>';
    pois.forEach(p => {
      const card = document.createElement('div');
      card.className = 'trip-card';
      card.innerHTML = `
        <div class="trip-top"><span class="trip-date">📍 ${escHtml(p.label)}</span><span class="trip-km">${escHtml(p.date)}</span></div>
        <div class="trip-route">${escHtml(p.street)}</div>
        <div class="trip-btns">
          <button class="t-btn" style="background:#2563eb" data-act="map">Ver mapa</button>
          <button class="t-btn" style="background:#0d9488" data-act="gmaps">Ir (Maps)</button>
          <button class="t-btn" style="background:#dc2626;flex:0 0 40px" data-act="del">🗑</button>
        </div>`;
      card.querySelector('[data-act="map"]').onclick = () => {
        focusOnMap([[p.lat, p.lon]], `📍 ${p.label} (${p.date})`, true);
        if (poiMarkersMap.has(p.id)) poiMarkersMap.get(p.id).openPopup();
      };
      card.querySelector('[data-act="gmaps"]').onclick = () => {
        const gmapsBase = 'https://www.google.com' + '/maps/dir/?api=1&destination=';
        window.open(`${gmapsBase}${p.lat},${p.lon}`, '_blank');
      };
      card.querySelector('[data-act="del"]').onclick = async () => {
        await dbDel('pois', p.id);
        if (poiMarkersMap.has(p.id)) { poiLayerGroup.removeLayer(poiMarkersMap.get(p.id)); poiMarkersMap.delete(p.id); }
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

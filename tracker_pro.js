/* tracker_pro.js - Módulo independiente para Radar Vial CABA */
(function () {
  // 1. Inyectar CSS y elementos UI sin alterar el HTML original
  const style = document.createElement('style');
  style.textContent = `
    #btn-rec { width:auto; padding:0 10px; border-radius:20px; font-size:12px; font-weight:800; gap:5px; }
    #btn-rec .rec-dot { width:8px; height:8px; border-radius:50%; background:#94a3b8; }
    #btn-rec.recording { background:#dc2626; border-color:#fca5a5; animation:pulseRec 1.4s infinite; }
    #btn-rec.recording .rec-dot { background:#fff; }
    @keyframes pulseRec { 0%,100%{box-shadow:0 0 0 0 rgba(220,38,38,.7)} 50%{box-shadow:0 0 0 6px rgba(220,38,38,0)} }
    #history-banner { position:fixed; top:74px; left:50%; transform:translateX(-50%); z-index:980; background:rgba(15,23,42,.95); border:1px solid #38bdf8; border-radius:20px; padding:8px 14px; display:none; align-items:center; gap:10px; white-space:nowrap; }
    #btn-exit-history { background:#2563eb; color:#fff; border:none; border-radius:12px; padding:5px 10px; font-size:12px; font-weight:700; cursor:pointer; }
    #trips-modal { position:fixed; inset:0; z-index:1200; background:rgba(2,6,23,.85); display:none; padding:16px; }
    #trips-modal.open { display:flex; }
    .modal-box { background:#0f172a; border:1px solid rgba(255,255,255,.2); border-radius:20px; width:100%; max-width:500px; margin:auto; max-height:85vh; display:flex; flex-direction:column; }
    .modal-header { padding:14px 16px; border-bottom:1px solid rgba(255,255,255,.12); display:flex; justify-content:space-between; align-items:center; }
    #trips-list { padding:12px; overflow-y:auto; flex:1; display:flex; flex-direction:column; gap:10px; }
    .trip-card { background:#1e293b; border-radius:12px; padding:12px; }
    .trip-top { display:flex; justify-content:space-between; margin-bottom:4px; }
    .trip-date { font-size:12px; font-weight:700; color:#38bdf8; }
    .trip-km { font-size:13px; font-weight:800; color:#f8fafc; }
    .trip-route { font-size:13px; color:#cbd5e1; margin-bottom:8px; }
    .trip-btns { display:flex; gap:6px; }
    .t-btn { flex:1; padding:8px; border-radius:8px; border:none; font-size:12px; font-weight:700; color:#fff; cursor:pointer; }
  `;
  document.head.appendChild(style);

  const controls = document.getElementById('controls');
  if (controls) {
    controls.insertAdjacentHTML('afterbegin', `
      <button id="btn-rec" class="icon-btn" title="Grabar recorrido"><span class="rec-dot"></span><span id="rec-label">REC</span></button>
      <button id="btn-trips" class="icon-btn" title="Recorridos guardados"><svg viewBox="0 0 24 24"><path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-6l-2-2H5a2 2 0 0 0-2 2z"></path></svg></button>
    `);
  }

  document.body.insertAdjacentHTML('beforeend', `
    <div id="history-banner"><span id="history-title">Recorrido</span><button id="btn-exit-history">GPS en vivo</button></div>
    <div id="trips-modal"><div class="modal-box"><div class="modal-header"><h3>Recorridos Guardados</h3><button id="btn-close-modal" style="background:none;border:none;color:#fff;font-size:18px;cursor:pointer;">✕</button></div><div id="trips-list"></div></div></div>
  `);

  // 2. IndexedDB (Memoria firme bajo demanda)
  const DB_NAME = 'RadarVialDB', STORE = 'trips';
  function openDB() {
    return new Promise((res, rej) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = e => e.target.result.createObjectStore(STORE, { keyPath: 'id' });
      req.onsuccess = e => res(e.target.result);
      req.onerror = e => rej(e.target.error);
    });
  }
  async function saveTripDB(trip) {
    const db = await openDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(trip);
      tx.oncomplete = () => res();
      tx.onerror = e => rej(e.target.error);
    });
  }
  async function getAllTripsDB() {
    const db = await openDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).getAll();
      req.onsuccess = () => res(req.result.sort((a, b) => b.id - a.id));
      req.onerror = e => rej(e.target.error);
    });
  }
  async function deleteTripDB(id) {
    const db = await openDB();
    return new Promise(res => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).delete(id);
      tx.oncomplete = () => res();
    });
  }

 // 3. Estado en RAM y Matemática Rápida (CABA/GBA)
  let isRecording = false, sessionId = null, startTimeStr = '', startStreet = '', endStreet = '';
  let ramPoints = [], ramRadars = [], tripMeters = 0;
  let liveLine = null, historyLine = null, prevHeadingUp = true;

  function fastDistM(lat1, lon1, lat2, lon2) {
    const x = (lon2 - lon1) * 91600; // cos(-34.6°) * 111320
    const y = (lat2 - lat1) * 111320;
    return Math.sqrt(x * x + y * y);
  }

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
    if (maxD > tol) {
      return [...simplifyDP(pts.slice(0, idx + 1), tol).slice(0, -1), ...simplifyDP(pts.slice(idx), tol)];
    }
    return [pts[0], pts[pts.length - 1]];
  }

  // 4. Control REC / STOP (RAM -> IndexedDB)
  const btnRec = document.getElementById('btn-rec');
  const recLabel = document.getElementById('rec-label');

  async function flushTripToDB(completed) {
    if (!sessionId || ramPoints.length < 2) return;
    const cleanPts = completed ? simplifyDP(ramPoints, 3) : ramPoints;
    await saveTripDB({
      id: sessionId,
      date: startTimeStr,
      route: `${startStreet || 'Origen'} → ${endStreet || 'Destino'}`,
      km: (tripMeters / 1000).toFixed(2),
      points: cleanPts,
      radars: ramRadars,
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
      ramRadars = [];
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

  // Respaldo automático al cerrar o minimizar app
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && isRecording) flushTripToDB(false);
  });

  // 5. Hook seguro sobre watchPosition / GPS y Cono de rumbo de radares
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

  // 6. Exportación simultánea KML + GPX a WhatsApp / Google Drive
  function escXml(s) {
    return String(s).replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
  }

  async function shareTripFiles(trip) {
    const kmlCoords = trip.points.map(p => `${p[1]},${p[0]},0`).join('\n');
    const kml = `<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://opengis.net"><Document><name>${escXml(trip.route)}</name><Placemark><name>${escXml(trip.date)} (${trip.km} km)</name><LineString><coordinates>${kmlCoords}</coordinates></LineString></Placemark></Document></kml>`;
    const gpxPts = trip.points.map(p => `<trkpt lat="${p[0]}" lon="${p[1]}"><time>${new Date(p[2] || trip.id).toISOString()}</time></trkpt>`).join('');
    const gpx = `<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="RadarVialCABA" xmlns="http://topografix.com"><trk><name>${escXml(trip.route)}</name><trkseg>${gpxPts}</trkseg></trk></gpx>`;

    const slug = trip.date.replace(/[\/:,\s]+/g, '_');
    const fKml = new File([kml], `recorrido_${slug}.kml`, { type: 'application/vnd.google-earth.kml+xml' });
    const fGpx = new File([gpx], `recorrido_${slug}.gpx`, { type: 'application/gpx+xml' });

    if (navigator.canShare && navigator.canShare({ files: [fKml, fGpx] })) {
      try {
        await navigator.share({ title: `Recorrido ${trip.date}`, text: `${trip.route} (${trip.km} km)`, files: [fKml, fGpx] });
        return;
      } catch (e) { if (e.name === 'AbortError') return; }
    }
    // Respaldo: descarga directa si el navegador no soporta compartir múltiples archivos
    [fKml, fGpx].forEach(file => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(file);
      a.download = file.name;
      a.click();
    });
  }

  // 7. Historial y Vista en Mapa
  const modal = document.getElementById('trips-modal');
  const listEl = document.getElementById('trips-list');

  document.getElementById('btn-trips').addEventListener('click', async () => {
    modal.classList.add('open');
    const trips = await getAllTripsDB();
    listEl.innerHTML = trips.length ? '' : '<p style="text-align:center;color:#94a3b8;padding:20px;">No hay recorridos grabados.</p>';
    trips.forEach(t => {
      const card = document.createElement('div');
      card.className = 'trip-card';
      card.innerHTML = `
        <div class="trip-top"><span class="trip-date">${t.date}</span><span class="trip-km">${t.km} km</span></div>
        <div class="trip-route">${escXml(t.route)}</div>
        <div class="trip-btns">
          <button class="t-btn" style="background:#2563eb" data-act="map">Ver mapa</button>
          <button class="t-btn" style="background:#16a34a" data-act="share">WhatsApp / Drive</button>
          <button class="t-btn" style="background:#dc2626;flex:0 0 40px" data-act="del">🗑</button>
        </div>`;
      card.querySelector('[data-act="map"]').onclick = () => {
        modal.classList.remove('open');
        if (historyLine) map.removeLayer(historyLine);
        const latlngs = t.points.map(p => [p[0], p[1]]);
        historyLine = L.polyline(latlngs, { color: '#facc15', weight: 6, renderer: L.canvas() }).addTo(map);
        prevHeadingUp = headingUp;
        headingUp = false;
        userPanning = true;
        document.getElementById('map-rotator').style.transform = 'rotate(0deg)';
        document.getElementById('vehicle-arrow').style.display = 'none';
        document.getElementById('history-title').textContent = `${t.date} (${t.km} km)`;
        document.getElementById('history-banner').style.display = 'flex';
        map.fitBounds(historyLine.getBounds(), { padding: [40, 40] });
      };
      card.querySelector('[data-act="share"]').onclick = () => shareTripFiles(t);
      card.querySelector('[data-act="del"]').onclick = async () => {
        await deleteTripDB(t.id);
        card.remove();
      };
      listEl.appendChild(card);
    });
  });

  document.getElementById('btn-close-modal').onclick = () => modal.classList.remove('open');
  document.getElementById('btn-exit-history').onclick = () => {
    if (historyLine) { map.removeLayer(historyLine); historyLine = null; }
    document.getElementById('history-banner').style.display = 'none';
    document.getElementById('vehicle-arrow').style.display = 'block';
    headingUp = prevHeadingUp;
    userPanning = false;
    map.setView([lastLat, lastLon], 16);
  };
})();
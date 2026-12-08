/*
  offline.js
  1. Use Lumi without internet. With manifest.webmanifest and sw.js, Lumi can be added to the tablet's home
     screen, opens full-screen like an app and keeps working with no Wi-Fi (on the MRT, at the clinic, on
     holiday). This needs Lumi to be opened from a web address (for example GitHub Pages), not as a file.
  2. Backup. Everything Lumi keeps (progress, timetable, words, stories, settings and photos) is saved on
     this tablet only. Grown-ups can save it all to one file and restore it here or on another tablet.
  Both live in Grown-ups › Child › "Backup and offline".
*/
(function () {
  'use strict';
  const A = window.LumiApp;
  const { S, state, ic, esc, save, render, go } = A;

  // ---------------------------------------------------------------- the offline helper (service worker)
  const framed = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
  const canOffline = 'serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !framed;
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const installed = () => { try { return window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: fullscreen)').matches || navigator.standalone === true; } catch (e) { return false; } };
  let installEvt = null;
  S.offlineReady = false;
  const refresh = () => { if (S.screen === 'cgChild') render(); };
  if (canOffline) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => { S.offlineReady = true; refresh(); }).catch(() => { /* offline mode not available here */ });
    });
    window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; refresh(); });
    window.addEventListener('appinstalled', () => { installEvt = null; refresh(); });
  }

  // ---------------------------------------------------------------- backup
  const ago = (t) => {
    if (!t) return 'never';
    const days = Math.floor((Date.now() - t) / 864e5);
    return days <= 0 ? 'today' : days === 1 ? 'yesterday' : `${days} days ago`;
  };
  // ---------------------------------------------------------------- recordings and music go in the backup too
  // Lumi keeps voice recordings (familiar.js) and the uploaded song (audio.js) in two small browser databases.
  const MEDIA_DBS = [['lumi-familiar', 'clips'], ['lumi-media', 'files']];
  const openDb = (name, store) => new Promise((res, rej) => {
    try {
      const r = indexedDB.open(name, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(store);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    } catch (e) { rej(e); }
  });
  const blobToUrl = (b) => new Promise((res) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = () => res(null); fr.readAsDataURL(b); });
  const urlToBlob = (u) => { const [head, data] = u.split(','); const type = (/data:([^;]+)/.exec(head) || [])[1] || ''; const bin = atob(data); return new Blob([Uint8Array.from(bin, (c) => c.charCodeAt(0))], { type }); };
  async function packValue(v) {
    if (v instanceof Blob) return { __blob: await blobToUrl(v) };
    if (v && typeof v === 'object' && !Array.isArray(v)) { const o = {}; for (const k of Object.keys(v)) o[k] = await packValue(v[k]); return o; }
    return v;
  }
  function unpackValue(v) {
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      if (typeof v.__blob === 'string') return urlToBlob(v.__blob);
      const o = {};
      Object.keys(v).forEach((k) => { o[k] = unpackValue(v[k]); });
      return o;
    }
    return v;
  }
  async function readMedia() {
    const out = {};
    for (const [name, store] of MEDIA_DBS) {
      try {
        const d = await openDb(name, store);
        const rows = await new Promise((res) => {
          const list = [];
          const req = d.transaction(store, 'readonly').objectStore(store).openCursor();
          req.onsuccess = () => { const c = req.result; if (!c) { res(list); return; } list.push([c.key, c.value]); c.continue(); };
          req.onerror = () => res(list);
        });
        out[name] = [];
        for (const [k, v] of rows) out[name].push([k, await packValue(v)]);
      } catch (e) { /* this browser keeps no media */ }
    }
    return out;
  }
  async function writeMedia(media) {
    for (const [name, store] of MEDIA_DBS) {
      const rows = media && media[name];
      if (!Array.isArray(rows)) continue;
      try {
        const d = await openDb(name, store);
        await new Promise((res) => {
          const t = d.transaction(store, 'readwrite');
          const st = t.objectStore(store);
          st.clear();
          rows.forEach(([k, v]) => { try { st.put(unpackValue(v), k); } catch (e) { /* skip a broken one */ } });
          t.oncomplete = res; t.onerror = res; t.onabort = res;
        });
      } catch (e) { /* storage blocked */ }
    }
    if (A.familiarReload) A.familiarReload();
    S.mineName = null;
  }
  const withMedia = () => state.backupMedia !== false;

  async function backupFile() {
    const when = new Date();
    const file = { app: 'lumi', kind: 'backup', version: 2, saved: when.toISOString(), child: state.childName || '', state };
    if (withMedia()) file.media = await readMedia();
    const name = `lumi-backup${state.childName ? '-' + state.childName.replace(/[^\w-]+/g, '') : ''}-${A.dateKey(when)}.json`;
    return { name, data: JSON.stringify(file) };
  }
  function done(text) {
    state.lastBackup = Date.now();
    save();
    S.backupMsg = { ok: true, text };
    render();
  }
  async function saveBackup() {
    S.backupMsg = { ok: true, text: 'Making the backup…' };
    render();
    const { name: filename, data } = await backupFile();
    let ok = false;
    // inside claude.ai the page asks the viewer to save the file
    if (window.claude && typeof window.claude.use === 'function') {
      try {
        const dl = await window.claude.use('downloads');
        if (dl) { await dl.save({ filename, data }); ok = true; }
      } catch (e) {
        if (e && e.code === 'declined') { S.backupMsg = { ok: false, text: 'Backup not saved.' }; render(); return; }
      }
    }
    if (!ok) {
      const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }
    done(`Saved ${filename}. Keep it somewhere safe, like your email or cloud drive.`);
  }
  // "Send to another tablet": the tablet's own share sheet (AirDrop, Nearby Share, WhatsApp, email…)
  async function sendBackup() {
    S.backupMsg = { ok: true, text: 'Making the backup…' };
    render();
    const { name, data } = await backupFile();
    let f = null;
    try { f = new File([data], name, { type: 'application/json' }); } catch (e) { f = null; }
    if (f && navigator.canShare && navigator.canShare({ files: [f] })) {
      try {
        await navigator.share({ files: [f], title: 'Lumi backup' });
        done('Sent. On the other tablet, open Lumi › Grown-ups › Child › Restore from a backup, and choose this file.');
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') { S.backupMsg = null; render(); return; }
      }
    }
    await saveBackup();
    S.backupMsg = { ok: true, text: `This tablet can't send files directly, so the backup was saved instead (${name}). Email or message it to yourself, then open it on the other tablet with Restore from a backup.` };
    render();
  }
  function readBackup(file) {
    const fr = new FileReader();
    fr.onload = () => {
      try {
        const f = JSON.parse(fr.result);
        if (!f || f.app !== 'lumi' || !f.state || typeof f.state !== 'object' || !f.state.profile) throw new Error('not a Lumi backup');
        const n = f.media ? Object.values(f.media).reduce((t, rows) => t + (Array.isArray(rows) ? rows.length : 0), 0) : 0;
        S.restore = { state: f.state, saved: f.saved, child: f.child || f.state.childName || '', media: f.media || null, mediaCount: n };
        S.backupMsg = null;
      } catch (e) {
        S.restore = null;
        S.backupMsg = { ok: false, text: "That file isn't a Lumi backup. Choose a file called lumi-backup-….json." };
      }
      render();
    };
    fr.readAsText(file);
  }
  function putState(saved) {
    // rebuild from fresh defaults, exactly as when Lumi starts, keeping the same state object
    const base = A.defaults();
    Object.keys(base).forEach((k) => {
      if (saved[k] === undefined) return;
      const isObj = base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]);
      base[k] = isObj ? Object.assign(base[k], saved[k]) : saved[k];
    });
    Object.keys(saved).forEach((k) => { if (!(k in base)) base[k] = saved[k]; });
    Object.keys(state).forEach((k) => delete state[k]);
    Object.assign(state, base);
    S.day = null;
    S.backupMsg = null;
    save();
    A.applyPrefs();
  }
  async function restore() {
    const r = S.restore;
    if (!r || !r.state) return;
    await takePoint('before');
    S.restore = null;
    if (r.media) await writeMedia(r.media);
    putState(r.state);
    go('menu', 'Backup restored.');
  }

  // ---------------------------------------------------------------- restore points
  // Once a day Lumi quietly keeps a copy of this child's things on the tablet (the last 3 days, and one
  // from just before a backup was restored), so a big mistake (a cleared week, a wrong backup) can be undone.
  const curKey = () => { try { const p = JSON.parse(localStorage.getItem(A.PROFILE_KEY) || 'null'); return A.saveKeyFor(p && p.current); } catch (e) { return 'lumi'; } };
  const pointsDb = () => openDb('lumi-points', 'points');
  function listPoints() {
    const pre = curKey() + '|';
    return pointsDb().then((d) => new Promise((res) => {
      const out = [];
      const req = d.transaction('points', 'readonly').objectStore('points').openCursor();
      req.onsuccess = () => { const c = req.result; if (!c) { res(out); return; } if (String(c.key).indexOf(pre) === 0) out.push({ key: c.key, saved: c.value.saved, kind: c.value.kind, child: c.value.child }); c.continue(); };
      req.onerror = () => res(out);
    })).catch(() => []);
  }
  function takePoint(kind) {
    const k = curKey() + '|' + (kind === 'before' ? 'before' : A.dateKey());
    const rec = { saved: Date.now(), kind: kind || 'day', child: state.childName || '', state: JSON.stringify(state) };
    return pointsDb().then((d) => new Promise((res) => {
      const t = d.transaction('points', 'readwrite');
      t.objectStore('points').put(rec, k);
      t.oncomplete = res; t.onerror = res;
    })).then(() => listPoints()).then((list) => {
      // keep the newest 3 daily copies
      const days = list.filter((p) => p.kind !== 'before').sort((a, b) => b.saved - a.saved).slice(3);
      if (!days.length) return null;
      return pointsDb().then((d) => new Promise((res) => { const t = d.transaction('points', 'readwrite'); days.forEach((p) => t.objectStore('points').delete(p.key)); t.oncomplete = res; t.onerror = res; }));
    }).catch(() => {});
  }
  function getPoint(key) {
    return pointsDb().then((d) => new Promise((res) => { const req = d.transaction('points', 'readonly').objectStore('points').get(key); req.onsuccess = () => res(req.result || null); req.onerror = () => res(null); })).catch(() => null);
  }
  A.takeRestorePoint = takePoint;
  // the first time Lumi opens each day (after setup), keep today's starting point
  setTimeout(() => {
    if (!state.setupDone || state.lastPoint === A.dateKey()) return;
    takePoint('day').then(() => { state.lastPoint = A.dateKey(); save(); });
  }, 2500);
  const loadPoints = () => listPoints().then((l) => { S.points = l.sort((a, b) => b.saved - a.saved); if (S.screen === 'cgChild') render(); });
  const whenText = (t) => {
    const d = new Date(t);
    const days = Math.round((new Date(A.dateKey()) - new Date(A.dateKey(d))) / 864e5);
    const time = d.toLocaleTimeString('en-SG', { hour: 'numeric', minute: '2-digit' });
    return days <= 0 ? `Today, ${time}` : days === 1 ? `Yesterday, ${time}` : d.toLocaleDateString('en-SG', { weekday: 'short', day: 'numeric', month: 'short' }) + ', ' + time;
  };
  async function usePoint() {
    const p = S.pointAsk && await getPoint(S.pointAsk.key);
    S.pointAsk = null;
    if (!p) { S.backupMsg = { ok: false, text: 'That copy is no longer on this tablet.' }; render(); return; }
    let saved = null;
    try { saved = JSON.parse(p.state); } catch (e) { saved = null; }
    if (!saved || !saved.profile) return;
    if (p.kind !== 'before') await takePoint('before');
    putState(saved);
    S.points = null;
    go('menu', 'Lumi is back to how it was.');
  }

  // ---------------------------------------------------------------- Grown-ups › Child: "Backup and offline"
  function pointsHtml() {
    if (!S.points) { loadPoints(); return '<p class="g-note">Looking…</p>'; }
    if (S.pointAsk) {
      return `<div class="restore-card"><b>Go back to ${esc(whenText(S.pointAsk.saved))}?</b>
        <span class="g-note">Everything since then is replaced (progress, timetable, words, settings). Lumi keeps a copy of now first, so you can come back.</span>
        <div class="row gap8"><button class="g-btn small danger" data-a="offPointUse">${ic('history', 16)}<span>Go back</span></button><button class="g-btn small outline" data-a="offPointNo">Cancel</button></div></div>`;
    }
    if (!S.points.length) return '<p class="g-note">Lumi keeps a copy each day. The first one appears tomorrow.</p>';
    return `<div class="row gap8 wrap">${S.points.map((p) => `<button class="partner-chip" data-a="offPoint" data-v="${esc(p.key)}">${ic('history', 16)}<span>${p.kind === 'before' ? 'Before the last restore' : esc(whenText(p.saved))}</span></button>`).join('')}</div>
      <p class="g-note">Lumi keeps a copy of the last 3 days on this tablet, in case something is changed by mistake.</p>`;
  }
  A.offlineHtml = () => {
    let off;
    if (installed()) off = `<p class="g-note ok-line">${ic('check', 16)} Lumi is on this tablet's home screen and works without internet.</p>`;
    else if (canOffline && S.offlineReady) {
      off = `<p class="g-note ok-line">${ic('check', 16)} Ready to work without internet.</p>
        ${installEvt ? `<button class="g-btn small" data-a="offInstall">${ic('upload', 16)}<span>Add Lumi to the home screen</span></button>`
          : `<p class="g-note">${ios ? 'On an iPad: open Lumi in Safari, tap Share, then "Add to Home Screen".' : 'Add it to the home screen from the browser menu ("Install app" or "Add to Home screen"). It then opens full-screen.'}</p>`}`;
    } else if (canOffline) off = '<p class="g-note">Getting Lumi ready to work without internet…</p>';
    else off = `<p class="g-note">To use Lumi without internet and add it to the home screen, open Lumi from its own web address (for example a free GitHub Pages site), then add it to the home screen.</p>`;
    const stale = !state.lastBackup || Date.now() - state.lastBackup > 30 * 864e5;
    const r = S.restore;
    const restoreCard = r ? `<div class="restore-card">
        <b>Restore this backup?</b>
        <span>${r.child ? esc(r.child) + ', s' : 'S'}aved ${r.saved ? esc(new Date(r.saved).toLocaleDateString('en-SG', { day: 'numeric', month: 'short', year: 'numeric' })) : 'earlier'}.</span>
        <span class="g-note">This replaces everything on this tablet: progress, timetable, words, stories, settings and photos${r.mediaCount ? `, plus ${r.mediaCount} recording${r.mediaCount > 1 ? 's' : ''} and songs` : ''}.</span>
        <div class="row gap8"><button class="g-btn small danger" data-a="offRestore">${ic('restart', 16)}<span>Restore</span></button><button class="g-btn small outline" data-a="offCancel">Cancel</button></div>
      </div>` : '';
    const msg = S.backupMsg ? `<p class="g-note backup-msg ${S.backupMsg.ok ? 'ok' : 'bad'}">${esc(S.backupMsg.text)}</p>` : '';
    return `<h2 class="g-h top-gap">Backup and offline</h2>
      ${off}
      <p class="g-note ${stale ? 'warn-line' : ''}">Last backup: <b>${ago(state.lastBackup)}</b>.${stale ? ' Everything is saved on this tablet only, so a backup keeps it safe if the tablet is reset or lost.' : ''}</p>
      <div class="row gap8 wrap"><button class="g-btn small" data-a="offBackup">${ic('upload', 16)}<span>Save a backup</span></button>
        <button class="g-btn small outline" data-a="offSend">${ic('send', 16)}<span>Send to another tablet</span></button>
        <label class="g-btn small outline file-btn">${ic('restart', 16)}<span>Restore from a backup</span><input type="file" accept=".json,application/json" data-file="backup"></label></div>
      ${msg}${restoreCard}
      <button class="check-row" data-a="offMedia" aria-pressed="${withMedia()}"><span class="box ${withMedia() ? 'on' : ''}">${withMedia() ? ic('check', 14) : ''}</span><span>Include voice recordings and music (bigger file)</span></button>
      <p class="g-note">The backup has progress, timetable, words, stories, photos and settings.</p>
      <div class="g-sub-h">Go back to an earlier day</div>
      ${pointsHtml()}`;
  };

  const prevFile = A.onFile;
  A.onFile = (name, file, el) => {
    if (name === 'backup') { readBackup(file); if (el) el.value = ''; return; }
    if (prevFile) prevFile(name, file, el);
  };
  Object.assign(A.ACTIONS, {
    offBackup: () => { saveBackup(); },
    offSend: () => { sendBackup(); },
    offMedia: () => { state.backupMedia = !withMedia(); save(); render(); },
    offPoint: (d) => { S.pointAsk = (S.points || []).find((p) => p.key === d.v) || null; render(); },
    offPointNo: () => { S.pointAsk = null; render(); },
    offPointUse: () => { usePoint(); },
    offRestore: () => { restore(); },
    offCancel: () => { S.restore = null; render(); },
    offInstall: () => {
      if (!installEvt) return;
      installEvt.prompt();
      installEvt.userChoice.finally(() => { installEvt = null; refresh(); });
    }
  });
})();

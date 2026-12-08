/*
  sharing.js
  Plans shared between home and school (or therapy). In Grown-ups › Timetable, "Share" turns the day's plan
  into a link and a QR code. On another tablet, the camera opens the link, Lumi asks for the Grown-ups
  password, and shows the plan with "Put it on…" choices. Nothing is uploaded: the whole plan is inside the
  link itself (squeezed small). Photos stay on the tablet that made them; their steps keep the name and icon.
  Steps that came in this way are marked "From School" (or whoever shared them) in the timetable.
*/
(function () {
  'use strict';
  const A = window.LumiApp;
  const { D, S, state, ic, esc, save, render, go, clone, uid, fmt, stepInfo, stepArt, showToast, dayName, todayKey, dateKey } = A;
  const API = () => A.builderApi;

  // Lumi's web address for links. When Lumi runs from its own address, links point there; otherwise
  // (opened as a file, inside another page, or in the app) they point to the GitHub Pages copy.
  A.HOME_URL = A.HOME_URL || 'https://makiyakinabe.github.io/lumi/';
  const framed = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
  const baseUrl = () => (/^https?:$/.test(location.protocol) && !framed && !/localhost|127\.0\.0\.1/.test(location.hostname) ? location.origin + location.pathname : A.HOME_URL);

  // ---------------------------------------------------------------- packing a plan into a short code
  const b64 = (bytes) => { let s = ''; bytes.forEach((b) => { s += String.fromCharCode(b); }); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64 = (t) => { const s = atob(t.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((t.length + 3) % 4)); return Uint8Array.from(s, (c) => c.charCodeAt(0)); };
  async function squeeze(bytes, how) {
    const cs = new CompressionStream(how);
    const buf = await new Response(new Blob([bytes]).stream().pipeThrough(cs)).arrayBuffer();
    return new Uint8Array(buf);
  }
  async function unsqueeze(bytes, how) {
    const ds = new DecompressionStream(how);
    const buf = await new Response(new Blob([bytes]).stream().pipeThrough(ds)).arrayBuffer();
    return new Uint8Array(buf);
  }
  function packStep(e) {
    const o = { t: e.time };
    if (e.custom) {
      const c = state.customSteps[e.custom] || {};
      o.c = [c.label || 'My step', c.icon || 'star', c.tint || '#FFF1C2', c.voice || ''];
    } else o.i = e.id;
    if (e.label) o.l = e.label;
    if (e.voice) o.v = e.voice;
    if (e.check && e.check.length) o.k = e.check;
    return o;
  }
  async function encodePlan(plan, from, day) {
    const json = JSON.stringify({ v: 1, f: from || '', d: day || '', s: plan.map(packStep) });
    const raw = new TextEncoder().encode(json);
    if (typeof CompressionStream === 'function') {
      try { return 'z' + b64(await squeeze(raw, 'deflate-raw')); } catch (e) { /* not supported here */ }
    }
    return 'j' + b64(raw);
  }
  async function decodePlan(code) {
    const c = String(code || '').trim();
    const m = /[#&?]plan=([A-Za-z0-9_-]+)/.exec(c);
    const t = m ? m[1] : /^[zj][A-Za-z0-9_-]+$/.test(c) ? c : '';
    if (!t) throw new Error('no code');
    let bytes = unb64(t.slice(1));
    if (t[0] === 'z') bytes = await unsqueeze(bytes, 'deflate-raw');
    const p = JSON.parse(new TextDecoder().decode(bytes));
    if (!p || !Array.isArray(p.s) || !p.s.length) throw new Error('empty');
    p.s = p.s.filter((s) => s && /^\d{1,2}:\d{2}$/.test(s.t) && (s.c || D.STEPS[s.i])).slice(0, 40);
    if (!p.s.length) throw new Error('empty');
    return p;
  }
  A.sharePlanCode = { encodePlan, decodePlan };

  // ---------------------------------------------------------------- Share pop-up in the timetable
  const WHO = ['Home', 'School', 'Therapy'];
  const sh = () => S.share || (S.share = { open: false, from: state.shareFrom || 'Home', code: '', busy: false, paste: '', msg: '' });
  async function makeCode() {
    const s = sh();
    const plan = API().bPlan();
    s.busy = true;
    s.code = plan.length ? await encodePlan(plan, s.from, dayName(S.bDay)) : '';
    s.busy = false;
    s.for = S.bDay + '|' + s.from + '|' + plan.length;
    if (S.screen === 'builder') render();
  }
  const link = () => baseUrl() + '#plan=' + sh().code;
  A.shareBtnHtml = () => {
    const s = sh();
    const plan = API().bPlan();
    if (s.open && s.for !== S.bDay + '|' + s.from + '|' + plan.length && !s.busy) makeCode();
    const qr = s.code && window.LumiQR ? window.LumiQR.svg(link(), { size: 210, level: 'L', label: `QR code for ${dayName(S.bDay)}'s plan` }) : '';
    return `<div class="copy-wrap"><button class="g-btn small outline ${s.open ? 'on' : ''}" data-a="shOpen" aria-expanded="${s.open}">${ic('qr', 16)}<span>Share</span></button>
      ${s.open ? `<div class="copy-pop share-pop" role="dialog" aria-label="Share ${dayName(S.bDay)}">
        <b>Share ${dayName(S.bDay)}'s plan</b>
        ${plan.length ? `<div class="sh-row">
          <div class="sh-qr">${qr || `<span class="g-note">${s.busy ? 'Making the code…' : 'Too many steps for one code.'}</span>`}</div>
          <div class="col gap8 grow">
            <span class="g-note">Scan with the other tablet's camera. Lumi opens and asks before adding it.</span>
            <div class="g-field"><span>Shared by</span><div class="row gap6 wrap">${WHO.map((w) => `<button class="partner-chip ${s.from === w ? 'on' : ''}" data-a="shFrom" data-v="${w}" aria-pressed="${s.from === w}"><span>${w}</span></button>`).join('')}</div></div>
            <div class="row gap8 wrap"><button class="g-btn small" data-a="shSend" ${s.code ? '' : 'disabled'}>${ic('upload', 16)}<span>Send link</span></button><button class="g-btn small outline" data-a="shCopy" ${s.code ? '' : 'disabled'}>${ic('copy', 16)}<span>Copy link</span></button></div>
          </div></div>
          <span class="g-note">Photos stay on this tablet. Steps keep their name, time and checklist.</span>`
          : `<span class="g-note">${dayName(S.bDay)} has no steps yet.</span>`}
        <div class="sh-in">
          <b>Got a plan from someone?</b>
          <div class="row gap8"><input id="f-plancode" class="g-input grow" type="text" data-input="planPaste" value="${esc(s.paste)}" placeholder="Paste the link or code" aria-label="Paste a shared plan link"><button class="g-btn small" data-a="shOpenCode">Open</button></div>
          ${s.msg ? `<span class="g-error">${esc(s.msg)}</span>` : ''}
        </div>
      </div>` : ''}</div>`;
  };

  // ---------------------------------------------------------------- a plan arrives
  async function receive(code) {
    try {
      const p = await decodePlan(code);
      const today = todayKey();
      S.inPlan = { plan: p, days: [D.DAYS.some((d) => d.short === p.d || d.name === p.d) ? (D.DAYS.find((d) => d.short === p.d || d.name === p.d) || {}).id : today], mode: 'replace', today: false };
      if (S.share) { S.share.open = false; S.share.msg = ''; S.share.paste = ''; }
      if (S.screen === 'builder') render(); else go('builder');
      return true;
    } catch (e) {
      if (S.share) { S.share.msg = "That doesn't look like a Lumi plan. Copy the whole link and try again."; render(); }
      return false;
    }
  }
  A.receivePlan = receive;
  function unpack(s, from) {
    const e = { uid: uid(), stars: 1, time: s.t.length === 4 ? '0' + s.t : s.t };
    if (s.c) {
      const [label, icon, tint, voice] = s.c;
      let cid = Object.keys(state.customSteps).find((k) => { const c = state.customSteps[k]; return c.label === label && c.icon === icon; });
      if (!cid) { cid = 'c' + uid(); state.customSteps[cid] = { label: String(label).slice(0, 20), voice: String(voice || label).slice(0, 80), icon: A.ICONS && !A.ICONS[icon] ? 'star' : icon, tint: /^#[0-9a-f]{6}$/i.test(tint) ? tint : '#FFF1C2', photo: null }; }
      e.custom = cid;
    } else e.id = s.i;
    if (s.l) e.label = String(s.l).slice(0, 20);
    if (s.v) e.voice = String(s.v).slice(0, 80);
    if (Array.isArray(s.k)) e.check = s.k.filter((k) => typeof k === 'string' && (D.CHECK_ITEMS[k] || k.indexOf('txt:') === 0)).slice(0, 12);
    if (from && from !== 'Home') e.from = String(from).slice(0, 14);
    return e;
  }
  A.planInHtml = () => {
    const r = S.inPlan;
    if (!r) return '';
    const p = r.plan;
    const list = p.s.map((s) => {
      const info = s.c ? { label: s.c[0], icon: s.c[1], tint: s.c[2] } : stepInfo({ id: s.i, label: s.l });
      return `<li><span class="tl-time">${fmt(s.t)}</span><span class="lib-ic" style="background:${esc(info.tint)}">${ic(info.icon, 20)}</span><span>${esc(s.l || info.label)}</span></li>`;
    }).join('');
    const days = D.DAYS.map((d) => { const on = r.days.includes(d.id); return `<button class="partner-chip ${on ? 'on' : ''}" data-a="inDay" data-v="${d.id}" aria-pressed="${on}"><span>${d.short}</span></button>`; }).join('');
    return `<div class="pin-veil in-veil" role="dialog" aria-label="A shared plan"><div class="pg-card in-card">
      <div class="row gap12"><span class="pg-ic">${ic('calendar', 40)}</span><div class="col"><b class="pg-title">A plan from ${esc(p.f || 'someone')}</b><span class="g-note">${p.d ? esc(p.d) + ' · ' : ''}${p.s.length} step${p.s.length > 1 ? 's' : ''}</span></div></div>
      <ul class="in-list">${list}</ul>
      <div class="g-field"><span>Put it on</span><div class="row gap6 wrap">${days}<button class="partner-chip ${r.today ? 'on' : ''}" data-a="inToday" aria-pressed="${r.today}"><span>Today only</span></button></div></div>
      <div class="g-field"><span>The day's own steps</span><div class="seg">${[['replace', 'Replace them'], ['add', 'Keep them too']].map(([v, n]) => `<button class="seg-opt ${r.mode === v ? 'on' : ''}" data-a="inMode" data-v="${v}" aria-pressed="${r.mode === v}">${n}</button>`).join('')}</div></div>
      <div class="row gap12"><button class="g-btn" data-a="inAdd" ${r.days.length || r.today ? '' : 'disabled'}>${ic('check', 18)}<span>Add the plan</span></button><button class="g-link" data-a="inCancel">Not now</button></div>
    </div></div>`;
  };
  function addPlan() {
    const r = S.inPlan;
    if (!r) return;
    const make = () => r.plan.s.map((s) => unpack(s, r.plan.f));
    const sort = API().sortDay;
    const merge = (old) => sort((r.mode === 'add' ? (old || []) : []).concat(make()));
    const names = [];
    if (r.today) {
      const base = state.todayOnly && state.todayOnly.date === dateKey() ? state.todayOnly.steps : (state.week[todayKey()] || []).map((e) => clone(e));
      state.todayOnly = { date: dateKey(), steps: merge(base) };
      names.push('today');
    }
    r.days.forEach((d) => { state.week[d] = merge(state.week[d]); names.push(dayName(d)); });
    S.inPlan = null;
    if (r.days.length) S.bDay = r.days[0];
    else { S.bDay = todayKey(); S.bToday = true; }
    save();
    render();
    showToast(`<span>Added to ${names.join(', ')}</span>`, 'toast-g');
  }

  // a link like …/#plan=z… opens the plan (after the Grown-ups password)
  function fromHash() {
    const h = location.hash || '';
    if (h.indexOf('#plan=') !== 0) return;
    const code = h;
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
    const open = () => receive(code);
    // wait until setup is finished and the app has started
    if (!state.setupDone) { S.pendingPlan = code; return; }
    setTimeout(open, 400);
  }
  A.pendingPlanCheck = () => { if (S.pendingPlan && state.setupDone) { const c = S.pendingPlan; S.pendingPlan = null; setTimeout(() => receive(c), 300); } };
  window.addEventListener('hashchange', fromHash);
  setTimeout(fromHash, 0);

  // ---------------------------------------------------------------- actions
  const prevInput = A.onInput;
  A.onInput = (key, v, el) => {
    if (prevInput) prevInput(key, v, el);
    if (key === 'planPaste') sh().paste = v;
  };
  Object.assign(A.ACTIONS, {
    shOpen: () => { const s = sh(); s.open = !s.open; s.msg = ''; S.bCopyOpen = false; if (s.open) makeCode(); render(); },
    shFrom: (d) => { sh().from = d.v; state.shareFrom = d.v; save(); makeCode(); },
    shCopy: () => {
      const t = link();
      const done = () => showToast('<span>Link copied. Paste it in a message or email.</span>', 'toast-g');
      try { navigator.clipboard.writeText(t).then(done, () => { prompt('Copy this link:', t); }); } catch (e) { prompt('Copy this link:', t); }
    },
    shSend: () => {
      const t = link();
      const title = `Lumi plan: ${dayName(S.bDay)}`;
      if (navigator.share) { navigator.share({ title, text: `${title} (open on the tablet with Lumi)`, url: t }).catch(() => {}); return; }
      A.ACTIONS.shCopy();
    },
    shOpenCode: () => { const v = (document.getElementById('f-plancode') || {}).value || sh().paste; receive(v); },
    inDay: (d) => { const r = S.inPlan; const i = r.days.indexOf(d.v); if (i >= 0) r.days.splice(i, 1); else r.days.push(d.v); render(); },
    inToday: () => { S.inPlan.today = !S.inPlan.today; render(); },
    inMode: (d) => { S.inPlan.mode = d.v; render(); },
    inAdd: () => addPlan(),
    inCancel: () => { S.inPlan = null; render(); }
  });
  // closing the Copy pop-up closes Share too, and the other way round
  const copyOpen = A.ACTIONS.bCopyOpen;
  if (copyOpen) A.ACTIONS.bCopyOpen = (d, el) => { if (S.share) S.share.open = false; return copyOpen(d, el); };
})();

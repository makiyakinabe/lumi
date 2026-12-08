/*
  plus.js
  1. This week at a glance: four big numbers (games, feelings, routine steps, talk messages) and a 7-day
     strip, on Grown-ups › Overview and at the top of Progress.
  2. Celebrations: Big, Small (no confetti, softer chimes) or None (no pop-ups, quiet chimes).
  3. Play time: a limit for each sitting and a bedtime. Two minutes before, Lumi says so; then Lumi rests.
     Games, stories and Fun rest too, but Talk, Calm and My day always stay open. Only a grown-up can add
     more time (press and hold, then the password).
  4. Voice: how Lumi says names and local words ("Say it like this"), and which English accent to prefer.
  5. First-run setup in 3 steps: About your child, Sound and look, What Lumi helps with.
  6. A gentle nudge on Overview when there has been no backup for a month.
*/
(function () {
  'use strict';
  const A = window.LumiApp;
  const { D, L, S, state, stage, ic, esc, save, render, go, say, dateKey, fmt, toMin, fromMin, nowMin } = A;

  const seg = (items, cur, action) => `<div class="seg" role="group">${items.map(([v, label]) => `<button class="seg-opt ${String(cur) === String(v) ? 'on' : ''}" data-a="${action}" data-v="${v}" aria-pressed="${String(cur) === String(v)}">${label}</button>`).join('')}</div>`;
  const kid = () => esc(state.childName || 'your child');

  // ================================================================ 1. This week at a glance
  function lastDays(n) {
    const out = [];
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      out.push({ key: dateKey(d), short: D.DAYS[(d.getDay() + 6) % 7].short, data: state.log[dateKey(d)] || {} });
    }
    return out;
  }
  const n = (v) => (v && typeof v === 'object' ? Object.values(v).reduce((a, b) => a + b, 0) : v || 0);
  const sum = (days, keys) => days.reduce((t, d) => t + keys.reduce((s, k) => s + n(d.data[k]), 0), 0);
  const BUSY = ['steps', 'checklists', 'talk', 'calm', 'games', 'tutorials', 'together', 'stories', 'petCare', 'feelings'];
  A.glanceHtml = (where) => {
    const week = lastDays(7);
    const prev = lastDays(14).slice(0, 7);
    const tiles = [
      ['puzzle', ['games', 'together'], 'games played', '#E7F3E1', '#3F6E31'],
      ['heart', ['feelings'], 'feelings shared', '#F1ECFB', '#5B45A8'],
      ['calendar', ['steps', 'checklists'], 'routine steps', '#E1ECF7', '#3E6E9A'],
      ['chat', ['talk'], 'talk messages', '#DDF0EC', '#2F7E79']
    ].map(([icon, keys, label, tint, ink]) => {
      const a = sum(week, keys);
      const b = sum(prev, keys);
      const trend = a > b ? `<span class="gl-up">${ic('up', 14)}${a - b}</span>` : '';
      return `<div class="gl-tile" style="--gt:${tint};--gi:${ink}"><span class="gl-ic">${ic(icon, 24)}</span><b class="gl-num">${a}</b><span class="gl-label">${label}</span>${trend}</div>`;
    }).join('');
    const max = Math.max(3, ...week.map((d) => sum([d], BUSY)));
    const strip = week.map((d, i) => {
      const v = sum([d], BUSY);
      const f = Object.entries(d.data.feelings || {}).sort((x, y) => y[1] - x[1])[0];
      const lvl = v ? Math.max(1, Math.ceil((v / max) * 3)) : 0;
      const today = i === week.length - 1;
      return `<div class="gl-day ${today ? 'today' : ''}" title="${esc(d.short)}: ${v} thing${v === 1 ? '' : 's'} with Lumi">
        <span class="gl-face">${f && D.FEELINGS[f[0]] ? L.face(f[0], 26) : ''}</span>
        <span class="gl-dot l${lvl}"></span><span class="gl-d">${today && where !== 'side' ? 'Today' : esc(d.short)}</span></div>`;
    }).join('');
    const used = week.filter((d) => sum([d], BUSY) || n(d.data.minutes)).length;
    return `<div class="glance ${where || ''}">
      <div class="gl-tiles">${tiles}</div>
      <div class="gl-strip" aria-label="Days with Lumi this week: ${used} of 7">${strip}</div>
      <span class="g-note gl-foot">${used}/7 days with Lumi${used ? ' · bigger dot = more done · face = feeling shared most' : ''}</span>
    </div>`;
  };

  // ================================================================ 2. Celebrations
  const cel = () => state.settings.celebrate || 'big';
  function applyCel() {
    const c = cel();
    stage.classList.toggle('cel-small', c === 'small');
    stage.classList.toggle('cel-none', c === 'none');
  }
  // chimes: softer and less sudden when celebrations are small or off (app.js tone() asks this)
  A.toneScale = () => (cel() === 'none' ? 0.35 : cel() === 'small' ? 0.6 : 1);
  A.celebrateHtml = () => `<div class="g-field"><span>Celebrations</span>${seg([['big', 'Big'], ['small', 'Small'], ['none', 'None']], cel(), 'pcCel')}
    <span class="g-note">${{ big: 'Confetti, sparkles and happy chimes.', small: 'No confetti or flashing. Soft chimes.', none: 'No pop-ups or confetti. Quiet chimes. Stars and badges still count.' }[cel()]}</span></div>`;

  // ================================================================ 3. Play time
  const pt = () => state.playTime || (state.playTime = { mins: 0, bed: '', wake: '07:00', used: 0, lastAt: 0 });
  // screens that never rest: talking, calming down and the real-life day
  const ALWAYS = ['talk', 'calm', 'routine', 'end', 'schedule', 'nownext', 'feelings', 'mycard', 'outkit', 'rest', 'tomorrow'];
  const isGrown = (s) => /^(builder|cg)/.test(s || '');
  const isPlay = (s) => !!s && !ALWAYS.includes(s) && !isGrown(s) && !['setup', 'intro', 'who'].includes(s);
  function bedNow() {
    const p = pt();
    if (!p.bed || !/^\d{2}:\d{2}$/.test(p.bed)) return false;
    if (p.okUntil && Date.now() < p.okUntil) return false;
    const now = nowMin();
    const bed = toMin(p.bed);
    const wake = toMin(p.wake || '07:00');
    return bed > wake ? now >= bed || now < wake : now >= bed && now < wake;
  }
  const limitMin = () => (pt().mins ? pt().mins + (pt().extra || 0) : 0);
  function timeUp() {
    const p = pt();
    if (p.okUntil && Date.now() < p.okUntil) return false;
    return !!limitMin() && p.used >= limitMin() * 60;
  }
  const resting = () => !!state.setupDone && (bedNow() || timeUp());
  A.resting = resting;
  function rest() {
    if (S.screen === 'rest' || !isPlay(S.screen)) return;
    if (window.LumiAudio && window.LumiAudio.playing) window.LumiAudio.stop();
    go('rest');
  }
  // count the minutes the child plays (not Talk, Calm or My day, and not while the tablet is idle)
  setInterval(() => {
    const p = pt();
    if (!state.setupDone || (!p.mins && !p.bed)) return;
    const now = Date.now();
    if (p.lastAt && now - p.lastAt > 30 * 60000) { p.used = 0; p.extra = 0; p.warned = false; } // a fresh sitting after a long break
    const active = document.visibilityState === 'visible' && isPlay(S.screen) && !S.paused && now - (S.lastInput || 0) < 120000;
    if (active) { p.used = (p.used || 0) + 15; p.lastAt = now; save(); }
    if (p.mins && !p.warned && active && limitMin() * 60 - p.used <= 120 && limitMin() * 60 - p.used > 0) {
      p.warned = true;
      save();
      if (A.showReminder) A.showReminder(ic('hourglass', 44), '2 more minutes, then Lumi needs a rest.', `2 more minutes${state.childName ? ', ' + state.childName : ''}. Then Lumi needs a rest.`);
      say('2 more minutes. Then Lumi needs a rest.');
    }
    if (resting()) rest();
  }, 15000);
  // nothing playful opens while Lumi rests (Grown-ups still asks for the password)
  const prevGate = A.gateGo;
  A.gateGo = (screen, voice, opts) => {
    if (resting() && isPlay(screen)) {
      if (S.screen !== 'rest') go('rest');
      return true;
    }
    if (screen === 'rest' && !resting()) { go('home'); return true; }
    return prevGate ? prevGate(screen, voice, opts) : false;
  };
  A.PARENT.rest = 'rest';
  A.VOICE.rest = () => (bedNow() ? `Lumi is sleeping now. Goodnight${state.childName ? ', ' + state.childName : ''}. You can still talk, or calm down with Lumi.` : `That's all the play time for now. Lumi needs a rest. You can still talk, or calm down with Lumi.`);
  A.SCREENS.rest = () => {
    const bed = bedNow();
    const wake = fmt(pt().wake || '07:00');
    return `
<section class="screen rest-screen" aria-label="Lumi is resting">
  <div class="rest-sky">${[[12, 18], [26, 30], [70, 12], [84, 26], [58, 22], [40, 10], [92, 44]].map(([x, y], i) => `<i class="mh-star" style="left:${x}%;top:${y}%;animation-delay:${i * 0.6}s"></i>`).join('')}<div class="mh-moon"></div></div>
  <div class="rest-main">
    <div class="rest-lumi">${L.svg({ look: A.lookWith(), mood: 'sleepy', size: 230 })}<span class="rest-z">z<small>z</small></span></div>
    <div class="col rest-words">
      <h1 class="rest-title">${bed ? 'Lumi is sleeping' : 'Lumi is having a rest'}</h1>
      <p class="rest-sub">${bed ? `Goodnight${state.childName ? ', ' + kid() : ''}! Lumi wakes up at ${esc(wake)}.` : `Play time is finished for now. See you later${state.childName ? ', ' + kid() : ''}!`}</p>
      <p class="rest-still">You can still:</p>
      <div class="rest-btns">
        <button class="rest-btn" data-a="nav" data-to="talk">${ic('kTalk', 54)}<span>Talk</span></button>
        <button class="rest-btn" data-a="nav" data-to="calm">${ic('kCalm', 54)}<span>Calm</span></button>
        <button class="rest-btn" data-a="nav" data-to="schedule">${ic('kDay', 54)}<span>My day</span></button>
      </div>
    </div>
  </div>
  <button class="rest-grown hold-btn" data-hold="cgRest" aria-label="Grown-ups: press and hold">${ic('kLock', 30)}<span>Grown-ups: press and hold</span><span class="hold-fill"></span></button>
</section>`;
  };
  // the grown-up's choices after unlocking
  A.PARENT.cgRest = 'rest';
  A.VOICE.cgRest = () => '';
  A.SCREENS.cgRest = () => `
<section class="screen grownup" aria-label="Play time">
  ${A.gHeader('cgRest')}
  <div class="g-panel grow center-col">
    <div class="pt-card">
      <span class="pg-ic">${ic('hourglass', 52)}</span>
      <h2 class="g-h big-h">${bedNow() ? `It's after Lumi's bedtime (${esc(fmt(pt().bed))})` : `Play time is up (${limitMin()} minutes)`}</h2>
      <p class="g-note">Talk, Calm and My day stay open while Lumi rests.</p>
      <div class="row gap12 wrap center">
        <button class="g-btn" data-a="ptMore" data-v="10">${ic('plus', 18)}<span>10 more minutes</span></button>
        <button class="g-btn" data-a="ptMore" data-v="30">${ic('plus', 18)}<span>30 more minutes</span></button>
        <button class="g-btn outline" data-a="ptMore" data-v="day">No limit until tomorrow</button>
      </div>
      <div class="row gap16 center"><button class="g-link" data-a="ptKeep">Keep resting</button><button class="g-link" data-a="ptSettings">Change play time</button></div>
    </div>
  </div>
</section>`;
  A.playTimeHtml = () => {
    const p = pt();
    const left = limitMin() ? Math.max(0, Math.ceil((limitMin() * 60 - (p.used || 0)) / 60)) : 0;
    return `<h2 class="g-h top-gap">Play time</h2>
      <p class="g-note">Lumi rests when time is up. Talk, Calm and My day always stay open.</p>
      <div class="g-field"><span>Each time (minutes of games, stories and Fun)</span>${seg([[0, 'No limit'], [15, '15'], [20, '20'], [30, '30'], [45, '45'], [60, '60']], p.mins || 0, 'ptMins')}</div>
      ${p.mins ? `<p class="g-note">${resting() && !bedNow() ? 'Lumi is resting now.' : `About ${left} minute${left === 1 ? '' : 's'} left this time.`} A new time starts after 30 minutes away.</p>` : ''}
      <div class="g-field"><span>Lumi's bedtime</span><div class="row gap8 wrap">${seg([['', 'Off'], ['19:30', '7:30'], ['20:00', '8:00'], ['20:30', '8:30'], ['21:00', '9:00']], p.bed || '', 'ptBed')}<input class="g-input pt-time" type="time" data-input="ptBed" value="${esc(p.bed || '')}" aria-label="Bedtime"></div></div>
      ${p.bed ? `<div class="g-field"><span>Lumi wakes up at</span><input class="g-input pt-time" type="time" data-input="ptWake" value="${esc(p.wake || '07:00')}" aria-label="Wake-up time"></div>` : ''}
      ${(p.okUntil && Date.now() < p.okUntil) ? `<p class="g-note">No limit until tomorrow. <button class="g-link" data-a="ptReset">Turn the limit back on</button></p>` : ''}`;
  };

  // ================================================================ 4. Voice: say it like this, accents
  // Lumi's tablet voices often say names and Singlish words oddly ("Xin" as "zin"). Grown-ups type how
  // it should sound; Lumi swaps it in just before speaking (the words on screen stay the same).
  const words = () => (Array.isArray(state.sayLike) ? state.sayLike : (state.sayLike = []));
  const reEsc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let uni = true;
  try { new RegExp('\\p{L}', 'u'); } catch (e) { uni = false; }
  const edge = uni ? '[^\\p{L}\\p{N}]' : '[^A-Za-z0-9\\u00C0-\\uFFFF]';
  function swap(text, w, s) {
    if (!w || !s) return text;
    try { return text.replace(new RegExp(`(^|${edge})(${reEsc(w)})(?=$|${edge})`, uni ? 'giu' : 'gi'), (m, a) => a + s); } catch (e) { return text; }
  }
  A.sayFix = (text) => {
    let t = String(text || '');
    if (state.childName && state.nameSay) t = swap(t, state.childName, state.nameSay);
    words().forEach((x) => { t = swap(t, x.w, x.s); });
    return t;
  };
  // the English accent: Singapore English first when the tablet has it
  const ACCENTS = [['auto', 'Best on this tablet', ''], ['SG', 'Singapore', 'en-SG'], ['GB', 'British', 'en-GB'], ['US', 'American', 'en-US'], ['AU', 'Australian', 'en-AU'], ['IN', 'Indian', 'en-IN']];
  const langOf = (v) => String(v.lang || '').replace('_', '-').toUpperCase();
  A.accentScore = (v) => {
    const a = state.settings.accent || 'auto';
    const l = langOf(v);
    if (a === 'auto') return l === 'EN-SG' ? 2.5 : 0;
    const want = (ACCENTS.find((x) => x[0] === a) || [])[2];
    return want && l === want.toUpperCase() ? 20 : 0;
  };
  A.nameSayHtml = () => `<div class="g-field"><span>Lumi says the name like (optional)</span><div class="row gap8"><input id="f-namesay" class="g-input grow" type="text" data-input="nameSay" value="${esc(state.nameSay || '')}" maxlength="30" placeholder="${state.childName ? 'e.g. ' + esc(state.childName) : 'How it sounds'}"><button class="g-btn small outline" data-a="vxTestName">${ic('speaker', 16)}<span>Hear it</span></button></div></div>`;
  A.voiceExtrasHtml = () => {
    const have = (A.voiceList ? A.voiceList() : []).map(langOf);
    const a = state.settings.accent || 'auto';
    const acc = ACCENTS.map(([id, name, code]) => {
      const ok = !code || have.includes(code.toUpperCase());
      return `<button class="partner-chip ${a === id ? 'on' : ''} ${ok ? '' : 'off'}" data-a="vxAccent" data-v="${id}" aria-pressed="${a === id}" ${ok ? '' : 'title="Not on this tablet"'}><span>${name}</span></button>`;
    }).join('');
    const list = words().map((x, i) => `<div class="vx-row"><b>${esc(x.w)}</b>${ic('arrow', 14)}<span class="grow">${esc(x.s)}</span><button class="mini-btn" data-a="vxHear" data-v="${i}" aria-label="Hear ${esc(x.w)}">${ic('speaker', 16)}</button><button class="mini-btn" data-a="vxDel" data-v="${i}" aria-label="Remove ${esc(x.w)}">${ic('x', 16)}</button></div>`).join('');
    const nw = S.vxNew || (S.vxNew = { w: '', s: '' });
    return `<div class="g-field"><span>English accent</span><div class="row gap6 wrap">${acc}</div>
        ${a !== 'auto' && !have.includes(((ACCENTS.find((x) => x[0] === a) || [])[2] || '').toUpperCase()) ? '<span class="g-note">This tablet has no voice for that accent yet, so Lumi uses the closest one.</span>' : ''}</div>
      <div class="g-field"><span>Say it like this (names and local words)</span>
        ${list || '<span class="g-note">For example: Xin → Shin, Ah Ma → Ah Mah, kopi → koh pee.</span>'}
        <div class="row gap8"><input id="f-vxw" class="g-input grow" type="text" data-input="vxW" value="${esc(nw.w)}" maxlength="30" placeholder="Word" aria-label="Word"><input id="f-vxs" class="g-input grow" type="text" data-input="vxS" value="${esc(nw.s)}" maxlength="40" placeholder="Sounds like" aria-label="Sounds like">
          <button class="mini-btn bordered" data-a="vxTry" aria-label="Hear it">${ic('speaker', 16)}</button><button class="g-btn small" data-a="vxAdd">${ic('plus', 16)}<span>Add</span></button></div>
      </div>`;
  };

  // ================================================================ 5. Setup in 3 steps
  const focusSetup = A.SCREENS.setup; // focus.js: step 2 is "What should Lumi help with?"
  const dots = (k) => `<div class="su-steps" aria-label="Step ${k} of 3">${[1, 2, 3].map((i) => `<span class="${i === k ? 'on' : i < k ? 'done' : ''}">${i < k ? ic('check', 14) : i}</span>`).join('<i></i>')}<b>Step ${k} of 3</b></div>`;
  const SOUND = { on: { sounds: true, musicVolume: 0.6, celebrate: 'big' }, soft: { sounds: true, musicVolume: 0.3, celebrate: 'small' }, off: { sounds: false, musicVolume: 0.3, celebrate: 'small' } };
  const soundNow = () => (!state.settings.sounds ? 'off' : state.settings.musicVolume <= 0.35 ? 'soft' : 'on');
  A.SCREENS.setup = () => {
    const step = S.setupStep || 1;
    if (step >= 3) {
      S.setupStep = 2;
      const html = focusSetup();
      S.setupStep = 3;
      return html.replace('<section class="screen grownup setup" aria-label="What Lumi helps with">', `<section class="screen grownup setup" aria-label="What Lumi helps with">${dots(3)}`);
    }
    const p = state.profile;
    const head = (title, sub, mood) => `<div class="row gap16 su-head">${L.svg({ look: A.lookWith(), mood: mood || 'happy', wave: step === 1, size: 84 })}
      <div class="col grow"><h1 class="g-title big">${title}</h1><span class="g-sub">${sub}</span></div>${dots(step)}</div>`;
    if (step === 1) {
      const ages = Object.keys(D.AGES).map((k) => {
        const a = D.AGES[k];
        const look = k === 'teen' ? { color: 'cocoa', head: 'phones' } : k === 'little' ? { color: 'pink', head: 'bow' } : {};
        return `<button class="age-card su-age ${p.age === k ? 'on' : ''}" data-a="setupAge" data-v="${k}" aria-pressed="${p.age === k}">
          <span class="age-lumi">${L.svg({ look: A.lookWith(look), mood: 'happy', size: 130 })}</span>
          <span class="age-name">${a.name}</span><span class="age-range">Ages ${a.range}</span><span class="g-note">${a.note}</span></button>`;
      }).join('');
      return `
<section class="screen grownup setup su" aria-label="Set up Lumi: about your child">
  ${head('Welcome to Lumi', 'For grown-ups. Three quick steps, and you can change everything later.', 'excited')}
  <div class="g-h">Who is playing?</div>
  <div class="row gap16">${ages}</div>
  <div class="row gap24 su-me">
    <div class="col gap12 grow">
      <label class="g-field"><span>Child's name (Lumi says it)</span><input id="f-setup-name" type="text" data-input="childName" value="${esc(state.childName)}" maxlength="20" placeholder="Optional"></label>
      ${A.nameSayHtml()}
    </div>
    <div class="g-field su-photo"><span>Photo (optional)</span>
      <div class="photo-row"><span class="photo-box">${state.childPhoto ? `<img src="${state.childPhoto}" alt="">` : ic('camera', 30)}</span>
        <div class="col gap8"><label class="g-btn outline file-btn">${ic('camera', 18)}<span>${state.childPhoto ? 'Change' : 'Add a photo'}</span><input type="file" accept="image/*" data-photo="child"></label>
        <span class="g-note">Shows on the home screen. Stays on this tablet.</span></div></div></div>
  </div>
  <div class="row between su-foot">
    <span class="g-note">${ic('lock', 14)} Saved on this tablet only.</span>
    <button class="g-btn big-g" data-a="suNext"><span>Next</span>${ic('chev', 22)}</button>
  </div>
</section>`;
    }
    const levels = [1, 2, 3].map((k) => `<button class="seg-opt ${p.level === k ? 'on' : ''}" data-a="setupLevel" data-v="${k}" aria-pressed="${p.level === k}">${D.LEVELS[k]}</button>`).join('');
    return `
<section class="screen grownup setup su" aria-label="Set up Lumi: sound and look">
  ${head('Sound and look', `How Lumi should sound and look for ${kid()}.`)}
  <div class="row gap24 su-two">
    <div class="col gap12 grow">
      <div class="g-field"><span>Sounds and music</span>${seg([['on', 'On'], ['soft', 'Soft'], ['off', 'Off']], soundNow(), 'suSound')}</div>
      <div class="g-field"><span>Lumi talks</span><div class="row gap8">${seg([['on', 'Yes'], ['off', 'No, just words']], state.settings.voice ? 'on' : 'off', 'suVoice')}<button class="g-btn small outline" data-a="suHear">${ic('speaker', 16)}<span>Hear Lumi</span></button></div></div>
      ${A.celebrateHtml()}
      <div class="g-field"><span>How hard should games be?</span><div class="seg">${levels}</div></div>
    </div>
    <div class="col gap8 su-col">
      <div class="g-field"><span>Colours</span></div>
      <div class="colour-grid su-colours">${A.colourCards(p.theme, 'setupTheme')}</div>
    </div>
  </div>
  <div class="row between su-foot">
    <span class="row gap12"><button class="g-btn outline" data-a="suBack">${ic('back', 18)}<span>Back</span></button>
      <button class="g-btn outline" data-a="qzOpen" data-v="setup">${ic('sliders', 18)}<span>${state.sensory && state.sensory.done ? 'Sensory settings done' : 'Not sure? 5 sensory questions'}</span></button></span>
    <button class="g-btn big-g" data-a="suNext"><span>Next</span>${ic('chev', 22)}</button>
  </div>
</section>`;
  };

  // ================================================================ 6. Overview: backup nudge, Lumi resting
  A.nudgeHtml = () => {
    const out = [];
    const p = pt();
    if (resting() && !(p.okUntil && Date.now() < p.okUntil)) {
      out.push(`<div class="nudge rest-n">${ic('hourglass', 24)}<span class="grow"><b>${bedNow() ? "It's Lumi's bedtime" : 'Play time is up'}</b><span>Games and stories are resting. Talk, Calm and My day are open.</span></span><button class="g-btn small" data-a="ptMore" data-v="10">+10 min</button><button class="g-btn small outline" data-a="ptMore" data-v="day">No limit today</button></div>`);
    }
    const daysUsed = Object.keys(state.log || {}).length;
    const stale = !state.lastBackup || Date.now() - state.lastBackup > 30 * 864e5;
    if (stale && daysUsed >= 7 && state.nudgeOff !== dateKey()) {
      out.push(`<div class="nudge">${ic('shield', 24)}<span class="grow"><b>${state.lastBackup ? 'No backup for a month' : 'No backup yet'}</b><span>Everything is on this tablet only. A backup keeps it safe.</span></span><button class="g-btn small" data-a="nudgeBackup">Back up now</button><button class="mini-btn" data-a="nudgeLater" aria-label="Remind me later">${ic('x', 16)}</button></div>`);
    }
    return out.join('');
  };

  // ================================================================ actions and inputs
  const prevInput = A.onInput;
  A.onInput = (key, v, el) => {
    if (prevInput) prevInput(key, v, el);
    if (key === 'nameSay') state.nameSay = v.trim();
    if (key === 'vxW') (S.vxNew || (S.vxNew = { w: '', s: '' })).w = v;
    if (key === 'vxS') (S.vxNew || (S.vxNew = { w: '', s: '' })).s = v;
    if (key === 'ptBed' && /^\d{2}:\d{2}$/.test(v)) { pt().bed = v; }
    if (key === 'ptWake' && /^\d{2}:\d{2}$/.test(v)) { pt().wake = v; }
  };
  const speakNow = (t) => { if (A.tts) A.tts(t); };
  Object.assign(A.ACTIONS, {
    pcCel: (d) => { state.settings.celebrate = d.v; save(); applyCel(); render(); },
    ptMins: (d) => { const p = pt(); p.mins = Number(d.v); p.extra = 0; p.warned = false; p.okUntil = 0; save(); render(); },
    ptBed: (d) => { pt().bed = d.v; pt().okUntil = 0; save(); render(); },
    ptReset: () => { const p = pt(); p.okUntil = 0; p.used = 0; p.extra = 0; save(); render(); },
    ptMore: (d) => {
      const p = pt();
      if (d.v === 'day') { const t = new Date(); t.setHours(24, 0, 0, 0); p.okUntil = t.getTime(); }
      else if (bedNow()) p.okUntil = Date.now() + Number(d.v) * 60000;
      else { p.extra = (p.extra || 0) + Number(d.v); p.warned = false; }
      save();
      A.showToast(`<span>${d.v === 'day' ? 'No limit until tomorrow' : d.v + ' more minutes'}</span>`, 'toast-g');
      if (S.screen === 'cgRest') go('home'); else render();
    },
    ptKeep: () => go('rest'),
    ptSettings: () => { S.gmOpen = S.gmOpen || {}; go('cgSensory'); },
    vxAccent: (d) => { state.settings.accent = d.v; save(); if (A.clearVoiceCache) A.clearVoiceCache(); render(); speakNow(`Hello${state.childName ? ' ' + state.childName : ''}! This is how I sound.`); },
    vxTestName: () => { const f = document.getElementById('f-namesay'); if (f) state.nameSay = f.value.trim(); save(); speakNow(`Hello ${state.childName || 'there'}! I'm Lumi.`); },
    vxTry: () => { const nw = S.vxNew || {}; if (nw.s || nw.w) speakNow(nw.s || nw.w); },
    vxAdd: () => {
      const nw = S.vxNew || {};
      const w = (nw.w || '').trim();
      const s = (nw.s || '').trim();
      if (!w || !s) return;
      const list = words().filter((x) => x.w.toLowerCase() !== w.toLowerCase());
      list.push({ w, s });
      state.sayLike = list.slice(-40);
      S.vxNew = { w: '', s: '' };
      save();
      render();
      speakNow(s);
    },
    vxHear: (d) => { const x = words()[Number(d.v)]; if (x) speakNow(x.s); },
    vxDel: (d) => { words().splice(Number(d.v), 1); save(); render(); },
    suNext: () => {
      if ((S.setupStep || 1) === 1) { const f = document.getElementById('f-setup-name'); if (f) state.childName = f.value.trim(); }
      S.setupStep = Math.min(3, (S.setupStep || 1) + 1); save(); render();
    },
    suBack: () => { S.setupStep = Math.max(1, (S.setupStep || 1) - 1); render(); },
    fcSetupBack: () => { S.setupStep = 2; render(); },
    suSound: (d) => { Object.assign(state.settings, SOUND[d.v] || {}); save(); A.applyPrefs(); applyCel(); if (window.LumiAudio && window.LumiAudio.setVolume) window.LumiAudio.setVolume(state.settings.musicVolume); render(); },
    suVoice: (d) => { state.settings.voice = d.v === 'on'; save(); render(); },
    suHear: () => { const was = state.settings.voice; state.settings.voice = true; say(`Hi${state.childName ? ' ' + state.childName : ''}! I'm Lumi. Let's have fun together.`); state.settings.voice = was; },
    nudgeBackup: () => { S.gmOpen = S.gmOpen || {}; S.gmOpen.device = true; go('cgChild'); setTimeout(() => { const el = document.querySelector('[data-gm="device"]'); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start' }); }, 80); },
    nudgeLater: () => { state.nudgeOff = dateKey(); save(); render(); }
  });
  // the old one-page setup buttons go to the next step
  A.ACTIONS.setupDone = A.ACTIONS.suNext;
  const finish = A.ACTIONS.setupFinish;
  A.ACTIONS.setupFinish = (d, el) => { const r = finish(d, el); if (A.pendingPlanCheck) A.pendingPlanCheck(); return r; };

  // keep the stage classes right after every redraw (also after switching child or restoring a backup)
  const prevAfter = A.afterRender;
  A.afterRender = () => {
    if (prevAfter) prevAfter();
    applyCel();
    stage.classList.toggle('is-rest', S.screen === 'rest');
  };
  const enterChild = A.ENTER.cgChild;
  A.ENTER.cgChild = () => { S.points = null; S.pointAsk = null; if (enterChild) enterChild(); };
  applyCel();
  // Lumi may already need to rest when the app opens
  setTimeout(() => { if (resting() && isPlay(S.screen)) rest(); }, 1500);
})();

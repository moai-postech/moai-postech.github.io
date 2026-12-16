/* Deck behaviour: native horizontal scroller, the timed demo callouts,
   speaker notes with a timer, and the run sheet. */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement, body = document.body;
  var deck = $('#deck');
  var slides = $$('.slide', deck);
  var MAIN = slides.filter(function (s) { return !s.dataset.backup; }).length;
  var scene3d = window.PortScene || { setSlide: function () {}, resize: function () {} };
  var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ------------------------------------------------------------------
     Demo callouts. Times are seconds in the recording (demo.mp4, 35.4 s).
     To retime a callout, change its t. One sentence shows under the video
     at a time; a stage name is underlined in that stage's colour.
     ------------------------------------------------------------------ */
  var DEMO_CUES = [
    { t: 0.0,   who: 'ask', tag: 'Analyst',         html: 'The analyst types the question.', screen: 'Start screen. The question is typed: monthly container throughput (TEU) and cargo weight (tonnes) for 2025, as a 12-row table with a trend chart for each.' },
    { t: 4.4,   who: 'sup', tag: 'Supervisor',      html: 'The Supervisor chooses the route.', screen: 'The question is sent. The agent list opens with the Supervisor agent.' },
    { t: 5.3,   who: 's2',  tag: 'Stage 2, Stage 1', html: '<u class="s2">Stage 2</u> queries the database. <u class="s1">Stage 1</u> searches the handbook.', screen: 'Agent list: the SQL agent, the Domain expert agent and the visualization (\uC2DC\uAC01\uD654) agent finish in turn, then the Supervisor agent writes the answer.' },
    { t: 7.2,   who: 's3',  tag: 'Stage 3',         html: '<u class="s3">Stage 3</u> returns one table with 12 rows.', screen: 'The written answer appears, then the result table with one row per month.' },
    { t: 16.0,  who: 's3',  tag: 'Stage 3',         html: '<u class="s3">Stage 3</u> draws two charts, one for each unit.', screen: 'The chart tab: one line chart in TEU, one in tonnes.' },
    { t: 23.25, who: 'ask', tag: 'Analyst',         html: 'The analyst asks which month was highest.', screen: 'The follow-up question is typed and sent.' },
    { t: 27.2,  who: 'sup', tag: 'Supervisor',      html: 'The answer comes from the same monthly result.', screen: 'The follow-up answer names the highest month for each measure.' }
  ];
  var DEMO_IDLE = 'Press &rarr; to play the recording.';

  var idx = -1, target = 0, notesOpen = false, sheetOpen = false;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function mmss(sec) { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ':' + pad(sec % 60); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function plain(html) { var d = document.createElement('div'); d.innerHTML = html; return d.textContent; }
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toast.h);
    toast.h = setTimeout(function () { t.classList.remove('on'); }, 2600);
  }

  /* ---------- generated graphics: 12 months x 2 measures ---------- */
  (function () {
    var g = $('#g24');
    if (!g) return;
    var html = '<span></span>', k = 0;
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].forEach(function (m) {
      html += '<span class="m">' + m + '</span>';
    });
    ['TEU', 'Tonnes'].forEach(function (name) {
      html += '<span>' + name + '</span>';
      for (var m = 0; m < 12; m++) html += '<i style="--k:' + (k++) + '"></i>';
    });
    g.innerHTML = html;
  })();

  /* The same 12 x 2 table as the analyst meets it: January filled in, the rest still to do. */
  (function () {
    var g = $('#gHand');
    if (!g) return;
    var html = '<span></span>';
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].forEach(function (m) {
      html += '<span class="m">' + m + '</span>';
    });
    [['TEU', '100'], ['Tonnes', '800']].forEach(function (row, r) {
      html += '<span>' + row[0] + '</span>';
      for (var m = 0; m < 12; m++) html += '<i' + (r === 0 && m === 1 ? ' class="now"' : '') + '>' + (m === 0 ? row[1] : '') + '</i>';
    });
    html += '<svg viewBox="0 0 150 170" aria-hidden="true"><path d="M6 6l18 132 34-40 40 66 32-20-40-64 52-8z" fill="#111" stroke="#fff" stroke-width="7" stroke-linejoin="round"/></svg>';
    g.innerHTML = html;
  })();

  /* ---------- layout ---------- */
  function layout() {
    var W = window.innerWidth, H = window.innerHeight;
    var nh = notesOpen ? Math.max(170, Math.round(H * 0.3)) : 0;
    var ah = H - nh;
    var s = Math.min(W / 1920, ah / 1080);
    root.style.setProperty('--s', s.toFixed(5));
    root.style.setProperty('--ah', ah + 'px');
    root.style.setProperty('--cy', (ah / 2) + 'px');
    root.style.setProperty('--nh', nh + 'px');
    scene3d.resize(Math.round(1920 * s), Math.round(1080 * s));
    deck.scrollLeft = Math.max(0, idx) * deck.clientWidth;
    paint();
  }

  /* ---------- scrolling and activation ---------- */
  var ticking = false, settle = null;
  deck.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    clearTimeout(settle);
    settle = setTimeout(function () { target = idx; }, 220);
  }, { passive: true });

  function paint() {
    var w = deck.clientWidth || 1, p = deck.scrollLeft / w;
    for (var i = 0; i < slides.length; i++) {
      var d = Math.abs(i - p);
      slides[i].style.setProperty('--vis', d >= 0.8 ? 0 : Math.pow(1 - d / 0.8, 1.6).toFixed(3));
    }
    return p;
  }
  function onScroll() {
    ticking = false;
    var p = paint();
    var n = clamp(Math.round(p), 0, slides.length - 1);
    if (n !== idx) activate(n);
  }

  /* ---------- the running section line ---------- */
  var SECTIONS = [['problem', 'Problem'], ['system', 'System'], ['s1', 'Stage 1'], ['s2', 'Stage 2'], ['s3', 'Stage 3'], ['results', 'Results'], ['end', 'Conclusion']];
  var secbar = $('#secbar');
  if (secbar) secbar.innerHTML = SECTIONS.map(function (x) { return '<span data-k="' + x[0] + '">' + x[1] + '</span>'; }).join('');
  function updateSection(s) {
    if (!secbar) return;
    var k = s.dataset.sec || '';
    secbar.classList.toggle('on', !!k);
    $$('span', secbar).forEach(function (el) { el.classList.toggle('now', el.dataset.k === k); });
  }

  function activate(n) {
    var prev = slides[idx];
    if (prev) {
      prev.classList.remove('is-active');
      if (prev.dataset.id === 'demo') demo.leave();
    }
    var first = idx < 0;
    idx = n;
    var s = slides[n];
    s.classList.add('is-active');
    updateNotes(s, n);
    updateSection(s);
    scene3d.setSlide(s.dataset.id);
    if (s.dataset.id === 'demo') demo.enter();
    if (!first) {
      setHash(s.dataset.id);
      if (clock.t0 === null && !clock.manual && n > 0) clock.t0 = Date.now() - (+slides[0].dataset.budget || 0) * 1000;
    }
  }

  function go(i) {
    i = clamp(i, 0, slides.length - 1);
    target = i;
    var left = i * deck.clientWidth;
    if (reduce) deck.scrollLeft = left;
    else deck.scrollTo({ left: left, behavior: 'smooth' });
  }
  function next() {
    if (target !== idx) return go(target + 1);
    if (slides[idx].dataset.id === 'demo' && demo.wantsPlay()) return demo.play();
    go(idx + 1);
  }
  function prev() {
    if (target !== idx) return go(target - 1);
    go(idx - 1);
  }

  /* ---------- hash routing (plain #name only) ---------- */
  function setHash(id) {
    if (location.hash.slice(1) === id) return;
    try { location.replace('#' + id); } catch (e) { /* the frame may refuse; the deck still works */ }
  }
  function indexOfId(id) {
    for (var i = 0; i < slides.length; i++) if (slides[i].dataset.id === id) return i;
    return -1;
  }
  window.addEventListener('hashchange', function () {
    var i = indexOfId(location.hash.slice(1));
    if (i >= 0 && i !== idx && i !== target) go(i);
  });

  /* ---------- notes and timer ---------- */
  var clock = { t0: null, manual: false };
  function budgetEnd(n) {
    var t = 0;
    for (var i = 0; i <= Math.min(n, MAIN - 1); i++) t += +slides[i].dataset.budget || 0;
    return t;
  }
  function updateNotes(s, n) {
    var aside = $('aside', s);
    var head = s.dataset.backup ? 'Backup · ' : 'Slide ' + (n + 1) + ' of ' + MAIN + ' · ';
    var b = +s.dataset.budget || 0;
    $('#notesBody').innerHTML = '<h4>' + head + s.dataset.label + (b ? ' · ' + mmss(b) : ' · not timed') + '</h4>' + (aside ? aside.innerHTML : '');
    $('#notesBody').scrollTop = 0;
    tick();
  }
  function tick() {
    if (!notesOpen) return;
    var s = slides[idx];
    if (!s) return;
    var el = clock.t0 === null ? 0 : (Date.now() - clock.t0) / 1000;
    var end = budgetEnd(idx), start = end - (+s.dataset.budget || 0);
    $('#clockT').textContent = mmss(el);
    var st = $('#clockS');
    st.className = 'st';
    if (s.dataset.backup) {
      $('#clockL').innerHTML = 'Talk planned to end at <b>7:30</b> · 8:00 with transitions';
      st.textContent = 'Q&A';
    } else {
      $('#clockL').innerHTML = 'This slide: <b>' + mmss(start) + ' – ' + mmss(end) + '</b><br>Talk ends at <b>7:30</b> · 8:00 with transitions';
      if (clock.t0 === null) st.textContent = 'Starts on first advance';
      else if (el > end + 6) { st.textContent = 'Behind by ' + mmss(el - end); st.classList.add('late'); }
      else if (el < start - 12) { st.textContent = 'Ahead by ' + mmss(start - el); st.classList.add('ok'); }
      else { st.textContent = 'On pace'; st.classList.add('ok'); }
    }
  }
  setInterval(tick, 500);
  function toggleNotes() {
    notesOpen = !notesOpen;
    body.classList.toggle('notes-open', notesOpen);
    layout();
    tick();
  }
  $('#clockReset').addEventListener('click', function () { clock.t0 = null; clock.manual = false; tick(); this.blur(); });

  /* ---------- run sheet ---------- */
  var WHO = {
    ask: ['#111111', '#fff'], sup: ['#6B6B6B', '#fff'], s1: ['#F5A200', '#111111'], s2: ['#1E50F0', '#fff'], s3: ['#00A070', '#fff']
  };
  function buildSheet() {
    var rows = '', t = 0;
    slides.forEach(function (s, i) {
      var b = +s.dataset.budget || 0, aside = $('aside', s);
      rows += '<tr><td class="n">' + (s.dataset.backup ? 'B' + (i - MAIN + 1) : pad(i + 1)) + '</td>' +
        '<td class="s"><a href="#' + s.dataset.id + '">' + s.dataset.label + '</a></td>' +
        '<td class="t">' + (b ? mmss(b) : '–') + '</td><td class="t">' + (b ? mmss(t) : '–') + '</td>' +
        '<td>' + (aside ? aside.innerHTML : '') + '</td></tr>';
      t += b;
      if (i === MAIN - 1) {
        rows += '<tr class="sum"><td></td><td>Planned content</td><td class="t">' + mmss(t) + '</td><td></td>' +
          '<td>Plus 0:30 transition allowance = 8:00 talk. Then 2:00 for questions = 10:00 slot.</td></tr>';
      }
    });
    var cues = '';
    DEMO_CUES.forEach(function (c, i) {
      var endT = i + 1 < DEMO_CUES.length ? DEMO_CUES[i + 1].t : 35.4;
      cues += '<tr><td class="t">' + mmss(c.t) + ' – ' + mmss(endT) + '</td>' +
        '<td><span class="chipc" style="background:' + WHO[c.who][0] + ';color:' + WHO[c.who][1] + '">' + c.tag + '</span></td>' +
        '<td>' + plain(c.html) + '</td><td>' + c.screen + '</td></tr>';
    });
    $('#sheetPanel').innerHTML =
      '<header><div><h2>Run sheet</h2><p>Time budget per slide, the spoken script, and the timed demo storyboard. ' +
      'Budgets add up to 7:30; with 0:30 for transitions the talk is 8:00, leaving 2:00 for questions.</p></div>' +
      '<div class="btns"><button type="button" id="sheetCopy">Copy script</button><button type="button" class="sec" id="sheetClose">Close</button></div></header>' +
      '<div class="tw"><table><thead><tr><th>#</th><th>Slide</th><th>Budget</th><th>Starts at</th><th>Speaker notes</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<h3>Demo storyboard · 35-second recording of the working system</h3>' +
      '<div class="tw"><table><thead><tr><th>Time</th><th>Stage at work</th><th>Sentence under the video</th><th>On screen</th></tr></thead><tbody>' + cues + '</tbody></table></div>' +
      '<p class="keys"><kbd>→</kbd><kbd>Space</kbd>next slide &nbsp; <kbd>←</kbd>back &nbsp; <kbd>N</kbd>notes and timer &nbsp; <kbd>T</kbd>restart timer &nbsp; <kbd>R</kbd>run sheet &nbsp; <kbd>F</kbd>full screen &nbsp; <kbd>P</kbd>play or pause the demo &nbsp; <kbd>Home</kbd><kbd>End</kbd>first slide, closing slide</p>';
    $('#sheetClose').addEventListener('click', closeSheet);
    $('#sheetCopy').addEventListener('click', copyScript);
    $$('#sheetPanel td.s a').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        closeSheet();
        go(indexOfId(a.getAttribute('href').slice(1)));
      });
    });
  }
  function scriptText() {
    var out = ['Multi-Agent LLM System for Port Data Analytics', 'Speaker script · 7:30 planned content + 0:30 transitions = 8:00 talk · 2:00 questions', ''], t = 0;
    slides.forEach(function (s, i) {
      var b = +s.dataset.budget || 0;
      out.push((s.dataset.backup ? 'BACKUP ' + (i - MAIN + 1) : 'SLIDE ' + (i + 1)) + ' · ' + s.dataset.label + (b ? ' · ' + mmss(b) + ' (starts ' + mmss(t) + ')' : ' · not timed'));
      $$('aside p', s).forEach(function (p) { out.push(p.textContent.trim()); });
      out.push('');
      t += b;
    });
    out.push('DEMO STORYBOARD · 35 s');
    DEMO_CUES.forEach(function (c, i) {
      var endT = i + 1 < DEMO_CUES.length ? DEMO_CUES[i + 1].t : 35.4;
      out.push(mmss(c.t) + '–' + mmss(endT) + ' · ' + c.tag + ' · ' + plain(c.html) + ' · ' + c.screen);
    });
    return out.join('\n');
  }
  function copyScript() {
    var text = scriptText();
    try {
      navigator.clipboard.writeText(text).then(function () { toast('Script copied'); }, function () { toast('Copy was blocked here'); });
    } catch (e) { toast('Copy was blocked here'); }
  }
  function openSheet() { buildSheet(); sheetOpen = true; $('#sheet').classList.add('open'); }
  function closeSheet() { sheetOpen = false; $('#sheet').classList.remove('open'); deck.focus({ preventScroll: true }); }
  $('#sheet').addEventListener('click', function (e) { if (e.target === this) closeSheet(); });

  /* ---------- demo player ---------- */
  var demo = (function () {
    var v = $('#demoVideo'), frame = $('#vframe'), missing = $('#demoMissing');
    var track = $('#demoTrack'), fill = $('#demoFill'), now = $('#demoNow');
    var DUR = 35.4, started = false, loaded = false, direct = false, cur = -2, raf = 0;

    function update(t) {
      var k = -1;
      if (started) for (var i = 0; i < DEMO_CUES.length; i++) if (t >= DEMO_CUES[i].t - 0.001) k = i;
      if (k !== cur) {
        cur = k;
        now.innerHTML = k < 0 ? DEMO_IDLE : DEMO_CUES[k].html;
      }
      fill.style.transform = 'scaleX(' + clamp(t / DUR, 0, 1).toFixed(4) + ')';
      track.setAttribute('aria-valuenow', t.toFixed(1));
    }
    function loop() { update(v.currentTime || 0); raf = requestAnimationFrame(loop); }

    function useDirect() { direct = true; v.src = 'demo.mp4'; }
    // A blob keeps the recording fully seekable wherever the deck is hosted.
    try {
      fetch('demo.mp4').then(function (r) { if (!r.ok) throw new Error('missing'); return r.blob(); })
        .then(function (b) { v.src = URL.createObjectURL(b); })
        .catch(useDirect);
    } catch (e) { useDirect(); }
    v.addEventListener('loadedmetadata', function () {
      loaded = true;
      missing.hidden = true;
      if (isFinite(v.duration) && v.duration > 1) { DUR = v.duration; cur = -2; update(v.currentTime || 0); }
    });
    v.addEventListener('error', function () {
      if (!direct) return useDirect();
      loaded = false;
      missing.hidden = false;
      frame.classList.add('playing');
    });
    v.addEventListener('ended', function () { cancelAnimationFrame(raf); update(DUR); });
    v.addEventListener('pause', function () { cancelAnimationFrame(raf); });
    v.addEventListener('play', function () { cancelAnimationFrame(raf); loop(); });
    $('#demoFile').addEventListener('change', function () {
      var f = this.files && this.files[0];
      if (!f) return;
      direct = true;
      v.src = URL.createObjectURL(f);
      frame.classList.remove('playing');
      started = false;
    });

    function play() {
      if (!loaded) return;
      started = true;
      frame.classList.add('playing');
      if (v.ended) v.currentTime = 0;
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
      update(v.currentTime || 0);
    }
    function toggle() {
      if (!loaded) return;
      if (v.paused) play(); else v.pause();
    }
    $('#demoPlay').addEventListener('click', function () { play(); this.blur(); });
    v.addEventListener('click', toggle);
    track.addEventListener('click', function (e) {
      if (!loaded) return;
      var r = track.getBoundingClientRect();
      v.currentTime = clamp((e.clientX - r.left) / r.width, 0, 1) * DUR;
      update(v.currentTime);
    });

    update(0);
    return {
      wantsPlay: function () { return loaded && !started; },
      play: play,
      toggle: toggle,
      enter: function () {
        started = false;
        if (loaded) { try { v.pause(); v.currentTime = 0; } catch (e) {} frame.classList.remove('playing'); }
        cur = -2;
        update(0);
      },
      leave: function () { try { v.pause(); } catch (e) {} }
    };
  })();

  /* ---------- input ---------- */
  function fullscreen() {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else {
        var p = root.requestFullscreen();
        if (p && p.catch) p.catch(function () { toast('Full screen is blocked here. Use the viewer’s own full-screen control.'); });
      }
    } catch (e) { toast('Full screen is blocked here. Use the viewer’s own full-screen control.'); }
  }
  window.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key, tag = (e.target && e.target.tagName) || '';
    if (sheetOpen) {
      if (k === 'Escape' || k === 'r' || k === 'R') { closeSheet(); e.preventDefault(); }
      return;
    }
    if ((tag === 'BUTTON' || tag === 'INPUT' || tag === 'LABEL') && (k === ' ' || k === 'Enter')) return;
    var used = true;
    switch (k) {
      case 'ArrowRight': case 'PageDown': case ' ': case 'Enter': next(); break;
      case 'ArrowLeft': case 'PageUp': case 'Backspace': prev(); break;
      case 'Home': go(0); break;
      case 'End': go(MAIN - 1); break;
      case 'n': case 'N': toggleNotes(); break;
      case 'r': case 'R': openSheet(); break;
      case 'f': case 'F': fullscreen(); break;
      case 't': case 'T': clock.t0 = Date.now(); clock.manual = true; tick(); toast('Timer restarted'); break;
      case 'p': case 'P': if (slides[idx].dataset.id === 'demo') demo.toggle(); else used = false; break;
      default: used = false;
    }
    if (used) e.preventDefault();
  });
  $('#btnPrev').addEventListener('click', function () { prev(); this.blur(); });
  $('#btnNext').addEventListener('click', function () { next(); this.blur(); });
  $('#btnNotes').addEventListener('click', function () { toggleNotes(); this.blur(); });
  $('#btnSheet').addEventListener('click', function () { openSheet(); this.blur(); });
  $('#btnFull').addEventListener('click', function () { fullscreen(); this.blur(); });

  var awake = null;
  function wake() {
    body.classList.add('awake');
    clearTimeout(awake);
    awake = setTimeout(function () { body.classList.remove('awake'); }, 2600);
  }
  window.addEventListener('pointermove', wake, { passive: true });
  window.addEventListener('pointerdown', wake, { passive: true });
  window.addEventListener('resize', layout);

  /* ---------- start ---------- */
  var start = indexOfId(location.hash.slice(1));
  if (start < 0) start = 0;
  target = start;
  idx = start;            // so layout() scrolls to the right slide
  layout();
  idx = -1;
  activate(start);
  paint();
  wake();
  try { deck.focus({ preventScroll: true }); } catch (e) {}
})();

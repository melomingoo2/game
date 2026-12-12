// PROTOTYPE - NOT FOR PRODUCTION
// The six-year full-sticker-board reward, shared by every game (copied into each game folder by
// tools/six-year-reward/make_reward.py; edit it here, never in a game folder).
//
// A game calls Reward.earn('<game>', { board: 10, total: <its own lifetime sticker count, if any> })
// each time it gives a sticker. Every `board` stickers a gift overlay opens above the canvas with
// confetti and one of six reward lines ("ask Mom and Dad for a present", ...), spoken and written,
// never the same line twice in a row. A tap closes it. Its clips are in reward-voice.js /
// reward-voice.en.js and play through its own Web Audio context, unlocked by the first tap.
(function () {
  'use strict';
  var LANG = window.LANG === 'en' ? 'en' : 'ko';
  document.write('<script src="' + (LANG === 'en' ? 'reward-voice.en.js' : 'reward-voice.js') + '"><\/script>');
  var CHECKED = !!(window.GAME_CLOCK || navigator.webdriver); // a check: nothing is kept between runs
  var memory = {};
  var FONT = '"Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif';
  var REWARDS = 6, muted = false;

  function load(game) {
    if (CHECKED) return memory[game] || { total: 0, last: -1 };
    try { var s = JSON.parse(localStorage.getItem('six-year.reward.' + game)); if (s && typeof s.total === 'number') return s; } catch (e) { /* fresh */ }
    return { total: 0, last: -1 };
  }
  function keep(game, s) {
    memory[game] = s;
    if (!CHECKED) { try { localStorage.setItem('six-year.reward.' + game, JSON.stringify(s)); } catch (e) { /* private mode */ } }
  }
  /** Picks a reward line from the board count: random-looking, never the last one again. */
  function pick(total, last) {
    var s = (Math.imul(total, 2654435761) + 12345) >>> 0, p = 0;
    for (var i = 0; i < 8; i++) {
      s = (Math.imul(s ^ (s >>> 15), 2246822519) + 0x9E3779B9) >>> 0;
      p = s % REWARDS;
      if (p !== last) break;
    }
    return p;
  }

  // ---- Sound: its own context, unlocked inside the first tap (iOS) ----
  var ac = null, sources = [];
  function unlock() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ac) { try { ac = new AC(); } catch (e) { return; } }
    if (ac.state === 'suspended' && ac.resume) ac.resume();
    try { var b = ac.createBuffer(1, 1, 22050), src = ac.createBufferSource(); src.buffer = b; src.connect(ac.destination); src.start(0); } catch (e) { /* fine */ }
  }
  document.addEventListener('pointerdown', unlock, true);
  function b64(s) { var bin = atob(s), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; }
  function decode(key) {
    return new Promise(function (ok) {
      var data = (window.REWARD_VOICE || {})[key];
      if (!ac || !data) return ok(null);
      try {
        var p = ac.decodeAudioData(b64(data), ok, function () { ok(null); });
        if (p && p.catch) p.catch(function () { ok(null); });
      } catch (e) { ok(null); }
    });
  }
  function stop() { sources.forEach(function (s) { try { s.stop(); } catch (e) { /* ended */ } }); sources = []; }
  function play(keys) {
    if (muted) return;
    Promise.all(keys.map(decode)).then(function (bufs) {
      if (!ac || muted || bufs.some(function (b) { return !b; })) return speakText(keys);
      var t = ac.currentTime + 0.05, gain = ac.createGain(); gain.gain.value = 0.9; gain.connect(ac.destination);
      bufs.forEach(function (b) { var s = ac.createBufferSource(); s.buffer = b; s.connect(gain); s.start(t); sources.push(s); t += b.duration + 0.15; });
    });
  }
  function speakText(keys) { // no clip: the browser's own speech
    if (!('speechSynthesis' in window)) return;
    try {
      var u = new SpeechSynthesisUtterance(keys.map(function (k) { return (window.REWARD_TEXT || {})[k] || ''; }).join(' '));
      u.lang = LANG === 'en' ? 'en-US' : 'ko-KR'; u.rate = 0.9; u.pitch = 1.15; speechSynthesis.speak(u);
    } catch (e) { /* silent */ }
  }

  // ---- The overlay ----
  var css = document.createElement('style');
  css.textContent =
    '.syr{position:fixed;inset:0;z-index:9;display:flex;align-items:center;justify-content:center;background:rgba(30,35,60,.5);' +
    'touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;animation:syrFade .35s ease-out;overflow:hidden}' +
    '.syr-card{position:relative;width:min(78vw,120vmin);max-height:86vh;box-sizing:border-box;padding:3vmin 4vmin 4vmin;background:#FFFDF5;' +
    'border:1vmin solid #FF8FA8;border-radius:6vmin;text-align:center;animation:syrPop .5s cubic-bezier(.2,1.6,.4,1)}' +
    '.syr-gift{width:28vmin;height:28vmin;animation:syrBob 1.2s ease-in-out infinite}' +
    '.syr-line{font:bold 5.6vmin/1.35 ' + FONT + ';color:#3B3F5C;margin:1vmin 0 2.4vmin;word-break:keep-all}' +
    '.syr-dots{display:flex;justify-content:center;gap:1.4vmin;flex-wrap:wrap}' +
    '.syr-dot{width:4.6vmin;height:4.6vmin;border-radius:50%;background:#FFD23F;border:.6vmin solid #C98B1E;box-sizing:border-box;animation:syrPop .4s both}' +
    '.syr-bit{position:absolute;top:-6vmin;width:2.4vmin;height:3.4vmin;border-radius:.6vmin;animation:syrFall linear infinite}' +
    '.syr-still,.syr-still .syr-card,.syr-still .syr-dot{animation:none!important}' +
    '@keyframes syrFade{from{opacity:0}to{opacity:1}}' +
    '@keyframes syrPop{from{transform:scale(.2)}to{transform:scale(1)}}' +
    '@keyframes syrBob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-2vmin) rotate(3deg)}}' +
    '@keyframes syrFall{from{transform:translateY(0) rotate(0)}to{transform:translateY(115vh) rotate(720deg)}}';
  document.head.appendChild(css);

  var GIFT = '<svg class="syr-gift" viewBox="0 0 200 200" aria-hidden="true">' +
    '<path d="M100 20c-10 20-60 30-62 8-2-18 40-14 62 8zM100 20c10 20 60 30 62 8 2-18-40-14-62 8z" fill="#FFD23F" stroke="#3B3F5C" stroke-width="7" stroke-linejoin="round"/>' +
    '<rect x="40" y="86" width="120" height="96" rx="10" fill="#FF6B8A" stroke="#3B3F5C" stroke-width="7"/>' +
    '<rect x="28" y="54" width="144" height="38" rx="9" fill="#FF8FA8" stroke="#3B3F5C" stroke-width="7"/>' +
    '<rect x="88" y="54" width="24" height="128" fill="#FFD23F" stroke="#3B3F5C" stroke-width="5"/>' +
    '<circle cx="100" cy="42" r="12" fill="#F2B630" stroke="#3B3F5C" stroke-width="6"/></svg>';
  var open = null;
  function show(line, board) {
    close();
    var el = document.createElement('div'); el.className = 'syr';
    var cols = ['#FF6B8A', '#FFD23F', '#2F9BE0', '#4DB84A', '#9B6BDE', '#FF8A2A'], bits = '';
    for (var i = 0; i < 36; i++) {
      bits += '<span class="syr-bit" style="left:' + ((i * 37) % 100) + '%;background:' + cols[i % cols.length] +
        ';animation-duration:' + (2.4 + (i * 7 % 10) * 0.18) + 's;animation-delay:' + (-(i * 13 % 30) / 10) + 's"></span>';
    }
    var dots = '';
    for (var j = 0; j < board; j++) dots += '<span class="syr-dot" style="animation-delay:' + (0.3 + j * 0.06) + 's"></span>';
    el.innerHTML = bits + '<div class="syr-card">' + GIFT + '<div class="syr-line"></div><div class="syr-dots">' + dots + '</div></div>';
    el.querySelector('.syr-line').textContent = (window.REWARD_TEXT || {})['rw' + (line + 1)] || '';
    var opened = Date.now();
    el.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); if (Date.now() - opened > 1200) close(); });
    document.body.appendChild(el); open = el;
    play(['boardFull', 'rw' + (line + 1)]);
    (window.REWARD_EVENTS = window.REWARD_EVENTS || []).push({ type: 'reward', line: line + 1 });
  }
  function close() { if (open) { open.remove(); open = null; stop(); } }

  window.Reward = {
    /**
     * Counts a sticker for this game. opts.board: stickers per board (10). opts.total: the game's
     * own lifetime sticker count, when it keeps one. opts.delay: ms before the overlay (2600).
     * Returns { count, board, full }: count is how many are on the board now.
     */
    earn: function (game, opts) {
      opts = opts || {};
      var board = opts.board || 10, s = load(game);
      s.total = typeof opts.total === 'number' ? opts.total : s.total + 1;
      var count = s.total === 0 ? 0 : ((s.total - 1) % board) + 1, full = count === board, line = -1;
      if (full) { line = pick(s.total, s.last); s.last = line; }
      keep(game, s);
      if (full) setTimeout(function () { show(line, board); }, opts.delay === undefined ? 2600 : opts.delay);
      return { count: count, board: board, full: full };
    },
    /** Starts this game's count over (the game's own "start over"). */
    reset: function (game) { keep(game, { total: 0, last: -1 }); if (!CHECKED) { try { localStorage.removeItem('six-year.reward.' + game); } catch (e) { /* private mode */ } } },
    /** Follows the game's mute button. */
    setMuted: function (m) { muted = !!m; if (muted) stop(); },
    /** Opens the overlay now (for checks and screenshots). */
    show: function (line, board) { show(line || 0, board || 10); },
    close: close,
    get isOpen() { return !!open; },
  };
  // ?reward=3 opens the overlay with line 3 once the page has loaded (checks and screenshots only)
  var q = Number(new URLSearchParams(location.search).get('reward'));
  if (q >= 1 && q <= REWARDS) addEventListener('load', function () { show(q - 1, 10); open.classList.add('syr-still'); });
})();

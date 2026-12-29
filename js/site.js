/* Pulkit Sharma, portfolio. Plain JavaScript, no libraries. */
(function () {
  'use strict';
  var d = document, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)'), root = d.documentElement; root.classList.add('js');

  /* menu */
  var nav = $('[data-nav]'), menu = $('[data-menu]'), links = $('#menu');
  function bar() { nav.classList.toggle('is-on', scrollY > 12 || links.classList.contains('is-open')); }
  addEventListener('scroll', bar, { passive: true }); bar();
  function open(v) { links.classList.toggle('is-open', v); menu.setAttribute('aria-expanded', v); menu.textContent = v ? 'Close' : 'Menu'; bar(); }
  menu.addEventListener('click', function () { open(!links.classList.contains('is-open')); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) open(false); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && links.classList.contains('is-open')) { open(false); menu.focus(); } });
  d.addEventListener('click', function (e) { if (!nav.contains(e.target)) open(false); });

  /* headings rise once */
  var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); seen.unobserve(e.target); } }); }, { rootMargin: '0px 0px -10% 0px' });
  $$('[data-rise]').forEach(function (e) { seen.observe(e); });

  /* the row with the sample brands, twice, so it can run without an end */
  var row = $('[data-row]'); ['ember', 'sunmere', 'skerry', 'pips', 'vantor', 'fernmark', 'quayline', 'spinewood', 'clipyard'].concat(['ember', 'sunmere', 'skerry', 'pips', 'vantor', 'fernmark', 'quayline', 'spinewood', 'clipyard']).forEach(function (n) { var s = d.createElement('span'); s.className = 'film'; s.innerHTML = '<video muted loop playsinline preload="none" poster="assets/film/s/' + n + '.webp" data-src="assets/film/s/' + n + '.mp4"></video>'; row.append(s); });

  /* films: load when needed, play only while they are on screen */
  var films = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target; if (e.isIntersecting && !calm.matches) { if (!v.src) v.src = v.dataset.src; var p = v.play(); if (p) p.catch(function () {}); } else v.pause(); }); }, { threshold: .15 });
  $$('video[data-src]').forEach(function (v) { films.observe(v); });

  /* the big films grow a little while they come in */
  var big = $$('.pr .film'), waiting = false;
  function grow() { waiting = false; big.forEach(function (f) { var r = f.parentNode.getBoundingClientRect(), k = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight * .75))); f.style.setProperty('--s', (.92 + .08 * k).toFixed(4)); }); }
  if (!calm.matches) { addEventListener('scroll', function () { if (!waiting) { waiting = true; requestAnimationFrame(grow); } }, { passive: true }); grow(); }

  /* particles: they write a word where the page has a [data-stage], and float as dust everywhere else */
  var fx = (function () {
    var cv = $('#fx'), gl = !calm.matches && cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!gl) return null;
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec3 p;attribute vec2 s;attribute float a;uniform vec2 r;uniform vec2 g;uniform float d;varying float k;varying float h;void main(){float z=1.+p.z*.0011;vec2 q=(p.xy-r*.5)*z+g*p.z*.05;gl_Position=a<.004?vec4(2.,2.,0.,1.):vec4(q.x/(r.x*.5),-q.y/(r.y*.5),0.,1.);gl_PointSize=s.x*d*z;k=a*(.72+.28*smoothstep(-24.,24.,p.z));h=s.y;}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying float k;varying float h;void main(){float a=smoothstep(.5,.18,length(gl_PointCoord-.5));gl_FragColor=vec4(mix(vec3(.94,.93,.91),vec3(1.,.71,.28),h)*a*k,1.);}'));
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR);
    var L = function (n) { return gl.getAttribLocation(pr, n); }, U = function (n) { return gl.getUniformLocation(pr, n); }, lp = L('p'), ls = L('s'), la = L('a'), ur = U('r'), ug = U('g'), ud = U('d'), bp = gl.createBuffer(), bs = gl.createBuffer(), ba = gl.createBuffer();
    var N = Math.round(Math.max(15000, Math.min(78000, innerWidth * innerHeight * .055))), DUST = innerWidth > 900 ? 1500 : 420, P = new Float32Array(N * 3), V = new Float32Array(N * 3), T = new Float32Array(N * 3), A = new Float32Array(N), B = new Float32Array(N), F = new Float32Array(N * 2), S = new Float32Array(N * 2), W, H, D, e;
    for (e = 0; e < N; e++) { F[e * 2] = Math.random(); F[e * 2 + 1] = Math.random(); S[e * 2] = 1.35 + Math.pow(Math.random(), 6) * 2.3; S[e * 2 + 1] = Math.random() < .045 ? 1 : 0; }
    if (innerWidth < 900) $('.hero__name').dataset.stage = 'PULKIT SHARMA';
    var stages = $$('[data-stage]').map(function (el) { return { el: el, text: el.dataset.stage, key: '', pts: null, n: 0, deep: 46, left: el.hasAttribute('data-word') }; }), now, since = 0, mx = -9999, my = -9999, vx = 0, vy = 0, gx = 0, gy = 0, lastY = 0, lastO = 0, slow = 0, frames = 0, part = 1;
    var pen = d.createElement('canvas'), ink = pen.getContext('2d', { willReadFrequently: true });

    function write(s) {      // where the dots of a word go, inside its box
      var r = s.el.getBoundingClientRect(), w = Math.max(40, r.width | 0), h = Math.max(30, r.height | 0), key = s.text + w + 'x' + h + part; if (s.key === key) return; s.key = key;
      pen.width = w; pen.height = h; ink.font = '900 100px Archivo'; ink.fontStretch = 'semi-condensed'; ink.letterSpacing = '-3.5px'; var rows = s.text.split(' '), ms = rows.map(function (x) { return ink.measureText(x); }), iw = Math.max.apply(0, ms.map(function (m) { return m.actualBoundingBoxRight + m.actualBoundingBoxLeft; })), up = ms[0].actualBoundingBoxAscent, down = ms[ms.length - 1].actualBoundingBoxDescent, gap = 84, ih = up + down + gap * (rows.length - 1), f = Math.min(w / iw, h / ih) * 100, k = f / 100; s.deep = Math.min(46, f * .13);
      ink.font = '900 ' + f + 'px Archivo'; ink.fontStretch = 'semi-condensed'; ink.letterSpacing = (-3.5 * k) + 'px'; ink.fillStyle = '#fff'; rows.forEach(function (x, i) { var m = ms[i], one = (m.actualBoundingBoxRight + m.actualBoundingBoxLeft) * k; ink.fillText(x, m.actualBoundingBoxLeft * k + (s.left ? 0 : (w - one) / 2), (h - ih * k) / 2 + (up + gap * i) * k); });
      var a = ink.getImageData(0, 0, w, h).data, L = [], i, j; for (j = 0; j < h; j++) for (i = 0; i < w; i++) if (a[(j * w + i) * 4 + 3] > 130) L.push(i, j);
      s.n = Math.min(Math.floor(N * part), Math.floor(L.length / 2 * .54)); s.pts = new Float32Array(s.n * 2); for (i = 0; i < s.n; i++) { j = (Math.random() * L.length / 2 | 0) * 2; s.pts[i * 2] = L[j] + Math.random() - .5; s.pts[i * 2 + 1] = L[j + 1] + Math.random() - .5; }
    }
    function aim(s, kick) {      // give every dot its place
      if (s) write(s); since = 0; var n = s ? s.n : 0, i;
      for (i = 0; i < N; i++) {
        if (i < n) { T[i * 3] = s.pts[i * 2]; T[i * 3 + 1] = s.pts[i * 2 + 1]; T[i * 3 + 2] = (Math.random() - .5) * s.deep; B[i] = 1; if (A[i] < .004) { P[i * 3] = F[i * 2] * W; P[i * 3 + 1] = F[i * 2 + 1] * H; P[i * 3 + 2] = (Math.random() - .5) * 500; V[i * 3] = V[i * 3 + 1] = V[i * 3 + 2] = 0; } }
        else { B[i] = i < DUST ? .2 + F[i * 2] * .3 : 0; T[i * 3 + 2] = (F[i * 2 + 1] - .5) * 260; }
        if (kick && A[i] > .004) { V[i * 3] += (Math.random() - .5) * 9; V[i * 3 + 1] += (Math.random() - .5) * 9; }
      }
      lastO = s ? s.el.getBoundingClientRect().top : 0;
    }
    function size() { W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 1.75); cv.width = W * D; cv.height = H * D; gl.viewport(0, 0, cv.width, cv.height); stages.forEach(function (s) { s.key = ''; }); }
    function which() { var best = null, k = 1e9; stages.forEach(function (s) { var r = s.el.getBoundingClientRect(), m = Math.abs(r.top + r.height / 2 - H / 2); if (r.width && r.bottom > H * .1 && r.top < H * .9 && m < k) { k = m; best = s; } }); return best; }
    function poke(x, y) { if (mx > -9000) { vx += (x - mx) * .5; vy += (y - my) * .5; } mx = x; my = y; }
    addEventListener('pointermove', function (q) { poke(q.clientX, q.clientY); }, { passive: true }); addEventListener('pointerdown', function (q) { mx = -9999; poke(q.clientX, q.clientY); }, { passive: true }); root.addEventListener('pointerleave', function () { mx = my = -9999; });
    ['pointerup', 'pointercancel'].forEach(function (n) { addEventListener(n, function (q) { if (q.pointerType !== 'mouse') mx = my = -9999; }); });
    var rs; addEventListener('resize', function () { clearTimeout(rs); rs = setTimeout(function () { size(); now = undefined; }, 160); });

    var t1 = 0;
    function frame(t) {
      var work = performance.now();
      var dt = Math.min(.05, (t - t1) / 1000 || .016); t1 = t; since += dt;
      var s = which(); if (s !== now) { aim(s, now !== undefined); now = s; }
      var r = s && s.el.getBoundingClientRect(), ox = r ? r.left : 0, oy = r ? r.top : 0, move = s ? oy - lastO : 0, roll = scrollY - lastY; lastO = oy; lastY = scrollY;
      var n = s ? s.n : 0, all = since < 3 ? N : Math.max(n, DUST), k = .012 + (s && s.left ? .075 : .055) * Math.min(1, since / (s && s.left ? .8 : 1.5)), R2 = 13500, i, j, dx, dy, q, w, g, ax, ay, az, seconds = t / 1000;
      vx *= .86; vy *= .86; if (mx > -9000) { gx += (mx / W - .5 - gx) * .05; gy += (my / H - .5 - gy) * .05; }
      for (i = 0, j = 0; i < all; i++, j += 3) {
        A[i] += (B[i] - A[i]) * (i < n ? .05 : .035); if (A[i] < .004 && B[i] === 0) { A[i] = 0; continue; }
        if (i < n) { P[j + 1] += move; ax = (T[j] + ox - P[j]) * k; ay = (T[j + 1] + oy - P[j + 1]) * k; }
        else { P[j + 1] -= roll * .22; if (P[j + 1] < -20) P[j + 1] += H + 40; else if (P[j + 1] > H + 20) P[j + 1] -= H + 40; ax = Math.sin(seconds * .3 + i) * .006 + (i < DUST ? 0 : (F[i * 2] * W - P[j]) * .0016); ay = Math.cos(seconds * .27 + i * 1.7) * .006 + (i < DUST ? 0 : (F[i * 2 + 1] * H - P[j + 1]) * .0016); }
        az = (T[j + 2] - P[j + 2]) * k; dx = P[j] - mx; dy = P[j + 1] - my; q = dx * dx + dy * dy;
        if (q < R2) { w = 1 - q / R2; w *= w; g = 1 / Math.sqrt(q + 30); ax += w * (dx * g * 3.4 - dy * g * 2.4 + vx * .32); ay += w * (dy * g * 3.4 + dx * g * 2.4 + vy * .32); az += w * 7 * ((i & 1) * 2 - 1); }
        V[j] = (V[j] + ax) * .84; V[j + 1] = (V[j + 1] + ay) * .84; V[j + 2] = (V[j + 2] + az) * .84; P[j] += V[j]; P[j + 1] += V[j + 1]; P[j + 2] += V[j + 2];
      }
      gl.clearColor(.0196, .0196, .0196, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(ur, W, H); gl.uniform2f(ug, gx * 12, gy * 12); gl.uniform1f(ud, D);
      gl.bindBuffer(gl.ARRAY_BUFFER, bp); gl.bufferSubData(gl.ARRAY_BUFFER, 0, all < N ? P.subarray(0, all * 3) : P); gl.vertexAttribPointer(lp, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, ba); gl.bufferSubData(gl.ARRAY_BUFFER, 0, all < N ? A.subarray(0, all) : A); gl.vertexAttribPointer(la, 1, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bs); gl.vertexAttribPointer(ls, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.POINTS, 0, all);
      if (n && frames < 60 && since > 1) { frames++; slow += performance.now() - work; if (frames === 60 && slow / 60 > 11) { part = .45; s.key = ''; aim(s, false); } }      // a slow device gets fewer dots
      requestAnimationFrame(frame);
    }
    function start() {
      if (start.done) return; start.done = true; size(); gl.bindBuffer(gl.ARRAY_BUFFER, bp); gl.bufferData(gl.ARRAY_BUFFER, P.byteLength, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, ba); gl.bufferData(gl.ARRAY_BUFFER, A.byteLength, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, bs); gl.bufferData(gl.ARRAY_BUFFER, S, gl.STATIC_DRAW);
      [lp, ls, la].forEach(function (x) { gl.enableVertexAttribArray(x); }); lastY = scrollY; root.classList.add('gl'); requestAnimationFrame(frame);
    }
    (d.fonts && d.fonts.load ? d.fonts.load('900 100px Archivo', 'PULKIT').then(start, start) : start()); setTimeout(start, 1600);
    cv.addEventListener('webglcontextlost', function () { root.classList.remove('gl'); });
    return { word: function (el, text) { stages.forEach(function (s) { if (s.el === el && s.text !== text) { s.text = text; if (now === s) aim(s, false); } }); } };
  })();

  /* a short hint, until somebody has tried it */
  (function () { var h = $('[data-hint]'), n = 0; if (!fx) return; h.textContent = matchMedia('(hover: hover)').matches ? 'Move the mouse through the name' : 'Touch the name'; $('.hero').addEventListener('pointermove', function (e) { var r = $('.hero__name').getBoundingClientRect(); if (e.clientY > r.top && e.clientY < r.bottom && ++n > 24) h.classList.add('is-off'); }); })();

  /* the mouse. The amber point is a real cursor image, so it is never late. The ring follows it and shows what can be done:
     it wraps links and buttons, says "Open" on the films, marks the space the particles leave free, and reads the little resume like a magnifier. */
  (function () {
    if (calm.matches || !matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(forced-colors: active)').matches) return;
    var SIZE = { '': 30, open: 92, see: 72, row: 44, field: 128, zoom: 176 }, SAY = { open: 'Open', see: 'See' }, PAGE = 780;
    var box = d.createElement('div'), ring, say, is = '', el = null, at = null, mx = 0, my = 0, t0 = 0, runs = false, press = 1, turned = 0, c = { x: 0, y: 0, w: 30, h: 30, r: 15, s: 1 }, pad = [0, 0], round = 15;
    box.className = 'lens'; box.setAttribute('aria-hidden', 'true'); box.innerHTML = '<i></i><b></b><em></em>'; ring = box.firstChild; say = box.children[1];

    function look(e) {      // what is under the mouse?
      at = e; var a, n = ''; if (!e || !e.closest) e = root;
      if (a = e.closest('.cv__page')) n = 'zoom'; else if (a = e.closest('.pr a.film')) n = 'open'; else if (a = e.closest('.hero__films a')) n = 'see'; else if (a = e.closest('.certs a')) n = 'row'; else if (a = e.closest('a, button, .rows span')) n = 'wrap'; else if ((a = e.closest('[data-stage]')) && root.classList.contains('gl')) n = 'field'; else a = null;
      if (n === is && a === el) return; if (n !== is) { is = n; box.dataset.is = n; if (SAY[n]) say.textContent = SAY[n]; } el = a;
      if (n === 'wrap') { var h = a.getBoundingClientRect().height, own = parseFloat(getComputedStyle(a).borderTopLeftRadius) || 0; pad = own ? [5, 5] : a.matches('.nav__links a') ? [0, -4] : a.matches('.go, .nav__me') ? [12, -4] : a.matches('span') ? [5, 3] : [h > 34 ? 14 : 8, h > 34 ? 9 : 4]; round = own ? own + 5 : 11; }
    }
    function tick(t) {
      var dt = Math.min(.05, (t - t0) / 1000 || .016), far, q, x = mx, y = my, w, h, r, k; t0 = t;
      if (scrollY !== turned) { turned = scrollY; look(d.elementFromPoint(mx, my)); }
      if (is === 'wrap') { q = el.getBoundingClientRect(); w = q.width + 2 * pad[0]; h = q.height + 2 * pad[1]; r = Math.min(h / 2, round); x = q.left + q.width / 2; y = q.top + q.height / 2; x += (mx - x) * .05; y += (my - y) * .08; } else { w = h = SIZE[is]; r = w / 2; }
      k = 1 - Math.exp(-dt * (is === 'zoom' ? 26 : 19)); c.x += (x - c.x) * k; c.y += (y - c.y) * k; k = 1 - Math.exp(-dt * 17); c.w += (w - c.w) * k; c.h += (h - c.h) * k; c.r += (r - c.r) * k; c.s += (press - c.s) * (1 - Math.exp(-dt * 30));
      box.style.width = c.w.toFixed(2) + 'px'; box.style.height = c.h.toFixed(2) + 'px'; ring.style.borderRadius = c.r.toFixed(2) + 'px'; box.style.transform = 'translate3d(' + (c.x - c.w / 2).toFixed(2) + 'px,' + (c.y - c.h / 2).toFixed(2) + 'px,0) scale(' + c.s.toFixed(3) + ')';
      if (is === 'zoom') { q = el.getBoundingClientRect(); var tall = PAGE * q.height / q.width, u = Math.max(0, Math.min(1, (c.x - q.left) / q.width)), v = Math.max(0, Math.min(1, (c.y - q.top) / q.height)); ring.style.backgroundSize = PAGE + 'px ' + tall.toFixed(1) + 'px'; ring.style.backgroundPosition = (c.w / 2 - 4 - u * PAGE).toFixed(1) + 'px ' + (c.h / 2 - 4 - v * tall).toFixed(1) + 'px'; }
      far = Math.abs(x - c.x) + Math.abs(y - c.y) + Math.abs(w - c.w) + Math.abs(h - c.h) + Math.abs(press - c.s) * 50; if (far > .08 || is === 'wrap' || is === 'zoom') requestAnimationFrame(tick); else runs = false;
    }
    function wake() { if (!runs) { runs = true; t0 = performance.now(); requestAnimationFrame(tick); } }
    addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; mx = e.clientX; my = e.clientY; if (!box.parentNode) { d.body.append(box); root.classList.add('has-lens'); } if (!box.classList.contains('is-seen')) { c.x = mx; c.y = my; box.classList.add('is-seen'); } if (e.target !== at) look(e.target); wake(); }, { passive: true });
    addEventListener('scroll', wake, { passive: true });
    $('.cv').addEventListener('pointerenter', function () { box.style.setProperty('--page', 'url(' + new URL('assets/img/resume-big.webp', location.href).href + ')'); }, { once: true });      // the big page is only loaded when somebody comes near
    addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') { press = .88; wake(); } else box.classList.remove('is-seen'); }); addEventListener('pointerup', function () { press = 1; wake(); });
    root.addEventListener('pointerleave', function () { box.classList.remove('is-seen'); });
  })();

  /* skills: move over a tool and the particles write it. Alone, they go through the list. */
  (function () {
    var box = $('[data-tools]'), stage = $('[data-word]'), all = [], at = 0, held = 0;
    $$('dd', box).forEach(function (dd) { var parts = dd.textContent.split(', '); dd.textContent = ''; parts.forEach(function (p, i) { var s = d.createElement('span'); s.textContent = p; all.push(s); dd.append(s, i < parts.length - 1 ? ', ' : ''); }); });
    if (!fx) return;
    function pick(i) { all[at].classList.remove('is-on'); at = i; all[at].classList.add('is-on'); fx.word(stage, all[at].textContent); }
    all.forEach(function (s, i) { ['pointerenter', 'click'].forEach(function (n) { s.addEventListener(n, function () { held = Date.now(); pick(i); }); }); });
    pick(0); setInterval(function () { var r = stage.getBoundingClientRect(); if (Date.now() - held > 5000 && r.bottom > 0 && r.top < innerHeight && !d.hidden) pick((at + 1) % all.length); }, 2900);
  })();

  /* the system: the same steps as the real code behind tensaloom.tech */
  (function () {
    var lab = $('[data-lab]'), map = $('[data-map]'), svg = $('.map__lines'), log = $('[data-log]'), run = $('[data-run]'), tabs = $$('[data-tab]'), NS = 'http://www.w3.org/2000/svg';
    var up = { db: true, sheet: true, m1: true, m2: true, m3: true }, turn = 0, story = 'enquiry', lines = {};
    var node = function (n) { return $('[data-n="' + n + '"]', map); };
    var wires = { enquiry: [['web', 'api'], ['api', 'db'], ['api', 'sheet']], chat: [['web', 'api'], ['api', 'm1'], ['api', 'm2'], ['api', 'm3']] };

    function draw() {
      svg.textContent = ''; lines = {}; var m = map.getBoundingClientRect(); svg.setAttribute('viewBox', '0 0 ' + m.width + ' ' + m.height);
      wires[story].forEach(function (w) {
        var a = node(w[0]).getBoundingClientRect(), b = node(w[1]).getBoundingClientRect(), p = d.createElementNS(NS, 'path'), side = b.left > a.right - 4, x1, y1, x2, y2, c;
        if (side) { x1 = a.right - m.left; y1 = a.top + a.height / 2 - m.top; x2 = b.left - m.left; y2 = b.top + b.height / 2 - m.top; c = (x2 - x1) / 2; p.setAttribute('d', 'M' + x1 + ' ' + y1 + 'C' + (x1 + c) + ' ' + y1 + ' ' + (x2 - c) + ' ' + y2 + ' ' + x2 + ' ' + y2); }
        else { x1 = a.left + a.width / 2 - m.left; y1 = a.bottom - m.top; x2 = b.left + b.width / 2 - m.left; y2 = b.top - m.top; p.setAttribute('d', 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2); }
        svg.append(p); lines[w.join('>')] = p;
      });
    }
    function set(n, cls, text) { var e = node(n); e.classList.remove('is-busy', 'is-ok', 'is-bad'); if (cls) e.classList.add('is-' + cls); if (text) $('[data-say]', e).textContent = text; }
    function say(text, cls) { var l = d.createElement('li'); l.textContent = text; if (cls) l.className = cls; log.append(l); log.scrollTo({ top: log.scrollHeight, behavior: calm.matches ? 'auto' : 'smooth' }); }
    function Stop() {}
    function on(t) { if (t !== turn) throw new Stop(); }
    function wait(ms, t) { return new Promise(function (ok, no) { setTimeout(function () { t === turn ? ok() : no(new Stop()); }, calm.matches ? 60 : ms); }); }
    function send(a, b, t, bad) {      // a dot runs along the line
      var p = lines[a + '>' + b], back = false; if (!p) { p = lines[b + '>' + a]; back = true; }
      return new Promise(function (ok, no) {
        var len = p.getTotalLength(), ms = calm.matches ? 1 : 620, c = d.createElementNS(NS, 'circle'), t0 = performance.now(); c.setAttribute('r', 7); if (bad) c.setAttribute('class', 'is-bad'); svg.append(c); p.classList.remove('is-bad'); p.classList.add(bad ? 'is-bad' : 'is-on');
        (function f(n) {
          if (t !== turn) { c.remove(); return no(new Stop()); }
          var k = Math.min(1, (n - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, q = p.getPointAtLength(len * (back ? 1 - e : e)); c.setAttribute('cx', q.x); c.setAttribute('cy', q.y);
          if (k < 1) requestAnimationFrame(f); else { c.remove(); if (!bad) p.classList.remove('is-on'); ok(); }
        })(t0);
      });
    }

    async function save(n, name, pause, t) {      // one of the two places; asked a second time if it does not answer
      for (var go = 1; go <= 2; go++) {
        await send('api', n, t); set(n, 'busy', 'Saving'); await wait(n === 'db' ? 260 : 700, t);
        if (up[n]) { set(n, 'ok', 'Saved'); say(name + ' has it.', 'ok'); return n; }
        set(n, 'bad', 'No answer');
        if (go === 1) { say(name + ' does not answer. Wait ' + pause + ' seconds, then ask again.', 'bad'); await wait(900, t); }
      }
      say(name + ' is still down. The error is written down, without the visitor’s details.', 'bad'); throw new Error(n);
    }
    async function enquiry(t) {
      say('The visitor presses Send.'); set('web', 'busy', 'Sending'); await send('web', 'api', t);
      set('api', 'busy', 'Checking'); say('The server checks it: our own page, complete, not spam.'); await wait(750, t);
      set('api', 'busy', 'Saving twice'); say('It saves to both places at the same time.');
      var both = [save('db', 'PostgreSQL', '0.4', t), save('sheet', 'The Google Sheet', '2.5', t)], all = Promise.allSettled(both), first = true;
      try { await Promise.any(both); } catch (e) { on(t); first = false; }
      on(t);
      if (first) { say('One copy is safe, so the visitor gets an answer now. The other copy carries on in the background.'); await send('api', 'web', t); set('web', 'ok', 'Thank you!'); }
      else { set('api', 'bad', 'Nothing saved'); await send('api', 'web', t, true); set('web', 'bad', 'Not sent, try again'); say('Both places are down. The page says so honestly, and never “thank you”.', 'fin'); return; }
      var r = await all; on(t); set('api', '', 'Done');
      if (r[0].status === 'fulfilled' && r[1].status === 'fulfilled') say('Both copies are there. The row in the database gets a tick.', 'fin');
      else if (r[0].status === 'fulfilled') say('Nothing is lost. The row has no tick, so the missing copy is easy to find.', 'fin');
      else say('Nothing is lost. The enquiry is in the Sheet, and the owner got the email.', 'fin');
    }
    async function chat(t) {
      say('The visitor asks a question.'); set('web', 'busy', 'Asking'); await send('web', 'api', t);
      set('api', 'busy', 'Checking'); say('The server checks it, and keeps only the last messages.'); await wait(650, t);
      for (var i = 1; i <= 3; i++) {
        var n = 'm' + i; set('api', 'busy', 'Asking model ' + i); await send('api', n, t); set(n, 'busy', 'Thinking'); await wait(up[n] ? 850 : 350, t);
        if (up[n]) { set(n, 'ok', 'Answered'); say('Model ' + i + ' answers.', 'ok'); await send(n, 'api', t); set('api', '', 'Done'); await send('api', 'web', t); set('web', 'ok', 'Got an answer'); say(i === 1 ? 'The first model was free. The others were never asked.' : 'The visitor never noticed that a model was busy.', 'fin'); return; }
        set(n, 'bad', 'Busy'); say('Model ' + i + ' is busy. It gets a rest' + (i < 3 ? ', and the next one is asked.' : '.'), 'bad'); lines['api>' + n].classList.add('is-bad');
      }
      set('api', 'bad', 'No model free'); await send('api', 'web', t, true); set('web', '', 'Other ways to reach us'); say('No model is free. The visitor gets a polite message and another way to reach the studio.', 'fin');
    }
    function go() {
      var t = ++turn; log.textContent = ''; $$('.is-on, .is-bad, circle', svg).forEach(function (e) { if (e.tagName === 'circle') e.remove(); else e.classList.remove('is-on', 'is-bad'); });
      set('web', '', 'Ready'); set('api', '', 'Waiting'); ['db', 'sheet'].forEach(function (n) { set(n, up[n] ? '' : 'bad', up[n] ? 'Ready' : 'Switched off'); }); ['m1', 'm2', 'm3'].forEach(function (n) { set(n, up[n] ? '' : 'bad', up[n] ? 'Free' : 'Busy'); });
      (story === 'enquiry' ? enquiry : chat)(t).catch(function (e) { if (!(e instanceof Stop)) throw e; });
    }
    function pick(s, focus) {
      story = s; lab.dataset.story = s; tabs.forEach(function (b) { var y = b.dataset.tab === s; b.setAttribute('aria-selected', y); b.tabIndex = y ? 0 : -1; if (y && focus) b.focus(); }); map.setAttribute('aria-labelledby', 't-' + s);
      $$('[data-for]', map).forEach(function (e) { e.hidden = e.dataset.for !== s; }); run.textContent = s === 'enquiry' ? 'Send an enquiry' : 'Ask a question'; draw();
    }
    tabs.forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.tab); go(); }); b.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { pick(story === 'enquiry' ? 'chat' : 'enquiry', true); go(); } }); });
    $$('[data-sw]', map).forEach(function (b) { b.addEventListener('click', function () { var n = b.dataset.sw; up[n] = !up[n]; b.setAttribute('aria-checked', up[n]); go(); }); });
    run.addEventListener('click', go); pick('enquiry'); addEventListener('resize', draw); if (d.fonts) d.fonts.ready.then(draw);
    var first = new IntersectionObserver(function (es) { if (es[es.length - 1].isIntersecting) { first.disconnect(); draw(); go(); } }, { threshold: .35 }); first.observe(map);
  })();

  /* the time in Jaipur, and how far that is from the visitor */
  (function () {
    var s = $('[data-clock]'), off = 330 + new Date().getTimezoneOffset(), m = Math.abs(off), gap = (Math.floor(m / 60) ? Math.floor(m / 60) + ' h ' : '') + (m % 60 ? m % 60 + ' min ' : '');
    (function tick() { var n = new Date(); s.textContent = n.toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }) + ' in Jaipur' + (off ? ', ' + gap + (off > 0 ? 'ahead of you' : 'behind you') : ''); setTimeout(tick, 60050 - n.getTime() % 60000); })();
  })();

  /* copy the address */
  $$('[data-copy]').forEach(function (b) { var was = b.textContent; b.addEventListener('click', function () { navigator.clipboard.writeText(b.dataset.copy).then(function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = was; }, 1800); }, function () { b.textContent = 'Please copy by hand'; }); }); });

  /* how fast it was, measured on this device */
  addEventListener('load', function () { setTimeout(function () { var n = performance.getEntriesByType('navigation')[0]; if (n && n.loadEventEnd > 0 && n.loadEventEnd < 20000) $('[data-speed]').textContent = 'Plain HTML, CSS and JavaScript, no framework. Loaded in ' + (n.loadEventEnd / 1000).toFixed(1) + ' s on your device.'; }, 60); });
})();

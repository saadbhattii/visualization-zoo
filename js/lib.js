/* Quantum Visualization Zoo: shared SVG + math library. Pure functions that return SVG strings. */
(function (G) {
  const Q = {};
  const FONT = "'Atkinson Hyperlegible','Segoe UI',Arial,sans-serif";
  Q.col = { ink:'#1b2633', mute:'#6b7785', grid:'#dfe4ea', faint:'#eef1f4', blue:'#2f5bd3', red:'#c2452d', teal:'#0e8a7e', amber:'#c98a12', violet:'#7a4cc2', green:'#3c8f3a', pink:'#c23a7a', sky:'#3a9bd5', zg:'#c9e8c0', zgs:'#3d8a33', xr:'#f2b8b0', xrs:'#b23a2c' };
  const C = Q.col;
  Q.PAL = [C.blue, C.red, C.teal, C.amber, C.violet, C.green, C.pink, C.sky];
  const n2 = v => (Math.round(v * 100) / 100);
  Q.n2 = n2;
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  Q.esc = esc;

  Q.svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="${FONT}" role="img"><rect x="0" y="0" width="${w}" height="${h}" fill="#ffffff"/>${body}</svg>`;
  Q.line = (x1, y1, x2, y2, c = C.ink, w = 1.5, dash = '') => `<line x1="${n2(x1)}" y1="${n2(y1)}" x2="${n2(x2)}" y2="${n2(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`;
  Q.path = (d, stroke = C.ink, fill = 'none', w = 1.5, extra = '') => `<path d="${d}" stroke="${stroke}" fill="${fill}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
  Q.pl = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + n2(p[0]) + ' ' + n2(p[1])).join('');
  Q.circ = (cx, cy, r, fill = 'none', stroke = C.ink, sw = 1.5, extra = '') => `<circle cx="${n2(cx)}" cy="${n2(cy)}" r="${n2(Math.max(r, 0))}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${extra}/>`;
  Q.rect = (x, y, w, h, fill = 'none', stroke = C.ink, sw = 1.5, rx = 0, extra = '') => `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(Math.max(w, 0))}" height="${n2(Math.max(h, 0))}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${extra}/>`;
  Q.poly = (pts, fill = 'none', stroke = C.ink, sw = 1.5, extra = '') => `<polygon points="${pts.map(p => n2(p[0]) + ',' + n2(p[1])).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" ${extra}/>`;
  Q.text = (x, y, s, o = {}) => `<text x="${n2(x)}" y="${n2(y)}" font-size="${o.size || 12}" fill="${o.c || C.ink}" text-anchor="${o.a || 'middle'}"${o.w ? ` font-weight="${o.w}"` : ''}${o.it ? ' font-style="italic" font-family="Georgia,\'Times New Roman\',serif"' : ''}${o.mono ? ' font-family="Consolas,\'DejaVu Sans Mono\',monospace"' : ''}${o.rot ? ` transform="rotate(${o.rot} ${n2(x)} ${n2(y)})"` : ''} dominant-baseline="${o.base || 'middle'}">${esc(s)}</text>`;
  Q.arrow = (x1, y1, x2, y2, c = C.ink, w = 1.6, head = 7) => {
    const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - head * Math.cos(a), hy = y2 - head * Math.sin(a);
    const p1 = [hx + head * 0.45 * Math.sin(a), hy - head * 0.45 * Math.cos(a)], p2 = [hx - head * 0.45 * Math.sin(a), hy + head * 0.45 * Math.cos(a)];
    return Q.line(x1, y1, hx, hy, c, w) + Q.poly([[x2, y2], p1, p2], c, c, 1);
  };
  Q.title = (W, s) => Q.text(W / 2, 16, s, { size: 13, w: 700 });

  /* ---------- numbers ---------- */
  Q.range = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * i / (n - 1));
  Q.rng = (seed) => { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  Q.gauss = (r) => { let u = 0, v = 0; while (u === 0) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  Q.lag = (n, a, x) => { if (n === 0) return 1; let L0 = 1, L1 = 1 + a - x; for (let k = 1; k < n; k++) { const L2 = ((2 * k + 1 + a - x) * L1 - (k + a) * L0) / (k + 1); L0 = L1; L1 = L2; } return L1; };
  Q.fact = (n) => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; };
  Q.nice = (a, b, n = 5) => {
    const span = b - a; if (span <= 0) return [a];
    const step0 = span / n, mag = Math.pow(10, Math.floor(Math.log10(step0))), r = step0 / mag;
    const step = (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * mag;
    const out = []; for (let v = Math.ceil(a / step - 1e-9) * step; v <= b + 1e-9 * span; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
    return out;
  };
  Q.fmt = (v) => { if (v === 0) return '0'; const a = Math.abs(v); if (a >= 1e4 || a < 1e-3) return v.toExponential(0).replace('e+', 'e'); return String(+v.toPrecision(4)); };
  /* complex helpers: [re, im] */
  Q.cx = { add: (a, b) => [a[0] + b[0], a[1] + b[1]], mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], conj: a => [a[0], -a[1]], abs2: a => a[0] * a[0] + a[1] * a[1], arg: a => Math.atan2(a[1], a[0]), exp: t => [Math.cos(t), Math.sin(t)], sc: (a, s) => [a[0] * s, a[1] * s] };

  /* ---------- colour maps ---------- */
  const lerp = (a, b, t) => a + (b - a) * t;
  const hex = (r, g, b) => '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const stops = (S, t) => { t = Math.max(0, Math.min(1, t)); const k = Math.min(S.length - 2, Math.floor(t * (S.length - 1))); const u = t * (S.length - 1) - k; return hex(lerp(S[k][0], S[k + 1][0], u), lerp(S[k][1], S[k + 1][1], u), lerp(S[k][2], S[k + 1][2], u)); };
  const VIR = [[68, 1, 84], [65, 68, 135], [42, 120, 142], [34, 168, 132], [122, 209, 81], [253, 231, 37]];
  const DIV = [[33, 76, 160], [103, 150, 210], [247, 247, 247], [228, 129, 102], [178, 34, 34]];
  const HOT = [[255, 255, 255], [254, 224, 160], [240, 130, 60], [190, 40, 40], [90, 10, 30]];
  Q.vir = t => stops(VIR, t);
  Q.div = t => stops(DIV, (t + 1) / 2); // t in [-1,1]
  Q.hot = t => stops(HOT, t);
  Q.hue = (ang, l = 50, s = 75) => { let h = ((ang * 180 / Math.PI) % 360 + 360) % 360; return `hsl(${n2(h)},${s}%,${l}%)`; };

  /* ---------- axes and plots ---------- */
  Q.axes = (o) => {
    const W = o.W || 480, H = o.H || 330, m = Object.assign({ l: 58, r: 18, t: o.title ? 30 : 14, b: 46 }, o.m || {});
    const lx = o.logx, ly = o.logy;
    const tx = v => lx ? Math.log10(v) : v, ty = v => ly ? Math.log10(v) : v;
    const [x0, x1] = o.x.map(tx), [y0, y1] = o.y.map(ty);
    const X = v => m.l + (tx(v) - x0) / (x1 - x0) * (W - m.l - m.r);
    const Y = v => H - m.b - (ty(v) - y0) / (y1 - y0) * (H - m.t - m.b);
    let s = '';
    const xt = o.xt || (lx ? decades(o.x) : Q.nice(o.x[0], o.x[1], o.nx || 6));
    const yt = o.yt || (ly ? decades(o.y) : Q.nice(o.y[0], o.y[1], o.ny || 5));
    if (o.grid !== false) { xt.forEach(v => s += Q.line(X(v), m.t, X(v), H - m.b, C.grid, 1)); yt.forEach(v => s += Q.line(m.l, Y(v), W - m.r, Y(v), C.grid, 1)); }
    s += Q.rect(m.l, m.t, W - m.l - m.r, H - m.t - m.b, 'none', C.mute, 1);
    const xlab = o.xlab || Q.fmt, ylab = o.ylab || Q.fmt;
    xt.forEach(v => { s += Q.line(X(v), H - m.b, X(v), H - m.b + 4, C.mute, 1) + Q.text(X(v), H - m.b + 14, xlab(v), { size: 11, c: C.mute }); });
    yt.forEach(v => { s += Q.line(m.l - 4, Y(v), m.l, Y(v), C.mute, 1) + Q.text(m.l - 7, Y(v), ylab(v), { size: 11, c: C.mute, a: 'end' }); });
    if (o.xl) s += Q.text(m.l + (W - m.l - m.r) / 2, H - 12, o.xl, { size: 12 });
    if (o.yl) s += Q.text(15, m.t + (H - m.t - m.b) / 2, o.yl, { size: 12, rot: -90 });
    if (o.title) s += Q.title(W, o.title);
    return { X, Y, svg: s, W, H, m, clip: `M${m.l} ${m.t}H${W - m.r}V${H - m.b}H${m.l}Z` };
  };
  function decades(r) { const out = []; for (let e = Math.ceil(Math.log10(r[0]) - 1e-9); e <= Math.floor(Math.log10(r[1]) + 1e-9); e++) out.push(Math.pow(10, e)); return out; }
  Q.legend = (items, x, y) => items.map((it, i) => (it.marker ? Q.circ(x + 9, y + i * 17, 4, it.c, it.c, 1) : Q.line(x, y + i * 17, x + 18, y + i * 17, it.c, 2.2, it.dash || '')) + Q.text(x + 24, y + i * 17, it.label, { size: 11, a: 'start' })).join('');
  /* series: {pts, c, w, dash, mk (marker radius), label, fill (area to baseline), err} */
  Q.plot = (o) => {
    const A = Q.axes(o); let s = A.svg; const id = 'c' + Math.floor(Math.random() * 1e9);
    s += `<clipPath id="${id}"><path d="${A.clip}"/></clipPath><g clip-path="url(#${id})">`;
    (o.bands || []).forEach(b => { s += Q.rect(A.X(b.x0), A.m.t, A.X(b.x1) - A.X(b.x0), A.H - A.m.t - A.m.b, b.c, 'none', 0, 0, 'opacity="0.18"'); });
    (o.hl || []).forEach(h => { s += Q.line(A.m.l, A.Y(h.y), A.W - A.m.r, A.Y(h.y), h.c || C.mute, 1.3, h.dash || '5 4'); if (h.label) s += Q.text(A.W - A.m.r - 4, A.Y(h.y) - 8, h.label, { size: 10.5, a: 'end', c: h.c || C.mute }); });
    (o.vl || []).forEach(h => { s += Q.line(A.X(h.x), A.m.t, A.X(h.x), A.H - A.m.b, h.c || C.mute, 1.3, h.dash || '5 4'); if (h.label) s += Q.text(A.X(h.x) + 4, A.m.t + 10, h.label, { size: 10.5, a: 'start', c: h.c || C.mute }); });
    o.series.forEach((se, i) => {
      const c = se.c || Q.PAL[i % 8]; const P = se.pts.map(p => [A.X(p[0]), A.Y(p[1])]);
      if (se.fill) s += Q.path(Q.pl(P) + `L${n2(P[P.length - 1][0])} ${n2(A.Y(se.base ?? (o.logy ? o.y[0] : 0)))}L${n2(P[0][0])} ${n2(A.Y(se.base ?? (o.logy ? o.y[0] : 0)))}Z`, 'none', c, 0, 'opacity="0.18"');
      if (se.err) se.pts.forEach((p, k) => { s += Q.line(A.X(p[0]), A.Y(p[1] - se.err[k]), A.X(p[0]), A.Y(p[1] + se.err[k]), c, 1); });
      if (se.w !== 0) s += Q.path(Q.pl(P), c, 'none', se.w || 2, se.dash ? `stroke-dasharray="${se.dash}"` : '');
      if (se.mk) P.forEach(p => s += Q.circ(p[0], p[1], se.mk, se.hollow ? '#fff' : c, c, 1.2));
    });
    s += '</g>';
    (o.notes || []).forEach(nn => s += Q.text(A.X(nn[0]), A.Y(nn[1]), nn[2], Object.assign({ size: 11 }, nn[3] || {})));
    const leg = o.series.filter(se => se.label).map((se) => ({ label: se.label, c: se.c || Q.PAL[o.series.indexOf(se) % 8], dash: se.dash, marker: se.w === 0 }));
    if (leg.length) { const lx = o.legX ?? (A.W - A.m.r - 150), ly = o.legY ?? (A.m.t + 14); s += Q.rect(lx - 6, ly - 10, 152, leg.length * 17 + 4, '#ffffffd9', C.grid, 1, 4) + Q.legend(leg, lx, ly); }
    return Q.svg(A.W, A.H, s + (o.extra ? o.extra(A) : ''));
  };
  /* bars: labels, values (array) or groups: [{vals, c, label}] */
  Q.bars = (o) => {
    const groups = o.groups || [{ vals: o.values, c: o.c || C.blue }];
    const n = o.labels.length, lo = o.y ? o.y[0] : Math.min(0, ...groups.flatMap(g => g.vals)), hi = o.y ? o.y[1] : Math.max(...groups.flatMap(g => g.vals)) * 1.12;
    const A = Q.axes(Object.assign({}, o, { x: [0, n], y: [lo, hi], xt: [], nx: 0 })); let s = A.svg;
    const bw = (A.X(1) - A.X(0)) * 0.78 / groups.length;
    groups.forEach((g, gi) => g.vals.forEach((v, i) => {
      const x = A.X(i) + (A.X(1) - A.X(0)) * 0.11 + gi * bw; const y0 = A.Y(Math.max(0, lo)), y1 = A.Y(v);
      const col = typeof g.c === 'function' ? g.c(v, i) : (Array.isArray(g.c) ? g.c[i] : g.c);
      s += Q.rect(x, Math.min(y0, y1), bw - 1, Math.abs(y1 - y0), col, 'none', 0);
      if (o.err) s += Q.line(x + bw / 2, A.Y(v - o.err[i]), x + bw / 2, A.Y(v + o.err[i]), C.ink, 1.2);
      if (o.vlab) s += Q.text(x + bw / 2, (v >= 0 ? y1 - 7 : y1 + 9), o.vlab(v), { size: 10, c: C.mute });
    }));
    if (lo < 0) s += Q.line(A.m.l, A.Y(0), A.W - A.m.r, A.Y(0), C.ink, 1);
    o.labels.forEach((l, i) => s += Q.text(A.X(i + 0.5), A.H - A.m.b + 14, l, { size: o.ls || 11, c: C.ink, rot: o.rotl || 0, a: o.rotl ? 'end' : 'middle', mono: o.mono }));
    (o.hl || []).forEach(h => { s += Q.line(A.m.l, A.Y(h.y), A.W - A.m.r, A.Y(h.y), h.c || C.mute, 1.3, '5 4'); if (h.label) s += Q.text(A.W - A.m.r - 4, A.Y(h.y) - 8, h.label, { size: 10.5, a: 'end', c: h.c || C.mute }); });
    if (o.groups && o.groups.some(g => g.label)) { const lx = A.W - A.m.r - 140, ly = A.m.t + 12; s += Q.rect(lx - 6, ly - 10, 142, o.groups.length * 17 + 4, '#ffffffd9', C.grid, 1, 4); o.groups.forEach((g, i) => s += Q.rect(lx, ly + i * 17 - 5, 12, 10, g.c, 'none', 0) + Q.text(lx + 18, ly + i * 17, g.label, { size: 11, a: 'start' })); }
    return Q.svg(A.W, A.H, s + (o.extra ? o.extra(A) : ''));
  };
  Q.cbar = (x, y, w, h, cm, lo, hi, lab, ticks) => {
    let s = ''; const N = 40; for (let i = 0; i < N; i++) { const t = i / (N - 1); s += Q.rect(x, y + h - (i + 1) * h / N, w, h / N + 0.6, cm(lo + (hi - lo) * t), 'none', 0); }
    s += Q.rect(x, y, w, h, 'none', C.mute, 1);
    (ticks || [lo, (lo + hi) / 2, hi]).forEach(v => s += Q.text(x + w + 4, y + h - (v - lo) / (hi - lo) * h, Q.fmt(+v.toFixed(3)), { size: 10, a: 'start', c: C.mute }));
    if (lab) s += Q.text(x + w / 2, y - 9, lab, { size: 10.5 });
    return s;
  };
  /* heatmap: M rows x cols; cm(value)->colour expects normalized value via norm */
  Q.heat = (o) => {
    const M = o.M, R = M.length, K = M[0].length, W = o.W || 480, H = o.H || 360;
    const m = Object.assign({ l: 60, r: 70, t: o.title ? 34 : 16, b: 40 }, o.m || {});
    const cw = (W - m.l - m.r) / K, ch = (H - m.t - m.b) / R, sz = Math.min(cw, ch), ox = m.l + ((W - m.l - m.r) - sz * K) / 2, oy = m.t;
    const lo = o.vmin ?? Math.min(...M.flat()), hi = o.vmax ?? Math.max(...M.flat());
    const cm = o.cm || (v => Q.vir((v - lo) / (hi - lo || 1)));
    let s = o.title ? Q.title(W, o.title) : '';
    for (let i = 0; i < R; i++) for (let j = 0; j < K; j++) {
      s += Q.rect(ox + j * sz, oy + i * sz, sz, sz, cm(M[i][j]), '#ffffff', o.gap ?? 1);
      if (o.vals) s += Q.text(ox + j * sz + sz / 2, oy + i * sz + sz / 2, o.vals(M[i][j], i, j), { size: Math.min(11, sz / 3.2), c: o.vc ? o.vc(M[i][j]) : C.ink });
    }
    (o.rl || []).forEach((l, i) => s += Q.text(ox - 6, oy + i * sz + sz / 2, l, { size: o.ls || 11, a: 'end', mono: o.mono }));
    (o.cl || []).forEach((l, j) => s += Q.text(ox + j * sz + sz / 2, oy + R * sz + 12, l, { size: o.ls || 11, mono: o.mono, rot: o.rotc || 0, a: o.rotc ? 'end' : 'middle' }));
    if (o.xl) s += Q.text(ox + K * sz / 2, H - 8, o.xl, { size: 12 });
    if (o.yl) s += Q.text(14, oy + R * sz / 2, o.yl, { size: 12, rot: -90 });
    if (o.cbar !== false) s += Q.cbar(ox + K * sz + 14, oy + 8, 12, Math.min(R * sz - 16, 220), o.cbcm || cm, o.cblo ?? lo, o.cbhi ?? hi, o.cblab || '');
    return Q.svg(W, H, s);
  };
  /* scalar field f(x,y) over a box, drawn as cells */
  Q.field = (o) => {
    const W = o.W || 480, H = o.H || 360, N = o.n || 64;
    const A = Q.axes(Object.assign({ W, H, grid: false, m: { l: 52, r: 78, t: o.title ? 30 : 14, b: 44 } }, o, { x: o.xr, y: o.yr }));
    let s = ''; const vals = [];
    for (let i = 0; i < N; i++) { vals.push([]); for (let j = 0; j < N; j++) { const x = o.xr[0] + (o.xr[1] - o.xr[0]) * (j + 0.5) / N, y = o.yr[0] + (o.yr[1] - o.yr[0]) * (i + 0.5) / N; vals[i].push(o.f(x, y)); } }
    let lo = o.vmin, hi = o.vmax; if (lo === undefined) { lo = Math.min(...vals.flat()); hi = Math.max(...vals.flat()); }
    if (o.sym) { const a = Math.max(Math.abs(lo), Math.abs(hi)); lo = -a; hi = a; }
    const cm = o.sym ? (v => Q.div(v / hi)) : (o.cm || (v => Q.vir((v - lo) / (hi - lo || 1))));
    const dx = (A.X(o.xr[1]) - A.X(o.xr[0])) / N, dy = (A.Y(o.yr[0]) - A.Y(o.yr[1])) / N;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) s += `<rect x="${n2(A.X(o.xr[0]) + j * dx)}" y="${n2(A.Y(o.yr[0]) - (i + 1) * dy)}" width="${n2(dx + 0.5)}" height="${n2(dy + 0.5)}" fill="${cm(vals[i][j])}"/>`;
    s += A.svg + Q.cbar(W - 66, A.m.t + 6, 12, Math.min(200, H - A.m.t - A.m.b - 12), o.sym ? (v => Q.div(v / hi)) : cm, lo, hi, o.cblab || '');
    if (o.extra) s += o.extra(A, vals);
    return Q.svg(W, H, s);
  };

  /* ---------- 3D ---------- */
  Q.proj = (az = -0.6, el = 0.35, sc = 1, cx = 0, cy = 0) => (x, y, z) => {
    const ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el);
    const xr = x * ca - y * sa, yr = x * sa + y * ca; // rotate about z
    const sx = cx + sc * yr, sy = cy - sc * (z * ce - xr * se), d = xr * ce + z * se;
    return [sx, sy, d];
  };
  /* Bloch sphere: vecs [{v:[x,y,z], c, label}], pts [{v, c, r}], paths [{pts:[[x,y,z]], c}] */
  Q.bloch = (o = {}) => {
    const W = o.W || 360, H = o.H || 340, R = o.R || 120, P = Q.proj(o.az ?? -0.75, o.el ?? 0.33, R, W / 2, H / 2 + (o.title ? 10 : 0));
    let s = o.title ? Q.title(W, o.title) : '';
    s += Q.circ(W / 2, H / 2 + (o.title ? 10 : 0), R, o.ball ? '#eef3fb' : '#f7f9fc', C.mute, 1.2);
    const ring = (f, c, w) => { let fr = [], bk = []; for (let i = 0; i <= 120; i++) { const t = 2 * Math.PI * i / 120, p = P(...f(t)); (p[2] >= -1e-9 ? fr : bk).push(p); } const seg = (arr, dash) => { let out = '', cur = []; arr.forEach((p, k) => { cur.push(p); }); return cur.length > 1 ? Q.path(Q.pl(cur), c, 'none', w, dash ? `stroke-dasharray="${dash}"` : '') : ''; };
      let out = ''; let cur = [], front = null; for (let i = 0; i <= 120; i++) { const t = 2 * Math.PI * i / 120, p = P(...f(t)), fr2 = p[2] >= -1e-9; if (front === null) front = fr2; if (fr2 !== front) { out += Q.path(Q.pl(cur.concat([p])), c, 'none', w, front ? '' : 'stroke-dasharray="3 4"'); cur = [p]; front = fr2; } else cur.push(p); } if (cur.length > 1) out += Q.path(Q.pl(cur), c, 'none', w, front ? '' : 'stroke-dasharray="3 4"'); return out; };
    s += ring(t => [Math.cos(t), Math.sin(t), 0], C.mute, 1);
    if (o.meridian !== false) s += ring(t => [Math.cos(t), 0, Math.sin(t)], C.grid, 1);
    const ax = o.axes || [['x', [1, 0, 0]], ['y', [0, 1, 0]], ['z', [0, 0, 1]]];
    ax.forEach(([l, v]) => { const a = P(...v.map(x => -x)), b = P(...v); s += Q.line(a[0], a[1], b[0], b[1], '#b8c1cc', 1, '2 3'); const lb = P(...v.map(x => x * 1.16)); s += Q.text(lb[0], lb[1], l, { size: 13, it: true }); });
    (o.poles || [['|0⟩', [0, 0, 1]], ['|1⟩', [0, 0, -1]]]).forEach(([l, v]) => { const p = P(...v); s += Q.text(p[0] + 18, p[1] + (v[2] > 0 ? -6 : 8), l, { size: 12, c: C.mute }); });
    (o.paths || []).forEach(pa => { s += Q.path(Q.pl(pa.pts.map(v => P(...v))), pa.c || C.amber, 'none', pa.w || 2, pa.dash ? `stroke-dasharray="${pa.dash}"` : ''); });
    (o.pts || []).forEach(pt => { const p = P(...pt.v); s += Q.circ(p[0], p[1], pt.r || 4, pt.c || C.red, '#fff', 1); if (pt.label) s += Q.text(p[0] + 8, p[1] - 8, pt.label, { size: 11, a: 'start', c: pt.c }); });
    (o.vecs || []).forEach(ve => { const o0 = P(0, 0, 0), p = P(...ve.v); s += Q.arrow(o0[0], o0[1], p[0], p[1], ve.c || C.red, 2.4, 9); if (ve.label) { const q = P(...ve.v.map(x => x * 1.12)); s += Q.text(q[0] + (ve.dx || 10), q[1] + (ve.dy || -4), ve.label, { size: 12, c: ve.c || C.red, w: 700, a: 'start' }); } });
    if (o.extra) s += o.extra(P);
    return o.raw ? s : Q.svg(W, H, s);
  };
  /* 3D bars for city plots: M real matrix */
  Q.city = (M, o = {}) => {
    const n = M.length, W = o.W || 300, H = o.H || 300, P = Q.proj(o.az ?? 0.75, o.el ?? 0.55, o.sc || 30, o.cx || W / 2, o.cy || H * 0.62), h = o.hs || 2.4, bw = 0.7;
    let s = o.title ? Q.text(W / 2, 16, o.title, { size: 12.5, w: 700 }) : '';
    for (let i = 0; i <= n; i++) { const a = P(i - n / 2, -n / 2, 0), b = P(i - n / 2, n / 2, 0), c = P(-n / 2, i - n / 2, 0), d = P(n / 2, i - n / 2, 0); s += Q.line(a[0], a[1], b[0], b[1], C.grid, 1) + Q.line(c[0], c[1], d[0], d[1], C.grid, 1); }
    const cells = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) cells.push([i, j]);
    cells.sort((A, B) => (P(A[0] - n / 2 + .5, A[1] - n / 2 + .5, 0)[2]) - (P(B[0] - n / 2 + .5, B[1] - n / 2 + .5, 0)[2]));
    cells.forEach(([i, j]) => {
      const v = M[i][j]; if (Math.abs(v) < 1e-9) return; const x0 = i - n / 2 + (1 - bw) / 2, y0 = j - n / 2 + (1 - bw) / 2, z = v * h;
      const base = v >= 0 ? (o.pos || C.blue) : (o.neg || C.red);
      const c3 = (x, y, zz) => P(x, y, zz);
      const top = [c3(x0, y0, z), c3(x0 + bw, y0, z), c3(x0 + bw, y0 + bw, z), c3(x0, y0 + bw, z)];
      const f1 = [c3(x0 + bw, y0, 0), c3(x0 + bw, y0 + bw, 0), c3(x0 + bw, y0 + bw, z), c3(x0 + bw, y0, z)];
      const f2 = [c3(x0, y0 + bw, 0), c3(x0 + bw, y0 + bw, 0), c3(x0 + bw, y0 + bw, z), c3(x0, y0 + bw, z)];
      const f3 = [c3(x0, y0, 0), c3(x0 + bw, y0, 0), c3(x0 + bw, y0, z), c3(x0, y0, z)];
      const f4 = [c3(x0, y0, 0), c3(x0, y0 + bw, 0), c3(x0, y0 + bw, z), c3(x0, y0, z)];
      [f3, f4, f1, f2].sort((a, b) => (a.reduce((t, p) => t + p[2], 0)) - (b.reduce((t, p) => t + p[2], 0))).forEach((f, k) => s += Q.poly(f, base, '#ffffff', 0.6, `fill-opacity="${0.55 + 0.12 * k}"`));
      s += Q.poly(top, base, '#ffffff', 0.6, 'fill-opacity="0.95"');
    });
    (o.labels || []).forEach((l, i) => { const a = P(i - n / 2 + .5, n / 2 + .55, 0), b = P(n / 2 + .55, i - n / 2 + .5, 0); s += Q.text(a[0], a[1] + 6, l, { size: 9.5, c: C.mute }) + Q.text(b[0] + 6, b[1] + 4, l, { size: 9.5, c: C.mute }); });
    return s;
  };

  /* ---------- graphs ---------- */
  Q.graph = (nodes, edges, o = {}) => {
    const map = {}; nodes.forEach(nd => map[nd.id] = nd); let s = '';
    edges.forEach(e => { const a = map[e[0]], b = map[e[1]], st = e[2] || {}; if (st.curve) { const mx = (a.x + b.x) / 2 + st.curve * (b.y - a.y), my = (a.y + b.y) / 2 - st.curve * (b.x - a.x); s += Q.path(`M${a.x} ${a.y}Q${n2(mx)} ${n2(my)} ${b.x} ${b.y}`, st.c || C.mute, 'none', st.w || 1.6, st.dash ? `stroke-dasharray="${st.dash}"` : ''); } else s += Q.line(a.x, a.y, b.x, b.y, st.c || C.mute, st.w || 1.6, st.dash || ''); if (st.label) s += Q.text((a.x + b.x) / 2 + (st.lx || 0), (a.y + b.y) / 2 + (st.ly || -7), st.label, { size: 10.5, c: st.lc || C.ink }); });
    nodes.forEach(nd => {
      const r = nd.r || o.r || 11, f = nd.fill || o.fill || '#fff', sc = nd.stroke || o.stroke || C.ink;
      if (nd.shape === 'sq') s += Q.rect(nd.x - r, nd.y - r, 2 * r, 2 * r, f, sc, 1.4, 2);
      else if (nd.shape === 'tri') s += Q.poly([[nd.x, nd.y - r], [nd.x + r, nd.y + r * .8], [nd.x - r, nd.y + r * .8]], f, sc, 1.4);
      else if (nd.shape === 'dia') s += Q.poly([[nd.x, nd.y - r], [nd.x + r, nd.y], [nd.x, nd.y + r], [nd.x - r, nd.y]], f, sc, 1.4);
      else if (nd.shape !== 'none') s += Q.circ(nd.x, nd.y, r, f, sc, 1.4);
      if (nd.label !== undefined) s += Q.text(nd.x + (nd.lx || 0), nd.y + (nd.ly || 0), nd.label, { size: nd.ls || 10.5, c: nd.lc || C.ink, w: nd.lw });
    });
    return s;
  };

  /* ---------- quantum circuits ---------- */
  /* ops: {t:'g',q,s,c,col} {t:'cx',c,q,col} {t:'cz',c,q} {t:'m',q} {t:'sw',a,b} {t:'box',qs:[],s} {t:'cg',cs:[],q,s} {t:'bar',col} {t:'ccx',cs,q}; col optional (auto) */
  Q.circuit = (nq, ops, o = {}) => {
    const dx = o.dx || 46, dy = o.dy || 42, x0 = o.x0 || 62, y0 = o.y0 || (o.title ? 44 : 28);
    const free = Array(nq).fill(0); let maxc = 0;
    ops.forEach(op => { const qs = op.t === 'bar' ? [...Array(nq).keys()] : op.t === 'box' ? op.qs : op.t === 'sw' ? [op.a, op.b] : [op.q, ...(op.cs || []), ...(op.c !== undefined && op.t !== 'g' ? [op.c] : [])]; const lo = Math.min(...qs), hi = Math.max(...qs); let c = op.col; if (c === undefined) { c = 0; for (let k = lo; k <= hi; k++) c = Math.max(c, free[k]); } for (let k = lo; k <= hi; k++) free[k] = c + (op.w || 1); op._c = c; maxc = Math.max(maxc, c + (op.w || 1)); });
    const W = o.W || x0 + dx * (maxc + 0.5) + 30, H = o.H || y0 + dy * (nq - 1) + (o.cbit ? 60 : 30);
    const X = c => x0 + dx * (c + 0.5), Yq = q => y0 + dy * q;
    let s = o.title ? Q.title(W, o.title) : '';
    for (let q = 0; q < nq; q++) { s += Q.line(x0 - 8, Yq(q), W - 18, Yq(q), C.ink, 1.2); s += Q.text(x0 - 14, Yq(q), (o.labels || [])[q] ?? `q${q}`, { size: 12, a: 'end', it: !(o.labels) }); }
    if (o.cbit) { const yc = Yq(nq - 1) + 40; s += Q.line(x0 - 8, yc - 2, W - 18, yc - 2, C.mute, 1) + Q.line(x0 - 8, yc + 2, W - 18, yc + 2, C.mute, 1) + Q.text(x0 - 14, yc, 'c', { size: 12, a: 'end', it: true }); }
    const box = (x, y, lab, fill, w = 30) => Q.rect(x - w / 2, y - 15, w, 30, fill || '#e6edfb', C.blue, 1.3, 3) + Q.text(x, y + 1, lab, { size: lab.length > 3 ? 10 : 12.5, w: 600 });
    const dot = (x, y) => Q.circ(x, y, 4.5, C.ink, C.ink, 1);
    const oplus = (x, y) => Q.circ(x, y, 10, '#fff', C.ink, 1.4) + Q.line(x - 10, y, x + 10, y, C.ink, 1.4) + Q.line(x, y - 10, x, y + 10, C.ink, 1.4);
    ops.forEach(op => {
      const x = X(op._c + ((op.w || 1) - 1) / 2);
      if (op.t === 'g') s += box(x, Yq(op.q), op.s, op.fill, op.bw);
      else if (op.t === 'cx' || op.t === 'cz' || op.t === 'cg' || op.t === 'ccx') {
        const cs = op.cs || [op.c]; const all = [...cs, op.q]; s += Q.line(x, Yq(Math.min(...all)), x, Yq(Math.max(...all)), C.ink, 1.4);
        cs.forEach(c => s += dot(x, Yq(c)));
        if (op.t === 'cx' || op.t === 'ccx') s += oplus(x, Yq(op.q)); else if (op.t === 'cz') s += dot(x, Yq(op.q)); else s += box(x, Yq(op.q), op.s, op.fill);
      } else if (op.t === 'm') { const y = Yq(op.q); s += Q.rect(x - 15, y - 15, 30, 30, '#f1f3f5', C.ink, 1.3, 3) + Q.path(`M${x - 10} ${y + 6}A11 11 0 0 1 ${x + 10} ${y + 6}`, C.ink, 'none', 1.3) + Q.arrow(x, y + 7, x + 8, y - 9, C.ink, 1.2, 5); if (o.cbit) { const yc = Yq(nq - 1) + 40; s += Q.line(x - 2, y + 15, x - 2, yc - 5, C.mute, 1) + Q.line(x + 2, y + 15, x + 2, yc - 5, C.mute, 1) + Q.poly([[x, yc], [x - 5, yc - 7], [x + 5, yc - 7]], C.mute, C.mute, 1); } }
      else if (op.t === 'sw') { s += Q.line(x, Yq(op.a), x, Yq(op.b), C.ink, 1.4); [op.a, op.b].forEach(q => s += Q.line(x - 7, Yq(q) - 7, x + 7, Yq(q) + 7, C.ink, 1.8) + Q.line(x - 7, Yq(q) + 7, x + 7, Yq(q) - 7, C.ink, 1.8)); }
      else if (op.t === 'box') { const lo = Math.min(...op.qs), hi = Math.max(...op.qs), w = (op.w || 1) * dx - 12; s += Q.rect(x - w / 2, Yq(lo) - 16, w, Yq(hi) - Yq(lo) + 32, op.fill || '#f3ecfb', op.stroke || C.violet, 1.3, 4) + Q.text(x, (Yq(lo) + Yq(hi)) / 2, op.s, { size: 12, w: 600 }); }
      else if (op.t === 'bar') s += Q.line(x, Yq(0) - 18, x, Yq(nq - 1) + 18, C.mute, 1.2, '4 3');
    });
    if (o.extra) s += o.extra({ X, Yq, W, H });
    return o.raw ? { s, W, H, X, Yq } : Q.svg(W, H, s);
  };

  /* ---------- physics ---------- */
  Q.blochOf = (a, b) => { // state a|0>+b|1>, complex arrays
    const x = 2 * (a[0] * b[0] + a[1] * b[1]), y = 2 * (a[0] * b[1] - a[1] * b[0]), z = Q.cx.abs2(a) - Q.cx.abs2(b); return [x, y, z];
  };
  Q.sph = (th, ph, r = 1) => [r * Math.sin(th) * Math.cos(ph), r * Math.sin(th) * Math.sin(ph), r * Math.cos(th)];
  /* Wigner functions with alpha = x + i p, convention W integrates to 1 over d^2 alpha */
  Q.W = {
    coh: (b) => (x, p) => 2 / Math.PI * Math.exp(-2 * ((x - b[0]) ** 2 + (p - b[1]) ** 2)),
    fock: (n) => (x, p) => { const r2 = x * x + p * p; return 2 / Math.PI * (n % 2 ? -1 : 1) * Math.exp(-2 * r2) * Q.lag(n, 0, 4 * r2); },
    cat: (b, sgn = 1) => (x, p) => { const N2 = 1 / (2 * (1 + sgn * Math.exp(-2 * b * b))); return N2 * 2 / Math.PI * (Math.exp(-2 * ((x - b) ** 2 + p * p)) + Math.exp(-2 * ((x + b) ** 2 + p * p)) + sgn * 2 * Math.exp(-2 * (x * x + p * p)) * Math.cos(4 * b * p)); },
    sq: (r) => (x, p) => 2 / Math.PI * Math.exp(-2 * Math.exp(2 * r) * x * x - 2 * Math.exp(-2 * r) * p * p),
    th: (nb) => (x, p) => 2 / (Math.PI * (2 * nb + 1)) * Math.exp(-2 * (x * x + p * p) / (2 * nb + 1)),
  };
  Q.husimiCat = (b, sgn = 1) => (x, p) => { // Q(alpha)=|<alpha|psi>|^2/pi
    const N2 = 1 / (2 * (1 + sgn * Math.exp(-2 * b * b))); const a2 = x * x + p * p;
    const ov = (bb) => { const e = Math.exp(-a2 / 2 - bb * bb / 2 + x * bb); return [e * Math.cos(-p * bb), e * Math.sin(-p * bb)]; }; // <alpha|beta>= exp(-|a|^2/2-|b|^2/2+a* b)
    const s1 = ov(b), s2 = ov(-b); const t = [s1[0] + sgn * s2[0], s1[1] + sgn * s2[1]]; return N2 * Q.cx.abs2(t) / Math.PI;
  };
  /* simple 2x2 / 4x4 complex matrices as arrays of [re,im] */
  Q.kron = (A, B) => { const a = A.length, b = B.length, R = []; for (let i = 0; i < a * b; i++) { R.push([]); for (let j = 0; j < a * b; j++) R[i].push(Q.cx.mul(A[Math.floor(i / b)][Math.floor(j / b)], B[i % b][j % b])); } return R; };
  Q.dm = (psi) => psi.map(a => psi.map(b => Q.cx.mul(a, Q.cx.conj(b))));
  Q.bits = (k, n) => k.toString(2).padStart(n, '0');
  Q.ket = (s) => '|' + s + '⟩';
  G.Q = Q;
  G.QV = G.QV || { entries: [], cats: [] };
  G.V = (e) => G.QV.entries.push(e);
})(typeof window !== 'undefined' ? window : globalThis);

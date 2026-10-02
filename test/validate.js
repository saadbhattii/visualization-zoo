// Node harness: load all scripts, validate, dump SVGs.
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = { console, Math, JSON, Object, Array, String, Number, Date }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
const files = ['js/lib.js', 'js/cats.js', ...fs.readdirSync(path.join(root, 'js/zoo')).sort().map(f => 'js/zoo/' + f)];
files.forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));
const E = ctx.QV.entries; const errs = []; const ids = new Set(), names = new Set(), nums = new Set();
const req = ['id', 'n', 'cat', 'dom', 'form', 'name', 'what', 'read', 'ex', 'used', 'draw'];
fs.mkdirSync(process.env.OUT||'/tmp/svg', { recursive: true });
const only = process.argv[2];
for (const e of E) {
  for (const k of req) if (e[k] === undefined) errs.push(`${e.id}: missing ${k}`);
  if (ids.has(e.id)) errs.push('dup id ' + e.id); ids.add(e.id);
  if (names.has(e.name.toLowerCase())) errs.push('dup name ' + e.name); names.add(e.name.toLowerCase());
  if (nums.has(e.n)) errs.push('dup num ' + e.n); nums.add(e.n);
  if (!ctx.QV.cats.find(c => c.id === e.cat)) errs.push(e.id + ' bad cat');
  if (!ctx.QV.doms[e.dom]) errs.push(e.id + ' bad dom'); if (!ctx.QV.forms[e.form]) errs.push(e.id + ' bad form');
  const txt = JSON.stringify(e, (k, v) => typeof v === 'function' ? undefined : v);
  if (/[\u2014\u2013]/.test(txt.replace(/https?:[^"]*/g, ''))) errs.push(e.id + ' has dash char');
  (e.ax || []).forEach(a => { if (!/^(\d{4}\.\d{4,5}|[a-z\-]+(\.[A-Z]{2})?\/\d{7})$/.test(a)) errs.push(e.id + ' bad arxiv ' + a); });
  (e.rel || []).forEach(r => { if (!E.find(x => x.id === r)) errs.push(e.id + ' bad rel ' + r); });
  if (only && !e.id.match(only)) continue;
  try { const s = e.draw(); if (!s.startsWith('<svg')) errs.push(e.id + ' not svg'); if (/NaN|undefined|Infinity/.test(s)) errs.push(e.id + ' NaN/undefined in svg'); if (/[\u2014\u2013]/.test(s)) errs.push(e.id + ' dash in svg'); fs.writeFileSync('/tmp/svg/' + e.cat + '__' + e.id + '.svg', s); }
  catch (x) { errs.push(e.id + ' draw error: ' + x.message); }
}
console.log('entries', E.length, 'errors', errs.length); errs.forEach(x => console.log('  ' + x));
const byCat = {}; E.forEach(e => byCat[e.cat] = (byCat[e.cat] || 0) + 1); console.log(JSON.stringify(byCat));

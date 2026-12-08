/* Pixel art of the two of them, drawn one dot at a time. */
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const blend = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const mirror = rows => rows.map(r => r + [...r].reverse().join(''));

const ART = {
  girl: {
    front: mirror([
      "......ooooo", "....oohhhhh", "...ohhhHHhh", "..ohhHHHhhh", ".ohhHHhhhhh", ".ohhHhhhhhh", "ohhhhhhhhhd", "ohhhhhhhhds", "ohhhhhhddss", "ohhhhddssss",
      "ohhhdseeess", "ohhddseeess", "ohhdsseeess", "ohhdssEEEss", "ohhdbbbssms", "ohhhdsssssm", "ohhhhdsssss", "ohhhhoodsss"]),
    side: [
      "......oooooooo........", "....oohhhhhhhhoo......", "...ohhhhHHHhhhhho.....", "..ohhhHHHhhhhhhhho....", "..ohhHHhhhhhhhhhhho...", ".ohhhHhhhhhhhhhhhho...",
      ".ohhhhhhhhhhhhhhhhho..", ".ohhhhhhhhhhhhdhhhdo..", ".ohhhhhhhhhhhdsdhdso..", "ohhhhhhhhhhhdsssdsso..", "ohhhhhhhhhhdsssswesso.", "ohhhhhhhhhhdsssseesso.",
      "ohhhhhhhhhhdsssseesso.", "ohhhhhhhhhhdssssEEsso.", "ohhhhhhhhhhdsbbbssso..", "ohhhhhhhhhhhdssssmo...", "ohhhhhhhhhhhhdsssso...", ".ohhhhhhhhhhooooo....."],
    bodyF: mirror(["ohhhoopllll", "ohhhopppPpp", "ohhhossopPp", "ohhhosopppp", "ohhoosoRRRR", ".oo.osopppp", "....oopppPp", "....opppppp", "...oppPpppp", "...opllllll", "....ooooooo"]),
    bodyS: ["ohhhhhhhopllpo........", "ohhhhhhoppppppo.......", "ohhhhhhoppsspPo.......", "ohhhhhhoppssppo.......", ".ohhhhhoRRssRo........", "..ohhhoppppppo........", "...ooopppppppPo.......", "....oppppppPpppo......", "....opppPppppppo......", "....ollllllllllo......", ".....oooooooooo......."],
    leg: ["osso", "osso", "orro", "oooo"]
  },
  boy: {
    front: mirror([
      "......ooooo", "....oohhhhh", "...ohhhhHHH", "..ohhhHHHhh", ".ohhhHHhhhh", ".ohhhHhhhhh", ".ohhhhhhhhh", ".ohhhhhhhhh", ".ohhhdhhhdh", ".ohhdsdhdsd",
      ".ohdsseeess", "ossdsseeess", "osSdsseeess", ".oosssEEEss", "..obbbsssms", "..osssssssm", "...osssssss", "....ooSssss"]),
    side: [
      "......oooooooo........", "....oohhhhhhhhoo......", "...ohhhhHHHhhhhho.....", "..ohhhHHHhhhhhhhho....", "..ohhHHhhhhhhhhhhho...", ".ohhhHhhhhhhhhhhhho...",
      ".ohhhhhhhhhhhhhhhhho..", ".ohhhhhhhhhhhhhhhhho..", ".ohhhhhhhhhhhdhhdhdo..", ".ohhhhhhhhhhdsdhsdso..", ".ohhhhhhhhhdssswesso..", "..ohhhhosshdssseesso..",
      "..ohhhhosSssssseesso..", "..oohhhhoosssssEEsso..", "...oohhhhsssbbbssso...", "....oohhossssssssmo...", ".....ooossssssssso....", ".......oooossssooo...."],
    bodyF: mirror(["....oottTTT", "...ottttttt", "..ottottrrt", "..ottottrrr", "..ottotttrr", "..ottottttr", "..ossottttt", "...ooottttt", ".....oTTTTT", ".....ojjjjj", ".....ojjjjj"]),
    bodyS: ["......otTTTto.........", ".....otttttttto.......", ".....ottttotttto......", ".....otttottotto......", ".....otttottotto......", ".....otttottotto......", ".....otttossotto......", ".....ottttootttо......".replace('о', 'o'), ".....oTTTTTTTTTo......", ".....ojjjjjjjjjo......", ".....ojjjjjjjjo......."],
    leg: ["ojjjo", "ojjjo", "ojjjo", "orrro", "ooooo"]
  }
};
const BOW = ["oo...oo", "orooorо".replace('о', 'o'), "orrRrro", "oroooro", "oo...oo"];

function palette(L, girl) {
  return { o: '#3b1c2a', h: blend(L.hair, '#b5653f', girl ? 0.3 : 0.16), H: blend(L.hair, '#f0a878', 0.55), d: blend(L.hair, '#1a0810', girl ? 0.12 : 0.3), s: L.skin, S: blend(L.skin, '#c9644e', 0.35), e: '#2b1218', E: blend(L.eyes, '#2b1218', 0.3), w: '#ffffff', b: '#ff9a9d', m: '#c2405c',
    p: L.dress || '#ff9dbf', P: blend(L.dress || '#ff9dbf', '#b8346e', 0.32), l: L.trim || '#fff', R: L.bow || '#ff5f95', r: girl ? (L.shoes || '#ff5f95') : L.heart, t: L.top || '#fff1e2', T: blend(L.top || '#fff1e2', '#d08a78', 0.4), j: L.pants || '#6f8bb8', q: L.shoes || '#ffd0dd' };
}
const put = (x, rows, pal, ox, oy, map = c => c) => rows.forEach((r, j) => [...r].forEach((c, i) => { c = map(c, i, j); if (c && c !== '.') { x.fillStyle = pal[c] || '#f0f'; x.fillRect(ox + i, oy + j, 1, 1); } }));

function hat(x, kind, pal, ox, hy, side, up) {
  const R = (f, a, b, w, h) => { x.fillStyle = f; x.fillRect(ox + a, hy + b, w, h); };
  if (kind === 'ears') { for (const a of side ? [8] : [3, 14]) { R(pal.o, a + 1, -3, 3, 1); R(pal.o, a, -2, 5, 5); R(pal.h, a + 1, -2, 3, 5); R(pal.R, a + 2, -1, 1, 3); } }
  else if (kind === 'crown') { const n = side ? [3, 7, 11, 15] : [2, 6, 10, 14, 18]; n.forEach((a, i) => { const y = side ? [4, 3, 3, 5][i] : [5, 3, 2, 3, 5][i]; R('#4f9a58', a - 1, y + 1, 4, 1); R(['#fff6fb', pal.R, '#ffe07a', pal.R, '#fff6fb'][i], a, y, 2, 3); R(['#fff6fb', pal.R, '#ffe07a', pal.R, '#fff6fb'][i], a - 1, y + 1, 4, 1); R('#f0a038', a, y + 1, 1, 1); }); }
  else if (kind === 'beret') { R(pal.o, 5, -2, 13, 1); R(pal.o, 3, -1, 17, 5); R(pal.R, 4, -1, 15, 4); R(blend(pal.R, '#ffffff', 0.4), 6, -1, 6, 1); R(pal.o, 11, -4, 2, 2); }
  else if (kind === 'party') { for (let i = 0; i < 7; i++) { R(pal.o, 10 - i / 2 | 0, -7 + i, 3 + i, 1); R(i % 3 === 1 ? '#ffe07a' : pal.R, (10 - i / 2 | 0) + 1, -7 + i, 1 + i, 1); } R('#fff6fb', 10, -9, 3, 3); }
  else put(x, BOW, pal, ox + (side ? 3 : up ? 1 : 14), hy - 1 + (side ? 1 : 0));
}

const SW = 40, SH = 46, OX = 9, OY = 10;   // every frame sits in a 40x40 box, feet at the bottom
class Doll {
  constructor(L, girl) { this.hat = L.hat || 'bow'; this.A = ART[girl ? 'girl' : 'boy']; this.girl = girl; this.pal = palette(L, girl); this.cache = {}; }
  // dir: down, up, left, right. step: 0-3. eyes: open, closed, happy. pose: '', kneel, give, hug
  get(dir, step = 0, eyes = 'open', pose = '', pop = 0) {
    const key = [dir, step, eyes, pose, pop].join(); if (this.cache[key]) return this.cache[key];
    const [c, x] = mk(SW, SH), { A, pal, girl } = this, side = dir === 'left' || dir === 'right', up = dir === 'up', bob = step % 2, kn = pose === 'kneel' ? 4 : 0, hy = OY + bob + kn, by = hy + 17, floor = OY + 32;
    if (dir === 'left') { x.translate(SW, 0); x.scale(-1, 1); }
    const L = A.leg, lw = L[0].length, lh = L.length, legPal = girl ? { ...pal, s: '#fff0ee' } : { ...pal, r: pal.q }, ly = floor - lh;
    const leg = (lx, dy) => put(x, L, legPal, OX + lx, ly + dy);
    if (kn) { x.fillStyle = pal.o; x.fillRect(OX + 1, floor - 5, 12, 5); x.fillStyle = pal.j; x.fillRect(OX + 4, floor - 4, 8, 3); x.fillStyle = pal.q; x.fillRect(OX + 2, floor - 4, 2, 3); x.fillStyle = pal.o; x.fillRect(OX + 10, floor - 8, 9, 4); x.fillRect(OX + 14, floor - 6, 5, 6); x.fillStyle = pal.j; x.fillRect(OX + 11, floor - 7, 7, 3); x.fillRect(OX + 15, floor - 5, 3, 3); x.fillStyle = pal.q; x.fillRect(OX + 15, floor - 2, 4, 1); }
    else if (side) { const s = [0, 3, 0, -3][step]; if (pop) { x.fillStyle = pal.o; x.fillRect(OX + 2, ly, 7, 4); x.fillStyle = '#fff0ee'; x.fillRect(OX + 4, ly + 1, 5, 2); x.fillStyle = pal.r; x.fillRect(OX + 3, ly + 1, 2, 2); leg(girl ? 10 : 9, 0); } else { leg((girl ? 9 : 8) - s, s ? -1 : 0); leg((girl ? 10 : 9) + s, 0); } }
    else { const a = girl ? 6 : 5, b = 22 - a - lw; leg(a, step === 1 ? -2 : 0); leg(b, step === 3 ? -2 : 0); }
    const body = side ? A.bodyS : A.bodyF;
    if (up) { put(x, body, pal, OX, by, (ch, i, j) => ch === 'r' ? 't' : girl && j < 6 && i > 2 && i < 19 && ch !== '.' ? (j === 5 ? (i % 3 ? 'h' : 'o') : (i % 5 === 2 ? 'd' : 'h')) : ch); }
    else put(x, body, pal, OX, by, side && pose ? (ch, i, j) => (girl ? (ch === 's' ? 'p' : ch) : (i > 8 && i < 13 && j > 1 && j < 8 && (ch === 'o' || ch === 's') ? 't' : ch)) : undefined);
    const head = side ? A.side : A.front, eyeCells = []; head.forEach((r, j) => [...r].forEach((ch, i) => { if ('eEw'.includes(ch) && j > 8) eyeCells.push([i, j]); }));
    put(x, head, pal, OX, hy, (ch, i, j) => { if (up && 'seEwbmSd'.includes(ch)) return j > 15 ? (girl ? 'h' : j > 16 ? 'S' : 'd') : j > 10 && !girl && (i < 2 || i > 19) ? 's' : j > 9 && i % 5 === 2 ? 'd' : 'h'; return eyes !== 'open' && 'eEw'.includes(ch) ? 's' : ch; });
    if (!up && eyes !== 'open') for (const half of side ? [[0, 22]] : [[0, 11], [11, 22]]) {
      const cs = eyeCells.filter(([i]) => i >= half[0] && i < half[1]), a = Math.min(...cs.map(q => q[0])) - (side ? 1 : 0), b = Math.max(...cs.map(q => q[0])) + (side ? 1 : 0), y = 12; x.fillStyle = pal.e;
      for (let i = a; i <= b; i++) { const end = i === a || i === b; x.fillRect(OX + i, hy + y + (eyes === 'happy' ? (end ? 0 : -1) : (end ? -1 : 0)), 1, 1); }
    }
    if (!up && !side && eyes === 'open') { x.fillStyle = pal.w; for (const i of [6, 13]) { x.fillRect(OX + i, hy + 10, 1, 2); x.fillRect(OX + i + 2, hy + 12, 1, 1); } }
    if (girl) hat(x, this.hat, pal, OX, hy, side, up);
    else { x.fillStyle = pal.o; x.fillRect(OX + 10, hy - 1, 3, 1); x.fillStyle = pal.h; x.fillRect(OX + 10, hy, 2, 1); x.fillRect(OX + 13, hy - 1, 1, 1); }
    if (side && pose && pose !== 'kneelrest') {                        // an arm held out in front
      const ay = by + 3; x.fillStyle = pal.o; x.fillRect(OX + 9, ay - 1, 11, 5); x.fillStyle = girl ? pal.s : pal.t; x.fillRect(OX + 10, ay, 7, 3); x.fillStyle = pal.s; x.fillRect(OX + 17, ay, 2, 3); if (girl) { x.fillStyle = pal.p; x.fillRect(OX + 9, ay - 1, 3, 5); } else { x.fillStyle = pal.T; x.fillRect(OX + 16, ay, 1, 3); }
    }
    return this.cache[key] = c;
  }
  face(eyes = 'open') { const [c, x] = mk(24, 22); x.drawImage(this.get('down', 0, eyes), 8, 8, 24, 22, 0, 0, 24, 22); return c; }
}

/* ---------- little things ---------- */
const art = (rows, pal) => { const [c, x] = mk(Math.max(...rows.map(r => r.length)), rows.length); put(x, rows, pal, 0, 0); return c; };
const HEART = art([".oo.oo.", "owrorro", "orrrrro", "orrrrro", ".orrro.", "..oro..", "...o..."], { o: '#8c1f4b', r: '#ff4f86', w: '#ffd3e0' });
const HEART0 = art([".oo.oo.", "oaaoaao", "oaaaaao", "oaaaaao", ".oaaao.", "..oao..", "...o..."], { o: '#8c1f4b', a: '#f6cbd8' });
const KISS = art(["...oo.oo...", ".oorrorroo.", "orrwrrrrrro", "oRRRRRRRRRo", ".orrrrrrro.", "..oorrroo..", "....ooo...."], { o: '#8c1f4b', r: '#ff3f75', R: '#b81d52', w: '#ffd3e0' });
const SPARK = art(["..w..", "..w..", "wwwww", "..w..", "..w.."], { w: '#fff8c9' });
const LILY = art(["w...w...w", "wp.wpw.pw", ".wpwpwpw.", "..wpypw..", "wwwyoywww", ".wpwpwpw.", "wp..p..pw", "...wgw...", "....g....", "..G.g.G..", "...Ggg...", "....g...."], { w: '#fffafc', p: '#ffb3cf', y: '#ffd25e', o: '#d8733c', g: '#3f8f57', G: '#63b36a' });
const BUNCH = (() => { const [c, x] = mk(25, 27); x.fillStyle = '#8c1f4b'; for (let i = 0; i < 12; i++) x.fillRect(5 + Math.floor(i * 0.6), 13 + i, 15 - Math.floor(i * 0.6) * 2, 1); x.fillStyle = '#fff0e0'; for (let i = 0; i < 11; i++) x.fillRect(6 + Math.floor(i * 0.6), 13 + i, 13 - Math.floor(i * 0.6) * 2, 1); x.fillStyle = '#f7cfd0'; for (let i = 0; i < 11; i++) x.fillRect(12 + Math.floor((10 - i) * 0.3), 13 + i, 1, 1);
  x.fillStyle = '#3f8f57'; x.fillRect(3, 9, 19, 5); x.fillRect(1, 8, 3, 2); x.fillRect(21, 8, 3, 2); for (const [a, b] of [[2, 4], [14, 4], [8, 0], [8, 7]]) { x.fillStyle = '#b85a83'; x.drawImage(LILY, 0, 0, 9, 7, a, b, 9, 7); } x.fillStyle = '#ff5f95'; for (const [a, b] of [[1, 2], [18, 1], [5, 11], [18, 11]]) { x.fillRect(a, b, 4, 4); } x.fillStyle = '#ff9dbf'; for (const [a, b] of [[1, 2], [18, 1], [5, 11], [18, 11]]) x.fillRect(a + 1, b + 1, 2, 1);
  x.fillStyle = '#ff5f95'; x.fillRect(8, 20, 9, 2); x.fillRect(7, 19, 3, 4); x.fillRect(15, 19, 3, 4); return c; })();
const CAKE = (() => { const [c, x] = mk(27, 27), R = (f, a, b, w, h) => { x.fillStyle = f; x.fillRect(a, b, w, h); }, O = '#5a2340';
  R(O, 1, 21, 25, 3); R('#fff6ee', 2, 22, 23, 1); R(O, 9, 24, 9, 2); R('#f3d3c0', 10, 24, 7, 1);
  R(O, 2, 12, 23, 10); R('#ffb3cf', 3, 13, 21, 8); R('#fff6ee', 3, 13, 21, 3); for (let i = 0; i < 7; i++) R('#fff6ee', 3 + i * 3, 16, 2, 1 + i % 2); R('#f58fb4', 3, 20, 21, 1); for (let i = 0; i < 5; i++) R(['#ff4f86', '#ffd25e', '#8fd3ea'][i % 3], 5 + i * 4, 18, 1, 1);
  R(O, 5, 6, 17, 7); R('#ff9dbf', 6, 7, 15, 6); R('#fff6ee', 6, 7, 15, 2); for (let i = 0; i < 5; i++) R('#fff6ee', 6 + i * 3, 9, 2, 1 + i % 2); R('#ff4f86', 3, 12, 3, 2); R('#ff4f86', 21, 12, 3, 2); R('#ff4f86', 12, 11, 3, 2);
  for (const [a, k] of [[6, '#8fd3ea'], [13, '#ffd25e'], [20, '#c9a3ff']]) { R(O, a - 1, 1, 3, 6); R(k, a, 1, 1, 6); R('#fff', a, 3, 1, 1); } return c; })();

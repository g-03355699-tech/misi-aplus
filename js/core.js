'use strict';
/* =====================================================================
   Misi A+ Matematik Tambahan
   core.js : konfigurasi, senarai topik, pembantu penulisan soalan
   ===================================================================== */

const CONFIG = {
  VERSION: '1.5',
  CREDIT_NAME: 'Cikgu Haslinda',
  CREDIT_TITLE: L('Ketua Panitia Matematik Tambahan', 'Head of the Additional Mathematics Panel'),
  CREDIT_SCHOOL: 'SM Sains Kuala Selangor',
  COPYRIGHT_YEAR: 2026,
  EXAM_DATE: '2026-12-17',  // tarikh kertas Matematik Tambahan (TTTT-BB-HH) untuk kiraan hari
  // URL aplikasi web Apps Script (berakhir dengan /exec); kosong = tiada penghantaran
  SHEET_URL: 'https://script.google.com/macros/s/AKfycby-SfaIICczCeo9CT7WA1mFWNjbYwRpF0i3xPy6sWxib3TlGRqCHDvUnbokXQlB9RsSWQ/exec',
  // Senarai kelas pada borang log masuk (murid kelas lain boleh pilih "Lain-lain")
  CLASSES: ['5 BERLIAN', '5 DELIMA', '5 INTAN', '5 MUTIARA', '5 NILAM'],
  SPLASH_SECONDS: 10,       // tempoh paparan pembuka (saat); murid boleh ketik untuk terus mula
  ROUND: 6,                 // bilangan soalan setiap misi
  LIVES: 3,                 // nyawa setiap misi
  TIME: [120, 240, 420]     // had masa (saat) setiap soalan: Asas, Sederhana, KBAT
};

/* Teks dwibahasa: L('BM', 'EN'). Jika EN tiada, teks yang sama digunakan. */
function L(bm, en) {
  return { bm: bm, en: en === undefined ? bm : en };
}

const TOPICS = [
  { id: 'T4B1', form: 4, ch: 1, icon: '🔁', name: L('Fungsi', 'Functions') },
  { id: 'T4B2', form: 4, ch: 2, icon: '📈', name: L('Fungsi Kuadratik', 'Quadratic Functions') },
  { id: 'T4B3', form: 4, ch: 3, icon: '🧩', name: L('Sistem Persamaan', 'Systems of Equations') },
  { id: 'T4B4', form: 4, ch: 4, icon: '🔢', name: L('Indeks, Surd dan Logaritma', 'Indices, Surds and Logarithms') },
  { id: 'T4B5', form: 4, ch: 5, icon: '🪜', name: L('Janjang', 'Progressions') },
  { id: 'T4B6', form: 4, ch: 6, icon: '📏', name: L('Hukum Linear', 'Linear Law') },
  { id: 'T4B7', form: 4, ch: 7, icon: '🗺️', name: L('Geometri Koordinat', 'Coordinate Geometry') },
  { id: 'T4B8', form: 4, ch: 8, icon: '🏹', name: L('Vektor', 'Vectors') },
  { id: 'T4B9', form: 4, ch: 9, icon: '📐', name: L('Penyelesaian Segi Tiga', 'Solution of Triangles') },
  { id: 'T4B10', form: 4, ch: 10, icon: '💹', name: L('Nombor Indeks', 'Index Numbers') },
  { id: 'T5B1', form: 5, ch: 1, icon: '⭕', name: L('Sukatan Membulat', 'Circular Measure') },
  { id: 'T5B2', form: 5, ch: 2, icon: '⚡', name: L('Pembezaan', 'Differentiation') },
  { id: 'T5B3', form: 5, ch: 3, icon: '🌊', name: L('Pengamiran', 'Integration') },
  { id: 'T5B4', form: 5, ch: 4, icon: '🎲', name: L('Pilih Atur dan Gabungan', 'Permutation and Combination') },
  { id: 'T5B5', form: 5, ch: 5, icon: '🔔', name: L('Taburan Kebarangkalian', 'Probability Distribution') },
  { id: 'T5B6', form: 5, ch: 6, icon: '🎢', name: L('Fungsi Trigonometri', 'Trigonometric Functions') },
  { id: 'T5B7', form: 5, ch: 7, icon: '🎯', name: L('Pengaturcaraan Linear', 'Linear Programming') },
  { id: 'T5B8', form: 5, ch: 8, icon: '🚗', name: L('Kinematik Gerakan Linear', 'Kinematics of Linear Motion') }
];

/* Bank soalan: BANK[idTopik] = { subs, levels: [[penjana...], [..], [..]] } */
const BANK = {};

/* Jenis kesilapan (digunakan untuk diagnosis). Setiap bank menambah yang tersendiri. */
const ERR = {
  masa: L('Kehabisan masa', 'Ran out of time'),
  salah: L('Jawapan akhir salah', 'Wrong final answer'),
  urutan: L('Urutan langkah penyelesaian salah', 'Solution steps in the wrong order'),
  padanan: L('Padanan rumus atau konsep salah', 'Formula or concept matched wrongly')
};

function registerTopic(id, def) {
  BANK[id] = def;
  Object.assign(ERR, def.errs || {});
}

/* ---------- Rawak ---------- */
function ri(a, b) {
  return a + Math.floor(Math.random() * (b - a + 1));
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function nz(a, b) {
  let n = 0;
  while (n === 0) {
    n = ri(a, b);
  }
  return n;
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a || 1;
}

/* ---------- Tatatanda matematik (HTML) ---------- */
/* Nombor dengan tanda tolak sebenar, dibundarkan kepada 4 tempat perpuluhan. */
function nf(n) {
  const r = Math.round(n * 10000) / 10000;
  return (r < 0 ? '−' : '') + Math.abs(r);
}
/* Nombor negatif dalam kurungan: (−3) */
function pn(n) {
  return n < 0 ? '(' + nf(n) + ')' : nf(n);
}
/* Tanda dan nilai: " + 5" atau " − 5" */
function sg(n) {
  return (n < 0 ? ' − ' : ' + ') + nf(Math.abs(n));
}
function fr(top, bottom) {
  return '<span class="fr"><span class="fn">' + top + '</span><span class="fd">' + bottom + '</span></span>';
}
/* Pecahan berangka dalam bentuk termudah. */
function fracH(n, d) {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  n /= g;
  d /= g;
  if (d === 1) {
    return nf(n);
  }
  return (n < 0 ? '−' : '') + fr(Math.abs(n), d);
}
function sqrtH(inner) {
  return '<span class="sq">√<span>' + inner + '</span></span>';
}
/* x berkuasa e: x, x², x⁻¹ ... */
function xp(e, v) {
  v = v || 'x';
  return '<i>' + v + '</i>' + (e === 1 ? '' : '<sup>' + nf(e) + '</sup>');
}
/* Ungkapan polinomial daripada senarai [pekali, kuasa]. */
function pterms(list, v) {
  let out = '';
  list
    .filter(function (t) { return t[0] !== 0; })
    .sort(function (a, b) { return b[1] - a[1]; })
    .forEach(function (t) {
      const c = t[0];
      const p = t[1];
      const a = Math.abs(c);
      const body = p === 0 ? nf(a) : (a === 1 ? '' : nf(a)) + xp(p, v);
      if (out) {
        out += (c < 0 ? ' − ' : ' + ') + body;
      } else {
        out = (c < 0 ? '−' : '') + body;
      }
    });
  return out || '0';
}
/* Polinomial daripada pekali, kuasa tertinggi dahulu: poly([2,-3,1]) = 2x² − 3x + 1 */
function poly(coefs, v) {
  const deg = coefs.length - 1;
  return pterms(coefs.map(function (c, i) { return [c, deg - i]; }), v);
}
function lin(a, b, v) {
  return poly([a, b], v);
}
/* Faktor (x − m); menjadi x apabila m = 0. */
function xm(m) {
  if (m === 0) {
    return '<i>x</i>';
  }
  return '(<i>x</i>' + sg(-m) + ')';
}
function seq() {
  const terms = Array.prototype.slice.call(arguments);
  return terms.map(nf).join(', ') + ', …';
}
/* Gabung baris penyelesaian; baris boleh berupa teks biasa atau teks dwibahasa L(). */
function lines() {
  const parts = Array.prototype.slice.call(arguments);
  const join = function (lang) {
    return parts.map(function (p) { return typeof p === 'string' ? p : p[lang]; }).join('<br>');
  };
  if (parts.every(function (p) { return typeof p === 'string'; })) {
    return join('bm');
  }
  return L(join('bm'), join('en'));
}
function ordEn(n) {
  const v = n % 100;
  if (v >= 11 && v <= 13) {
    return n + 'th';
  }
  return n + (['th', 'st', 'nd', 'rd'][n % 10] || 'th');
}
/* Tanda kamiran; dengan had bawah dan atas jika diberi. */
function intH(lo, hi) {
  if (lo === undefined) {
    return '<span class="intg">∫</span>';
  }
  return '<span class="int"><span>' + hi + '</span><span class="intg">∫</span><span>' + lo + '</span></span>';
}
/* [ungkapan] dengan had atas dan bawah di sebelah kanan. */
function evalBr(inner, lo, hi) {
  return '[' + inner + ']<span class="ev"><span>' + hi + '</span><span>' + lo + '</span></span>';
}
/* log asas a bagi x */
function lg(base, arg) {
  return 'log<sub>' + base + '</sub> ' + arg;
}
/* ---------- vektor ---------- */
/* Vektor lajur (a di atas b). */
function colv(a, b) {
  return '<span class="cv"><span>' + a + '</span><span>' + b + '</span></span>';
}
/* Nama vektor berarah dengan anak panah di atas, contoh AB. */
function vecName(name) {
  return '<span class="vec">' + name + '</span>';
}
/* Huruf vektor (condong, bergaris ombak di bawah seperti tulisan tangan). */
function bv(name) {
  return '<b class="bv">' + name + '</b>';
}
/* Gabungan vektor berpekali integer: vcomb([[3,'i'],[-4,'j']]) = 3i − 4j */
function vcomb(terms) {
  let out = '';
  terms.forEach(function (t) {
    const c = t[0];
    if (!c) {
      return;
    }
    const a = Math.abs(c);
    const body = (a === 1 ? '' : nf(a)) + bv(t[1]);
    out += out ? (c < 0 ? ' − ' : ' + ') + body : (c < 0 ? '−' : '') + body;
  });
  return out || '0';
}
function ij(x, y) {
  return vcomb([[x, 'i'], [y, 'j']]);
}
/* Gabungan vektor berpekali pecahan: fcomb([[2,3,'a'],[1,3,'b']]) = (2/3)a + (1/3)b */
function fcomb(terms) {
  let out = '';
  terms.forEach(function (t) {
    if (!t[0]) {
      return;
    }
    const neg = t[0] * t[1] < 0;
    const mag = fracH(Math.abs(t[0]), Math.abs(t[1]));
    const body = (mag === '1' ? '' : mag) + bv(t[2]);
    out += out ? (neg ? ' − ' : ' + ') + body : (neg ? '−' : '') + body;
  });
  return out || '0';
}

/* ---------- kebarangkalian ---------- */
function ncr(n, r) {
  let v = 1;
  for (let i = 1; i <= r; i++) {
    v = v * (n - r + i) / i;
  }
  return Math.round(v);
}
function ncrH(n, r) {
  return '<sup>' + n + '</sup><i>C</i><sub>' + r + '</sub>';
}
/* P(Z > z) bagi taburan normal piawai (ralat kurang daripada 1e-7). */
function normQ(z) {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp(-z * z / 2);
  const p = d * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? p : 1 - p;
}
function r4(x) {
  return Math.round(x * 10000) / 10000;
}
/* Pecahan π dalam bentuk termudah: piFrac(5, 6) = 5π/6 */
function piFrac(n, d) {
  const g = gcd(n, d);
  n /= g;
  d /= g;
  const top = (n === 1 ? '' : n) + 'π';
  return d === 1 ? top : fr(top, d);
}
/* Jadual dua baris (contoh: taburan kebarangkalian). */
function tableH(head1, row1, head2, row2) {
  const cells = function (row) { return row.map(function (v) { return '<td>' + v + '</td>'; }).join(''); };
  return '<table class="tbl"><tr><th>' + head1 + '</th>' + cells(row1) + '</tr><tr><th>' + head2 + '</th>' + cells(row2) + '</tr></table>';
}

const DYDX = fr('d<i>y</i>', 'd<i>x</i>');
const D2YDX2 = fr('d<sup>2</sup><i>y</i>', 'd<i>x</i><sup>2</sup>');

/* Pilihan aneka pilihan: jawapan betul + pengacau yang ditag dengan jenis kesilapan. */
function mcq(correct, distractors) {
  const opts = [{ h: correct, ok: true }];
  distractors.forEach(function (d) {
    opts.push({ h: d[0], err: d[1] });
  });
  return opts;
}

/* Semakan kesahan satu soalan; pulangkan '' jika sah. */
function validateQuestion(q, subs) {
  const flat = JSON.stringify(q);
  if (/undefined|NaN|Infinity|\[object|§/.test(flat)) {
    return 'teks rosak';
  }
  if (!q.id || !q.q || !subs[q.sub]) {
    return 'id/soalan/subtopik tiada';
  }
  const both = function (v) {
    return typeof v === 'string' ? v : v.bm + '¦' + v.en;
  };
  if (q.type === 'mcq') {
    const seen = q.opts.map(function (o) { return both(o.h); });
    if (new Set(seen).size !== seen.length) {
      return 'pilihan berulang';
    }
    if (q.opts.filter(function (o) { return o.ok; }).length !== 1) {
      return 'bilangan jawapan betul bukan 1';
    }
    if (q.opts.some(function (o) { return !o.ok && !ERR[o.err]; })) {
      return 'tag kesilapan tidak dikenali';
    }
  } else if (q.type === 'num') {
    if (typeof q.ans !== 'number' || !isFinite(q.ans)) {
      return 'jawapan bukan nombor';
    }
  } else if (q.type === 'order') {
    const steps = q.steps.map(both);
    if (steps.length < 3 || new Set(steps).size !== steps.length) {
      return 'langkah berulang atau terlalu sedikit';
    }
  } else if (q.type === 'match') {
    const lefts = q.pairs.map(function (p) { return both(p[0]); });
    const rights = q.pairs.map(function (p) { return both(p[1]); });
    if (new Set(lefts).size !== lefts.length || new Set(rights).size !== rights.length) {
      return 'padanan berulang';
    }
  } else {
    return 'jenis soalan tidak dikenali';
  }
  return '';
}

/* Jana soalan yang sah daripada satu penjana (cuba semula jika perlu). */
function makeQuestion(gen, subs) {
  let q = null;
  for (let i = 0; i < 40; i++) {
    q = gen();
    if (!validateQuestion(q, subs)) {
      return q;
    }
  }
  return q;
}

if (typeof module !== 'undefined') {
  module.exports = {
    CONFIG: CONFIG, L: L, TOPICS: TOPICS, BANK: BANK, ERR: ERR, registerTopic: registerTopic,
    ri: ri, pick: pick, nz: nz, shuffle: shuffle, gcd: gcd, nf: nf, pn: pn, sg: sg, fr: fr,
    fracH: fracH, sqrtH: sqrtH, xp: xp, pterms: pterms, poly: poly, lin: lin, xm: xm, seq: seq,
    lines: lines, ordEn: ordEn, intH: intH, evalBr: evalBr, lg: lg,
    colv: colv, vecName: vecName, bv: bv, vcomb: vcomb, ij: ij, fcomb: fcomb, ncr: ncr, ncrH: ncrH,
    normQ: normQ, r4: r4, piFrac: piFrac, tableH: tableH, DYDX: DYDX, D2YDX2: D2YDX2, mcq: mcq,
    validateQuestion: validateQuestion, makeQuestion: makeQuestion
  };
}

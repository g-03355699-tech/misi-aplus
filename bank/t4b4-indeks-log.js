'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 4 Bab 4 - Indeks, Surd dan Logaritma
   ===================================================================== */
(function () {
  const X = '<i>x</i>';
  const pw = function (base, e) { return base + '<sup>' + e + '</sup>'; };
  /* Bentuk R + T√c dengan R, T positif. */
  const surdForm = function (R, T, c) { return R + ' + ' + (T === 1 ? '' : T) + sqrtH(c); };

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    const base = pick([2, 3, 5, 7]);
    const m = ri(2, 7);
    const n = ri(2, 7);
    const p = ri(1, 5);
    const ans = m + n - p;
    return {
      id: 'I-A1', sub: 'i-indeks', type: 'num', ans: ans,
      q: L(`Diberi ${pw(base, m)} × ${pw(base, n)} ÷ ${pw(base, p)} = ${pw(base, '<i>k</i>')}. Cari nilai <i>k</i>.`,
        `Given ${pw(base, m)} × ${pw(base, n)} ÷ ${pw(base, p)} = ${pw(base, '<i>k</i>')}. Find the value of <i>k</i>.`),
      sol: lines(`${pw(base, m)} × ${pw(base, n)} ÷ ${pw(base, p)} = ${pw(base, m + ' + ' + n + ' − ' + p)}`,
        `= ${pw(base, ans)}`, `<i>k</i> = <b>${ans}</b>`)
    };
  }

  function A2() {
    const v = pick([[2, 3], [2, 4], [2, 5], [2, 6], [3, 2], [3, 3], [3, 4], [5, 2], [5, 3], [10, 2], [10, 3], [10, 4]]);
    const base = v[0];
    const e = v[1];
    const N = Math.pow(base, e);
    return {
      id: 'I-A2', sub: 'i-log', type: 'num', ans: e,
      q: L(`Cari nilai ${lg(base, N)}.`, `Find the value of ${lg(base, N)}.`),
      sol: lines(`${N} = ${pw(base, e)}`, `${lg(base, N)} = ${lg(base, pw(base, e))} = ${e} ${lg(base, base)}`, `= <b>${e}</b>`)
    };
  }

  function A3() {
    let k;
    let m;
    do {
      k = pick([2, 3, 4, 5, 6]);
      m = pick([2, 3, 5, 7]);
    } while (k === m);
    const N = k * k * m;
    return {
      id: 'I-A3', sub: 'i-surd', type: 'mcq',
      q: L(`Permudahkan ${sqrtH(N)}.`, `Simplify ${sqrtH(N)}.`),
      opts: mcq(k + sqrtH(m), [
        [m + sqrtH(k), 'i-surd-tukar'],
        [k * k + sqrtH(m), 'i-surd-kuasa'],
        [String(k * m), 'i-surd-darab']
      ]),
      sol: lines(`${sqrtH(N)} = ${sqrtH(k * k + ' × ' + m)}`, `= ${sqrtH(k * k)} × ${sqrtH(m)}`, `= <b>${k}${sqrtH(m)}</b>`)
    };
  }

  function A4() {
    const base = pick([2, 3, 5]);
    const pair = pick([[3, 2], [5, 2], [7, 2], [5, 3], [7, 3], [4, 3], [7, 4], [9, 2], [8, 3], [7, 5]]);
    const p = pair[0];
    const q = pair[1];
    const plus = Math.random() < 0.5;
    const expr = lg(base, p) + (plus ? ' + ' : ' − ') + lg(base, q);
    const opts = plus
      ? mcq(lg(base, p * q), [
        [lg(base, p + q), 'i-log-tambah'],
        [lg(base, fr(p, q)), 'i-log-hukum'],
        ['(' + lg(base, p) + ')(' + lg(base, q) + ')', 'i-log-darab']
      ])
      : mcq(lg(base, fr(p, q)), [
        [lg(base, p - q), 'i-log-tambah'],
        [lg(base, p * q), 'i-log-hukum'],
        [fr(lg(base, p), lg(base, q)), 'i-log-darab']
      ]);
    return {
      id: 'I-A4', sub: 'i-log', type: 'mcq',
      q: L(`Ungkapkan ${expr} sebagai logaritma tunggal.`, `Express ${expr} as a single logarithm.`),
      opts: opts,
      sol: plus
        ? lines(`${lg('<i>a</i>', '<i>x</i>')} + ${lg('<i>a</i>', '<i>y</i>')} = ${lg('<i>a</i>', '<i>xy</i>')}`,
          `${expr} = ${lg(base, '(' + p + ' × ' + q + ')')} = <b>${lg(base, p * q)}</b>`)
        : lines(`${lg('<i>a</i>', '<i>x</i>')} − ${lg('<i>a</i>', '<i>y</i>')} = ${lg('<i>a</i>', fr('<i>x</i>', '<i>y</i>'))}`,
          `${expr} = <b>${lg(base, fr(p, q))}</b>`)
    };
  }

  function A5() {
    const a = '<i>a</i>';
    const pool = [
      [pw(a, 0), '1'],
      [pw(a, '−<i>n</i>'), fr(1, pw(a, '<i>n</i>'))],
      [pw(a, fr(1, '<i>n</i>')), '<sup><i>n</i></sup>' + sqrtH(a)],
      ['(' + pw(a, '<i>m</i>') + ')<sup><i>n</i></sup>', pw(a, '<i>mn</i>')],
      [pw(a, '<i>m</i>') + ' × ' + pw(a, '<i>n</i>'), pw(a, '<i>m</i> + <i>n</i>')],
      [pw(a, '<i>m</i>') + ' ÷ ' + pw(a, '<i>n</i>'), pw(a, '<i>m</i> − <i>n</i>')]
    ];
    return {
      id: 'I-A5', sub: 'i-indeks', type: 'match',
      q: L('Padankan setiap ungkapan dengan bentuk setaranya.', 'Match each expression with its equivalent form.'),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    const v = pick([[2, 3], [2, 4], [2, 5], [2, 6], [3, 2], [3, 3], [3, 4], [5, 2], [5, 3]]);
    const base = v[0];
    const n = v[1];
    const c = nz(-3, 3);
    const N = Math.pow(base, n);
    const ans = n - c;
    const expo = lin(1, c);
    return {
      id: 'I-A6', sub: 'i-pers', type: 'num', ans: ans,
      q: L(`Selesaikan ${pw(base, expo)} = ${N}.`, `Solve ${pw(base, expo)} = ${N}.`),
      sol: lines(`${pw(base, expo)} = ${pw(base, n)}`, `${expo} = ${n}`, `${X} = <b>${nf(ans)}</b>`)
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    const p = pick([2, 3]);
    const v = pick([[1, 2, [1, 2, 3, 4]], [2, 3, [1, 2, 3]], [1, 3, [2, 4]]]);
    const a = v[0];
    const b = v[1];
    const c = pick(v[2]);
    const ans = b * c / (b - a);
    const A = Math.pow(p, a);
    const B = Math.pow(p, b);
    return {
      id: 'I-S1', sub: 'i-pers', type: 'num', ans: ans,
      q: L(`Selesaikan ${pw(A, X)} = ${pw(B, lin(1, -c))}.`, `Solve ${pw(A, X)} = ${pw(B, lin(1, -c))}.`),
      sol: lines(`${pw(p, (a === 1 ? '' : a) + X)} = ${pw(p, b + '(' + lin(1, -c) + ')')}`,
        `${(a === 1 ? '' : a) + X} = ${lin(b, -b * c)}`, `${nf(b * c)} = ${lin(b - a, 0)}`, `${X} = <b>${nf(ans)}</b>`)
    };
  }

  function S2() {
    let b;
    let m;
    do {
      b = pick([2, 3, 5, 7]);
      m = ri(2, 5);
    } while (m === b);
    const a = b * m;
    return {
      id: 'I-S2', sub: 'i-surd', type: 'mcq',
      q: L(`Nisbahkan penyebut bagi ${fr(a, sqrtH(b))}.`, `Rationalise the denominator of ${fr(a, sqrtH(b))}.`),
      opts: mcq(m + sqrtH(b), [
        [a + sqrtH(b), 'i-surd-nisbah'],
        [sqrtH(m), 'i-surd-kuasa'],
        [String(m), 'i-surd-nisbah']
      ]),
      sol: lines(`${fr(a, sqrtH(b))} × ${fr(sqrtH(b), sqrtH(b))} = ${fr(a + sqrtH(b), b)}`, `= <b>${m}${sqrtH(b)}</b>`)
    };
  }

  function S3() {
    let base;
    let n;
    let p;
    let x0;
    let q;
    do {
      const v = pick([[2, 2], [2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [5, 2]]);
      base = v[0];
      n = v[1];
      p = ri(1, 4);
      x0 = ri(1, 9);
      q = Math.pow(base, n) - p * x0;
    } while (q === 0 || Math.abs(q) > 30);
    const N = Math.pow(base, n);
    return {
      id: 'I-S3', sub: 'i-pers', type: 'num', ans: x0,
      q: L(`Selesaikan ${lg(base, '(' + lin(p, q) + ')')} = ${n}.`, `Solve ${lg(base, '(' + lin(p, q) + ')')} = ${n}.`),
      sol: lines(`${lin(p, q)} = ${pw(base, n)} = ${N}`, `${lin(p, 0)} = ${nf(N - q)}`, `${X} = <b>${x0}</b>`)
    };
  }

  function S4() {
    const v = pick([[2, 1], [1, 2], [3, 1], [1, 3], [3, 2], [2, 3]]);
    const i = v[0];
    const j = v[1];
    const N = Math.pow(2, i) * Math.pow(3, j);
    const a = '<i>a</i>';
    const term = function (c, s) { return (c === 1 ? '' : c) + '<i>' + s + '</i>'; };
    const power = function (s, c) { return '<i>' + s + '</i>' + (c === 1 ? '' : '<sup>' + c + '</sup>'); };
    return {
      id: 'I-S4', sub: 'i-log', type: 'mcq',
      q: L(`Diberi ${lg(a, 2)} = <i>m</i> dan ${lg(a, 3)} = <i>n</i>. Ungkapkan ${lg(a, N)} dalam sebutan <i>m</i> dan <i>n</i>.`,
        `Given ${lg(a, 2)} = <i>m</i> and ${lg(a, 3)} = <i>n</i>. Express ${lg(a, N)} in terms of <i>m</i> and <i>n</i>.`),
      opts: mcq(term(i, 'm') + ' + ' + term(j, 'n'), [
        [power('m', i) + ' + ' + power('n', j), 'i-log-kuasa'],
        [term(i * j, 'mn'), 'i-log-darab'],
        [term(j, 'm') + ' + ' + term(i, 'n'), 'i-log-tukar']
      ]),
      sol: lines(`${N} = ${i === 1 ? 2 : pw(2, i)} × ${j === 1 ? 3 : pw(3, j)}`,
        `${lg(a, N)} = ${lg(a, i === 1 ? 2 : pw(2, i))} + ${lg(a, j === 1 ? 3 : pw(3, j))}`,
        `= ${i === 1 ? '' : i + ' '}${lg(a, 2)} + ${j === 1 ? '' : j + ' '}${lg(a, 3)}`,
        `= <b>${term(i, 'm')} + ${term(j, 'n')}</b>`)
    };
  }

  function S5() {
    const v = pick([[3, 1, 2], [5, 1, 4], [7, 1, 6], [7, 2, 3]]);
    const b = v[0];
    const c = v[1];
    const d = v[2];
    const m = ri(2, 4);
    const k = d * m;
    const conj = '(' + sqrtH(b) + ' + ' + c + ')';
    return {
      id: 'I-S5', sub: 'i-surd', type: 'order',
      q: L(`Susun langkah untuk menisbahkan penyebut bagi ${fr(k, sqrtH(b) + ' − ' + c)}.`,
        `Arrange the steps to rationalise the denominator of ${fr(k, sqrtH(b) + ' − ' + c)}.`),
      steps: [
        `${fr(k, sqrtH(b) + ' − ' + c)} × ${fr(sqrtH(b) + ' + ' + c, sqrtH(b) + ' + ' + c)}`,
        `= ${fr(k + conj, '(' + sqrtH(b) + ')<sup>2</sup> − ' + pw(c, 2))}`,
        `= ${fr(k + conj, d)}`,
        `= ${m}${conj}`,
        `= ${m}${sqrtH(b)} + ${m * c}`
      ]
    };
  }

  function S6() {
    const v = pick([[2, 2, 3], [2, 3, 2], [2, 2, 5], [2, 3, 4], [2, 3, 1], [2, 2, 1], [2, 4, 3], [3, 2, 3], [3, 3, 2], [3, 2, 1], [3, 3, 4], [3, 2, 5]]);
    const p = v[0];
    const a = v[1];
    const b = v[2];
    const B = Math.pow(p, a);
    const A = Math.pow(p, b);
    return {
      id: 'I-S6', sub: 'i-log', type: 'num', ans: b / a, ansH: fracH(b, a),
      q: L(`Cari nilai ${lg(B, A)}. (Jawapan boleh ditaip sebagai pecahan, contohnya 3/2.)`,
        `Find the value of ${lg(B, A)}. (You may type the answer as a fraction, for example 3/2.)`),
      sol: lines(`${lg(B, A)} = ${fr(lg(p, A), lg(p, B))}`, `= ${fr(lg(p, pw(p, b)), lg(p, pw(p, a)))}`, `= <b>${fracH(b, a)}</b>`)
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function K1() {
    const a = ri(0, 2);
    const b = ri(a + 1, 4);
    const S = Math.pow(2, a) + Math.pow(2, b);
    const P = Math.pow(2, a + b);
    const eq = `${pw(2, '2' + X)} − ${S}(${pw(2, X)}) + ${P}`;
    return {
      id: 'I-K1', sub: 'i-pers', type: 'num', ans: b,
      q: L(`Selesaikan ${eq} = 0.<br>Nyatakan nilai ${X} yang <b>lebih besar</b>.`,
        `Solve ${eq} = 0.<br>State the <b>larger</b> value of ${X}.`),
      sol: lines(L(`Katakan <i>u</i> = ${pw(2, X)}:`, `Let <i>u</i> = ${pw(2, X)}:`),
        `${poly([1, -S, P], 'u')} = 0`,
        `(<i>u</i> − ${Math.pow(2, a)})(<i>u</i> − ${Math.pow(2, b)}) = 0`,
        L(`${pw(2, X)} = ${Math.pow(2, a)} atau ${pw(2, X)} = ${Math.pow(2, b)}`, `${pw(2, X)} = ${Math.pow(2, a)} or ${pw(2, X)} = ${Math.pow(2, b)}`),
        L(`${X} = ${a} atau ${X} = <b>${b}</b>`, `${X} = ${a} or ${X} = <b>${b}</b>`))
    };
  }

  function K2() {
    const v = pick([[4, 2, 3], [8, 4, 5], [8, 6, 4], [4, 3, 2], [8, 7, 3], [16, 8, 7], [16, 12, 6], [16, 14, 5]]);
    const x0 = v[0];
    const c = v[1];
    const n = v[2];
    const N = Math.pow(2, n);
    return {
      id: 'I-K2', sub: 'i-pers', type: 'num', ans: x0,
      q: L(`Selesaikan ${lg(2, X)} + ${lg(2, '(' + lin(1, -c) + ')')} = ${n}.`,
        `Solve ${lg(2, X)} + ${lg(2, '(' + lin(1, -c) + ')')} = ${n}.`),
      sol: lines(`${lg(2, X + '(' + lin(1, -c) + ')')} = ${n}`,
        `${X}(${lin(1, -c)}) = ${pw(2, n)} = ${N}`,
        `${poly([1, -c, -N])} = 0`,
        `${xm(x0)}${xm(-(x0 - c))} = 0`,
        L(`${X} mesti lebih besar daripada ${c}, maka ${X} = <b>${x0}</b>`, `${X} must be greater than ${c}, so ${X} = <b>${x0}</b>`))
    };
  }

  function K3() {
    const r = pick([5, 8, 10, 12, 15, 20]);
    const price = pick([60000, 80000, 100000]);
    const factor = (100 - r) / 100;
    const exact = Math.log(0.5) / Math.log(factor);
    const ans = Math.ceil(exact);
    return {
      id: 'I-K3', sub: 'i-app', type: 'num', ans: ans,
      q: L(`Sebuah kereta berharga RM${price} susut nilai sebanyak ${r}% setiap tahun.<br>Selepas berapa tahun genap nilainya mula menjadi kurang daripada separuh harga asal?`,
        `A car priced at RM${price} depreciates by ${r}% every year.<br>After how many complete years does its value first fall below half of its original price?`),
      sol: lines(`${price}(${factor})<sup><i>n</i></sup> &lt; ${price / 2}`,
        `${factor}<sup><i>n</i></sup> &lt; 0.5`,
        `<i>n</i> ${lg(10, factor)} &lt; ${lg(10, 0.5)}`,
        L(`<i>n</i> > ${fr(lg(10, 0.5), lg(10, factor))} = ${exact.toFixed(2)} &nbsp;(tanda terbalik kerana ${lg(10, factor)} negatif)`,
          `<i>n</i> > ${fr(lg(10, 0.5), lg(10, factor))} = ${exact.toFixed(2)} &nbsp;(sign reverses because ${lg(10, factor)} is negative)`),
        `<i>n</i> = <b>${ans}</b>`)
    };
  }

  function K4() {
    let a;
    let b;
    let d;
    let e;
    let c;
    let R;
    let T;
    do {
      a = ri(1, 4);
      b = ri(1, 3);
      d = ri(1, 4);
      e = ri(1, 3);
      c = pick([2, 3, 5]);
      R = a * d + b * e * c;
      T = a * e + b * d;
    } while (new Set([R + '|' + T, a * d + '|' + b * e, (a * d + b * e) + '|' + T, R + '|' + a * e]).size < 4);
    const one = '(' + surdForm(a, b, c) + ')';
    const two = '(' + surdForm(d, e, c) + ')';
    return {
      id: 'I-K4', sub: 'i-surd', type: 'mcq',
      q: L(`Kembangkan dan permudahkan ${one}${two}.`, `Expand and simplify ${one}${two}.`),
      opts: mcq(surdForm(R, T, c), [
        [surdForm(a * d, b * e, c), 'i-surd-kembang'],
        [surdForm(a * d + b * e, T, c), 'i-surd-kuasa'],
        [surdForm(R, a * e, c), 'i-surd-kembang']
      ]),
      sol: lines(`${one}${two} = ${a * d} + ${a * e === 1 ? '' : a * e}${sqrtH(c)} + ${b * d === 1 ? '' : b * d}${sqrtH(c)} + ${b * e}(${sqrtH(c)})<sup>2</sup>`,
        `= ${a * d} + ${T === 1 ? '' : T}${sqrtH(c)} + ${b * e}(${c})`,
        `= <b>${surdForm(R, T, c)}</b>`)
    };
  }

  function K5() {
    const v = pick([[2, 2, 3, 4], [2, 2, 6, 8], [3, 1, 2, 3], [3, 1, 4, 6], [3, 2, 8, 9], [2, 1, 1, 2], [2, 1, 3, 6], [2, 3, 7, 8]]);
    const base = v[0];
    const n = v[1];
    const a = v[2];
    const x0 = v[3];
    const B = Math.pow(base, n);
    return {
      id: 'I-K5', sub: 'i-pers', type: 'order',
      q: L(`Susun langkah untuk menyelesaikan ${lg(base, X)} − ${lg(base, '(' + lin(1, -a) + ')')} = ${n}.`,
        `Arrange the steps to solve ${lg(base, X)} − ${lg(base, '(' + lin(1, -a) + ')')} = ${n}.`),
      steps: [
        `${lg(base, fr(X, lin(1, -a)))} = ${n}`,
        `${fr(X, lin(1, -a))} = ${pw(base, n)}`,
        `${X} = ${B}(${lin(1, -a)})`,
        `${X} = ${lin(B, -B * a)}`,
        `${X} = ${x0}`
      ]
    };
  }

  function K6() {
    let x0;
    let y0;
    do {
      x0 = ri(2, 5);
      y0 = ri(1, 2);
    } while (x0 - 2 * y0 < 0 || x0 + 2 * y0 > 9);
    const p = x0 + 2 * y0;
    const q = x0 - 2 * y0;
    const Y = '<i>y</i>';
    return {
      id: 'I-K6', sub: 'i-indeks', type: 'num', ans: x0,
      q: L(`Diberi ${pw(2, X)} × ${pw(4, Y)} = ${Math.pow(2, p)} dan ${pw(3, X)} ÷ ${pw(9, Y)} = ${Math.pow(3, q)}.<br>Cari nilai ${X}.`,
        `Given ${pw(2, X)} × ${pw(4, Y)} = ${Math.pow(2, p)} and ${pw(3, X)} ÷ ${pw(9, Y)} = ${Math.pow(3, q)}.<br>Find the value of ${X}.`),
      sol: lines(`${pw(2, X + ' + 2' + Y)} = ${pw(2, p)} &nbsp;⟹&nbsp; ${X} + 2${Y} = ${p} &nbsp;…(1)`,
        `${pw(3, X + ' − 2' + Y)} = ${pw(3, q)} &nbsp;⟹&nbsp; ${X} − 2${Y} = ${q} &nbsp;…(2)`,
        `(1) + (2): &nbsp;2${X} = ${p + q}`, `${X} = <b>${x0}</b>`)
    };
  }

  registerTopic('T4B4', {
    subs: {
      'i-indeks': L('Hukum indeks', 'Laws of indices'),
      'i-surd': L('Surd', 'Surds'),
      'i-log': L('Hukum logaritma', 'Laws of logarithms'),
      'i-pers': L('Persamaan indeks dan logaritma', 'Index and logarithmic equations'),
      'i-app': L('Aplikasi indeks dan logaritma', 'Applications of indices and logarithms')
    },
    errs: {
      'i-surd-tukar': L('Nombor di luar dan di dalam punca kuasa dua tertukar', 'Swapped the numbers outside and inside the square root'),
      'i-surd-kuasa': L('Punca kuasa dua tidak diambil dengan betul', 'Square root not taken correctly'),
      'i-surd-darab': L('Tanda surd hilang selepas memudahkan', 'Surd sign dropped after simplifying'),
      'i-surd-nisbah': L('Penyebut tidak dinisbahkan dengan betul', 'Denominator not rationalised correctly'),
      'i-surd-kembang': L('Kembangan dua kurungan tidak lengkap', 'Incomplete expansion of the two brackets'),
      'i-log-tambah': L('log x ± log y disangka log (x ± y)', 'Treated log x ± log y as log (x ± y)'),
      'i-log-hukum': L('Hukum hasil darab dan hasil bahagi logaritma tertukar', 'Mixed up the product and quotient laws of logarithms'),
      'i-log-darab': L('Logaritma didarab atau dibahagi terus', 'Multiplied or divided the logarithms directly'),
      'i-log-kuasa': L('Kuasa tidak dibawa ke hadapan sebagai pekali', 'Power not brought to the front as a coefficient'),
      'i-log-tukar': L('Pekali m dan n tertukar', 'Coefficients of m and n swapped')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();

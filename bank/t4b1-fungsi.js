'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 4 Bab 1 - Fungsi (Functions)
   ===================================================================== */
(function () {
  const X = '<i>x</i>';
  const Y = '<i>y</i>';
  const f = function (arg) { return '<i>f</i>(' + arg + ')'; };
  const g = function (arg) { return '<i>g</i>(' + arg + ')'; };
  const FG = '<i>fg</i>';
  const GF = '<i>gf</i>';
  const finv = function (arg) { return '<i>f</i><sup>−1</sup>(' + arg + ')'; };
  const abs = function (inner) { return '|' + inner + '|'; };

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    const a = nz(-5, 6);
    const b = nz(-9, 9);
    const k = nz(-4, 6);
    const ans = a * k + b;
    return {
      id: 'F-A1', sub: 'f-tatatanda', type: 'num', ans: ans,
      q: L(`Diberi ${f(X)} = ${lin(a, b)}, cari ${f(nf(k))}.`, `Given ${f(X)} = ${lin(a, b)}, find ${f(nf(k))}.`),
      sol: lines(`${f(nf(k))} = ${nf(a)}(${nf(k)})${sg(b)}`, `= <b>${nf(ans)}</b>`)
    };
  }

  function A2() {
    const a = pick([2, 3, 4, 5, -2, -3]);
    const b = nz(-9, 9);
    const x0 = nz(-5, 6);
    const c = a * x0 + b;
    return {
      id: 'F-A2', sub: 'f-tatatanda', type: 'num', ans: x0,
      q: L(`Diberi ${f(X)} = ${lin(a, b)}. Cari nilai ${X} apabila ${f(X)} = ${nf(c)}.`,
        `Given ${f(X)} = ${lin(a, b)}. Find the value of ${X} when ${f(X)} = ${nf(c)}.`),
      sol: lines(`${lin(a, b)} = ${nf(c)}`, `${nf(a)}${X} = ${nf(c - b)}`, `${X} = <b>${nf(x0)}</b>`)
    };
  }

  function A3() {
    const k = ri(1, 5);
    const kinds = [
      { name: L('satu kepada satu', 'one-to-one'), pairs: [[k, k + 1], [k + 1, k + 3], [k + 2, k + 5]],
        why: L('Setiap objek mempunyai satu imej sahaja dan setiap imej mempunyai satu objek sahaja.',
          'Each object has exactly one image and each image has exactly one object.') },
      { name: L('banyak kepada satu', 'many-to-one'), pairs: [[k, k + 4], [k + 1, k + 4], [k + 2, k + 6]],
        why: L(`Objek ${k} dan ${k + 1} berkongsi imej yang sama, iaitu ${k + 4}.`,
          `Objects ${k} and ${k + 1} share the same image, ${k + 4}.`) },
      { name: L('satu kepada banyak', 'one-to-many'), pairs: [[k, k + 1], [k, k + 2], [k + 1, k + 5]],
        why: L(`Objek ${k} mempunyai dua imej, iaitu ${k + 1} dan ${k + 2}.`,
          `Object ${k} has two images, ${k + 1} and ${k + 2}.`) },
      { name: L('banyak kepada banyak', 'many-to-many'), pairs: [[k, k + 1], [k, k + 2], [k + 1, k + 2]],
        why: L(`Objek ${k} mempunyai dua imej, dan imej ${k + 2} mempunyai dua objek.`,
          `Object ${k} has two images, and image ${k + 2} has two objects.`) }
    ];
    const pickIdx = ri(0, 3);
    const chosen = kinds[pickIdx];
    const setH = '{' + chosen.pairs.map(function (p) { return '(' + p[0] + ', ' + p[1] + ')'; }).join(', ') + '}';
    return {
      id: 'F-A3', sub: 'f-domain', type: 'mcq',
      q: L(`Nyatakan jenis hubungan bagi set pasangan tertib<br>${setH}`,
        `State the type of relation for the set of ordered pairs<br>${setH}`),
      opts: mcq(chosen.name, kinds.filter(function (x, i) { return i !== pickIdx; }).map(function (x) { return [x.name, 'f-jenis']; })),
      sol: lines(chosen.why, L(`Hubungan ini ialah <b>${chosen.name.bm}</b>.`, `The relation is <b>${chosen.name.en}</b>.`))
    };
  }

  function A4() {
    let a;
    let b;
    let k;
    do {
      a = pick([2, 3, 4, -2, -3]);
      b = nz(-9, 9);
      k = nz(-4, 5);
    } while (a * k + b >= 0);
    const inside = a * k + b;
    return {
      id: 'F-A4', sub: 'f-mutlak', type: 'num', ans: -inside,
      q: L(`Diberi ${f(X)} = ${abs(lin(a, b))}, cari ${f(nf(k))}.`, `Given ${f(X)} = ${abs(lin(a, b))}, find ${f(nf(k))}.`),
      sol: lines(`${f(nf(k))} = ${abs(nf(a) + '(' + nf(k) + ')' + sg(b))}`, `= ${abs(nf(inside))} = <b>${nf(-inside)}</b>`)
    };
  }

  function A5() {
    const a = nz(-7, 8);
    const b = ri(2, 5);
    const k = nz(-4, 5);
    const ans = b * k + a;
    return {
      id: 'F-A5', sub: 'f-gubahan', type: 'num', ans: ans,
      q: L(`Diberi ${f(X)} = ${lin(1, a)} dan ${g(X)} = ${b}${X}. Cari ${FG}(${nf(k)}).`,
        `Given ${f(X)} = ${lin(1, a)} and ${g(X)} = ${b}${X}. Find ${FG}(${nf(k)}).`),
      sol: lines(`${g(nf(k))} = ${b}(${nf(k)}) = ${nf(b * k)}`,
        `${FG}(${nf(k)}) = ${f(nf(b * k))} = ${nf(b * k)}${sg(a)} = <b>${nf(ans)}</b>`)
    };
  }

  function A6() {
    const pool = [
      [`${f(X)} = ${X} + 3`, `${finv(X)} = ${X} − 3`],
      [`${f(X)} = ${X} − 5`, `${finv(X)} = ${X} + 5`],
      [`${f(X)} = 2${X}`, `${finv(X)} = ${fr(X, 2)}`],
      [`${f(X)} = ${fr(X, 4)}`, `${finv(X)} = 4${X}`],
      [`${f(X)} = 3${X}`, `${finv(X)} = ${fr(X, 3)}`],
      [`${f(X)} = ${X} + 7`, `${finv(X)} = ${X} − 7`]
    ];
    return {
      id: 'F-A6', sub: 'f-songsang', type: 'match',
      q: L('Padankan setiap fungsi dengan fungsi songsangnya.', 'Match each function with its inverse function.'),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    let a;
    let b;
    let c;
    let d;
    do {
      a = ri(2, 4);
      c = ri(2, 4);
      b = nz(-5, 5);
      d = nz(-5, 5);
    } while (a * d + b === b * c + d);
    return {
      id: 'F-S1', sub: 'f-gubahan', type: 'mcq',
      q: L(`Diberi ${f(X)} = ${lin(a, b)} dan ${g(X)} = ${lin(c, d)}. Cari ${FG}(${X}).`,
        `Given ${f(X)} = ${lin(a, b)} and ${g(X)} = ${lin(c, d)}. Find ${FG}(${X}).`),
      opts: mcq(lin(a * c, a * d + b), [
        [lin(a * c, b * c + d), 'f-tertib'],
        [poly([a * c, a * d + b * c, b * d]), 'f-darab'],
        [lin(a + c, b + d), 'f-tambah']
      ]),
      sol: lines(`${FG}(${X}) = ${f(g(X))} = ${f(lin(c, d))}`,
        `= ${a}(${lin(c, d)})${sg(b)}`, `= <b>${lin(a * c, a * d + b)}</b>`)
    };
  }

  function S2() {
    const a = ri(2, 5);
    const b = nz(-7, 7);
    return {
      id: 'F-S2', sub: 'f-songsang', type: 'mcq',
      q: L(`Diberi ${f(X)} = ${lin(a, b)}, cari ${finv(X)}.`, `Given ${f(X)} = ${lin(a, b)}, find ${finv(X)}.`),
      opts: mcq(fr(lin(1, -b), a), [
        [fr(lin(1, b), a), 'f-tanda'],
        [fr(X, a) + sg(-b), 'f-songsang-tertib'],
        [fr(1, lin(a, b)), 'f-salingan']
      ]),
      sol: lines(L(`Katakan ${Y} = ${lin(a, b)}`, `Let ${Y} = ${lin(a, b)}`),
        `${a}${X} = ${Y}${sg(-b)}`, `${X} = ${fr(Y + sg(-b), a)}`,
        `${finv(X)} = <b>${fr(lin(1, -b), a)}</b>`)
    };
  }

  function S3() {
    const k = pick([2, 3, 4, 5, -2]);
    const m = nz(-4, 5);
    const b = nz(-5, 5);
    const a = k * m;
    const ans = b + m;
    return {
      id: 'F-S3', sub: 'f-songsang', type: 'num', ans: ans,
      q: L(`Diberi ${f(X)} = ${fr(nf(a), lin(1, -b))}, ${X} ≠ ${nf(b)}. Cari ${finv(nf(k))}.`,
        `Given ${f(X)} = ${fr(nf(a), lin(1, -b))}, ${X} ≠ ${nf(b)}. Find ${finv(nf(k))}.`),
      sol: lines(L(`Katakan ${finv(nf(k))} = <i>p</i>, maka ${f('<i>p</i>')} = ${nf(k)}.`,
        `Let ${finv(nf(k))} = <i>p</i>, so ${f('<i>p</i>')} = ${nf(k)}.`),
        `${fr(nf(a), lin(1, -b, 'p'))} = ${nf(k)}`, `${lin(1, -b, 'p')} = ${nf(m)}`, `<i>p</i> = <b>${nf(ans)}</b>`)
    };
  }

  /* |ax + b| = c dengan penyelesaian integer x1 < x2 */
  function absCase() {
    let a;
    let x1;
    let x2;
    let b;
    do {
      a = ri(1, 3);
      x1 = ri(-6, 2);
      x2 = x1 + 2 * ri(1, 4);
      b = -a * (x1 + x2) / 2;
    } while (b === 0);
    return { a: a, b: b, c: a * (x2 - x1) / 2, x1: x1, x2: x2 };
  }

  function S4() {
    const v = absCase();
    return {
      id: 'F-S4', sub: 'f-mutlak', type: 'num', ans: v.x2,
      q: L(`Selesaikan ${abs(lin(v.a, v.b))} = ${v.c}.<br>Nyatakan nilai ${X} yang <b>lebih besar</b>.`,
        `Solve ${abs(lin(v.a, v.b))} = ${v.c}.<br>State the <b>larger</b> value of ${X}.`),
      sol: lines(L(`${lin(v.a, v.b)} = ${v.c} &nbsp;atau&nbsp; ${lin(v.a, v.b)} = −${v.c}`,
        `${lin(v.a, v.b)} = ${v.c} &nbsp;or&nbsp; ${lin(v.a, v.b)} = −${v.c}`),
        L(`${X} = ${nf(v.x2)} &nbsp;atau&nbsp; ${X} = ${nf(v.x1)}`, `${X} = ${nf(v.x2)} &nbsp;or&nbsp; ${X} = ${nf(v.x1)}`),
        L(`Nilai yang lebih besar ialah <b>${nf(v.x2)}</b>.`, `The larger value is <b>${nf(v.x2)}</b>.`))
    };
  }

  function S5() {
    const p = ri(2, 3);
    const a = nz(-5, 5);
    const m = ri(1, 4);
    const n = nz(-4, 4);
    const B = p * m;
    const C = a + p * n;
    return {
      id: 'F-S5', sub: 'f-gubahan', type: 'order',
      q: L(`Diberi ${f(X)} = ${lin(p, a)} dan ${FG}(${X}) = ${lin(B, C)}.<br>Susun langkah untuk mencari ${g(X)}.`,
        `Given ${f(X)} = ${lin(p, a)} and ${FG}(${X}) = ${lin(B, C)}.<br>Arrange the steps to find ${g(X)}.`),
      steps: [
        `${f(g(X))} = ${lin(B, C)}`,
        `${p}${g(X)}${sg(a)} = ${lin(B, C)}`,
        `${p}${g(X)} = ${lin(B, C - a)}`,
        `${g(X)} = ${fr(lin(B, C - a), p)}`,
        `${g(X)} = ${lin(m, n)}`
      ]
    };
  }

  function S6() {
    let a;
    let k;
    do {
      a = ri(1, 3);
      k = nz(-5, 6);
    } while (a * a + k === 0);
    const b = ri(a + 1, 5);
    const fx = f(X);
    const rng = function (lo, hi) { return nf(lo) + ' ≤ ' + fx + ' ≤ ' + nf(hi); };
    return {
      id: 'F-S6', sub: 'f-domain', type: 'mcq',
      q: L(`Diberi ${fx} = ${pterms([[1, 2], [k, 0]])} untuk domain −${a} ≤ ${X} ≤ ${b}. Cari julat ${fx}.`,
        `Given ${fx} = ${pterms([[1, 2], [k, 0]])} for the domain −${a} ≤ ${X} ≤ ${b}. Find the range of ${fx}.`),
      opts: mcq(rng(k, b * b + k), [
        [rng(a * a + k, b * b + k), 'f-julat-hujung'],
        [rng(0, b * b + k), 'f-julat-min'],
        [rng(k, a * a + k), 'f-julat-hujung']
      ]),
      sol: lines(
        L(`Nilai minimum berlaku pada ${X} = 0 (dalam domain): ${f(0)} = ${nf(k)}`,
          `The minimum occurs at ${X} = 0 (inside the domain): ${f(0)} = ${nf(k)}`),
        `${f('−' + a)} = ${nf(a * a + k)}, &nbsp;${f(b)} = ${nf(b * b + k)}`,
        L(`Julat: <b>${rng(k, b * b + k)}</b>`, `Range: <b>${rng(k, b * b + k)}</b>`))
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function K1() {
    const a = ri(2, 4);
    const b = nz(-5, 5);
    const P = a * a;
    const Q = b * (a + 1);
    return {
      id: 'F-K1', sub: 'f-gubahan', type: 'num', ans: b,
      q: L(`Diberi ${f(X)} = <i>h</i>${X} + <i>k</i>, dengan keadaan <i>h</i> > 0, dan <i>f</i><sup>2</sup>(${X}) = ${lin(P, Q)}.<br>Cari nilai <i>k</i>.`,
        `Given ${f(X)} = <i>h</i>${X} + <i>k</i>, where <i>h</i> > 0, and <i>f</i><sup>2</sup>(${X}) = ${lin(P, Q)}.<br>Find the value of <i>k</i>.`),
      sol: lines(`<i>f</i><sup>2</sup>(${X}) = <i>h</i>(<i>h</i>${X} + <i>k</i>) + <i>k</i> = <i>h</i><sup>2</sup>${X} + <i>hk</i> + <i>k</i>`,
        L(`<i>h</i><sup>2</sup> = ${P}, <i>h</i> > 0, maka <i>h</i> = ${a}`, `<i>h</i><sup>2</sup> = ${P}, <i>h</i> > 0, so <i>h</i> = ${a}`),
        `${a}<i>k</i> + <i>k</i> = ${nf(Q)} &nbsp;⟹&nbsp; ${a + 1}<i>k</i> = ${nf(Q)}`,
        `<i>k</i> = <b>${nf(b)}</b>`)
    };
  }

  function K2() {
    const p = nz(-4, 5);
    const q0 = nz(-6, 6);
    const u = p + q0;
    const v = 3 * p + q0;
    return {
      id: 'F-K2', sub: 'f-songsang', type: 'num', ans: q0,
      q: L(`Diberi ${f(X)} = <i>p</i>${X} + <i>q</i>, ${f(1)} = ${nf(u)} dan ${finv(nf(v))} = 3.<br>Cari nilai <i>q</i>.`,
        `Given ${f(X)} = <i>p</i>${X} + <i>q</i>, ${f(1)} = ${nf(u)} and ${finv(nf(v))} = 3.<br>Find the value of <i>q</i>.`),
      sol: lines(`${f(1)} = ${nf(u)}: &nbsp;<i>p</i> + <i>q</i> = ${nf(u)} &nbsp;…(1)`,
        `${finv(nf(v))} = 3 &nbsp;⟹&nbsp; ${f(3)} = ${nf(v)}: &nbsp;3<i>p</i> + <i>q</i> = ${nf(v)} &nbsp;…(2)`,
        `(2) − (1): &nbsp;2<i>p</i> = ${nf(v - u)} &nbsp;⟹&nbsp; <i>p</i> = ${nf(p)}`,
        `<i>q</i> = ${nf(u)} − ${pn(p)} = <b>${nf(q0)}</b>`)
    };
  }

  function K3() {
    const a = nz(-4, 4);
    const b = ri(2, 5);
    const c = nz(-6, 6);
    return {
      id: 'F-K3', sub: 'f-gubahan', type: 'mcq',
      q: L(`Diberi ${f(X)} = ${lin(1, a)} dan ${GF}(${X}) = ${lin(b, c)}. Cari ${g(X)}.`,
        `Given ${f(X)} = ${lin(1, a)} and ${GF}(${X}) = ${lin(b, c)}. Find ${g(X)}.`),
      opts: mcq(lin(b, c - a * b), [
        [lin(b, c + a * b), 'f-tanda'],
        [lin(b, c - a), 'f-kira'],
        [lin(b, c), 'f-tidak-ganti']
      ]),
      sol: lines(`${g(lin(1, a))} = ${lin(b, c)}`,
        L(`Katakan <i>u</i> = ${lin(1, a)}, maka ${X} = ${lin(1, -a, 'u')}`, `Let <i>u</i> = ${lin(1, a)}, so ${X} = ${lin(1, -a, 'u')}`),
        `${g('<i>u</i>')} = ${b}(${lin(1, -a, 'u')})${sg(c)} = ${lin(b, c - a * b, 'u')}`,
        `${g(X)} = <b>${lin(b, c - a * b)}</b>`)
    };
  }

  function K4() {
    const v = absCase();
    return {
      id: 'F-K4', sub: 'f-mutlak', type: 'num', ans: v.x1,
      q: L(`Penyelesaian bagi ${abs(lin(v.a, v.b))} &lt; ${v.c} ialah <i>p</i> &lt; ${X} &lt; <i>q</i>.<br>Cari nilai <i>p</i>.`,
        `The solution of ${abs(lin(v.a, v.b))} &lt; ${v.c} is <i>p</i> &lt; ${X} &lt; <i>q</i>.<br>Find the value of <i>p</i>.`),
      sol: lines.apply(null, [`−${v.c} &lt; ${lin(v.a, v.b)} &lt; ${v.c}`]
        .concat(v.a === 1 ? [] : [`${nf(-v.c - v.b)} &lt; ${lin(v.a, 0)} &lt; ${nf(v.c - v.b)}`])
        .concat([`${nf(v.x1)} &lt; ${X} &lt; ${nf(v.x2)}`, `<i>p</i> = <b>${nf(v.x1)}</b>`]))
    };
  }

  function K5() {
    let a;
    let b;
    let c;
    do {
      a = ri(2, 5);
      b = nz(-6, 6);
      c = ri(1, 5);
    } while (a * c + b === 0);
    return {
      id: 'F-K5', sub: 'f-songsang', type: 'order',
      q: L(`Diberi ${f(X)} = ${fr(lin(a, b), lin(1, -c))}, ${X} ≠ ${c}.<br>Susun langkah untuk mencari ${finv(X)}.`,
        `Given ${f(X)} = ${fr(lin(a, b), lin(1, -c))}, ${X} ≠ ${c}.<br>Arrange the steps to find ${finv(X)}.`),
      steps: [
        `${Y} = ${fr(lin(a, b), lin(1, -c))}`,
        `${Y}(${lin(1, -c)}) = ${lin(a, b)}`,
        `${X}${Y} − ${a}${X} = ${lin(c, b, 'y')}`,
        `${X}(${lin(1, -a, 'y')}) = ${lin(c, b, 'y')}`,
        `${X} = ${fr(lin(c, b, 'y'), lin(1, -a, 'y'))}`,
        `${finv(X)} = ${fr(lin(c, b), lin(1, -a))}, &nbsp;${X} ≠ ${a}`
      ]
    };
  }

  function K6() {
    const a = ri(2, 3);
    const b = nz(-5, 5);
    const c = ri(1, 6);
    const m = ri(2, 5);
    const N = a * (m * m + c) + b;
    return {
      id: 'F-K6', sub: 'f-gubahan', type: 'num', ans: m,
      q: L(`Diberi ${f(X)} = ${lin(a, b)} dan ${g(X)} = ${pterms([[1, 2], [c, 0]])}.<br>Cari nilai ${X} yang positif supaya ${FG}(${X}) = ${nf(N)}.`,
        `Given ${f(X)} = ${lin(a, b)} and ${g(X)} = ${pterms([[1, 2], [c, 0]])}.<br>Find the positive value of ${X} such that ${FG}(${X}) = ${nf(N)}.`),
      sol: lines(`${FG}(${X}) = ${a}(${pterms([[1, 2], [c, 0]])})${sg(b)} = ${nf(N)}`,
        `${pterms([[1, 2], [c, 0]])} = ${nf((N - b) / a)}`, `${xp(2)} = ${m * m}`,
        L(`${X} > 0, maka ${X} = <b>${m}</b>`, `${X} > 0, so ${X} = <b>${m}</b>`))
    };
  }

  registerTopic('T4B1', {
    subs: {
      'f-tatatanda': L('Tatatanda fungsi, objek dan imej', 'Function notation, objects and images'),
      'f-domain': L('Jenis hubungan, domain dan julat', 'Types of relations, domain and range'),
      'f-gubahan': L('Fungsi gubahan', 'Composite functions'),
      'f-songsang': L('Fungsi songsang', 'Inverse functions'),
      'f-mutlak': L('Fungsi nilai mutlak', 'Absolute value functions')
    },
    errs: {
      'f-jenis': L('Jenis hubungan dikenal pasti dengan salah', 'Type of relation identified wrongly'),
      'f-tertib': L('Tertib gubahan terbalik (gf dikira, bukan fg)', 'Composition in the wrong order (found gf instead of fg)'),
      'f-darab': L('Mendarab dua fungsi, bukan menggubah', 'Multiplied the two functions instead of composing them'),
      'f-tambah': L('Menambah dua fungsi, bukan menggubah', 'Added the two functions instead of composing them'),
      'f-tanda': L('Kesilapan tanda (+/−)', 'Sign error (+/−)'),
      'f-songsang-tertib': L('Tertib operasi songsang salah (bahagi dahulu sebelum tolak)', 'Inverse operations in the wrong order'),
      'f-salingan': L('Keliru fungsi songsang dengan salingan 1/f(x)', 'Confused the inverse function with the reciprocal 1/f(x)'),
      'f-julat-hujung': L('Hanya menggunakan nilai hujung domain; titik minimum diabaikan', 'Used only the end points of the domain; ignored the minimum point'),
      'f-julat-min': L('Nilai minimum fungsi salah', 'Wrong minimum value of the function'),
      'f-kira': L('Kesilapan pengiraan', 'Calculation slip'),
      'f-tidak-ganti': L('Tidak menggantikan pemboleh ubah dalam fungsi gubahan', 'Did not substitute the variable in the composite function')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();

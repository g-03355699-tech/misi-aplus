'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 5 Bab 7 - Pengaturcaraan Linear (Linear Programming)
   Soalan menguji pembentukan ketaksamaan, bucu rantau tersaur dan nilai optimum;
   melukis graf tidak diuji.
   ===================================================================== */
(function () {
  const X = '<i>x</i>';
  const Y = '<i>y</i>';
  const K = '<i>k</i>';
  const LE = '≤';
  const GE = '≥';
  const LT = '&lt;';
  const GT = '>';
  const pt = function (x, y) { return '(' + nf(x) + ', ' + nf(y) + ')'; };
  /* ax + by */
  const lc = function (a, b) {
    return (a === 1 ? '' : a) + X + ' + ' + (b === 1 ? '' : b) + Y;
  };
  const ctx = L(`Sebuah kilang menghasilkan ${X} unit produk A dan ${Y} unit produk B sehari.`,
    `A factory produces ${X} units of product A and ${Y} units of product B per day.`);

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    const n = pick([40, 50, 60, 80, 100]);
    const d = pick([5, 10, 15, 20]);
    const cases = [
      [L(`Jumlah bilangan produk A dan produk B selebih-lebihnya ${n} unit.`, `The total number of product A and product B is at most ${n} units.`), `${X} + ${Y}`, LE, n],
      [L(`Jumlah bilangan produk A dan produk B sekurang-kurangnya ${n} unit.`, `The total number of product A and product B is at least ${n} units.`), `${X} + ${Y}`, GE, n],
      [L('Bilangan produk B tidak melebihi dua kali bilangan produk A.', 'The number of product B is not more than twice the number of product A.'), Y, LE, '2' + X],
      [L('Bilangan produk B sekurang-kurangnya dua kali bilangan produk A.', 'The number of product B is at least twice the number of product A.'), Y, GE, '2' + X],
      [L(`Bilangan produk A melebihi bilangan produk B selebih-lebihnya ${d} unit.`, `The number of product A exceeds the number of product B by at most ${d} units.`), `${X} − ${Y}`, LE, d],
      [L(`Bilangan produk A melebihi bilangan produk B sekurang-kurangnya ${d} unit.`, `The number of product A exceeds the number of product B by at least ${d} units.`), `${X} − ${Y}`, GE, d]
    ];
    const v = pick(cases);
    const form = function (sym) { return v[1] + ' ' + sym + ' ' + v[3]; };
    const others = [LE, GE, LT, GT].filter(function (sym) { return sym !== v[2]; });
    return {
      id: 'PL-A1', sub: 'pl-ketaksamaan', type: 'mcq',
      q: L(`${ctx.bm} ${v[0].bm}<br>Ketaksamaan manakah yang mewakili kekangan ini?`,
        `${ctx.en} ${v[0].en}<br>Which inequality represents this constraint?`),
      opts: mcq(form(v[2]), others.map(function (sym) { return [form(sym), 'pl-simbol']; })),
      sol: lines(L('"Selebih-lebihnya" dan "tidak melebihi" bermaksud ≤; "sekurang-kurangnya" bermaksud ≥.',
        '"At most" and "not more than" mean ≤; "at least" means ≥.'), `<b>${form(v[2])}</b>`)
    };
  }

  function A2() {
    const S = pick([10, 12, 15, 20]);
    const a = ri(2, 4);
    const b = ri(2, 4);
    let good;
    do {
      good = [a + ri(0, 2), b + ri(0, 2)];
    } while (good[0] + good[1] > S);
    const bad1 = [a - 1, b + 1];
    const bad2 = [a + 1, b - 1];
    const bad3 = [S - b + 2, b];
    return {
      id: 'PL-A2', sub: 'pl-rantau', type: 'mcq',
      q: L(`Titik manakah yang memuaskan ketiga-tiga ketaksamaan ${X} + ${Y} ${LE} ${S}, ${X} ${GE} ${a} dan ${Y} ${GE} ${b}?`,
        `Which point satisfies all three inequalities ${X} + ${Y} ${LE} ${S}, ${X} ${GE} ${a} and ${Y} ${GE} ${b}?`),
      opts: mcq(pt(good[0], good[1]), [
        [pt(bad1[0], bad1[1]), 'pl-semak'],
        [pt(bad2[0], bad2[1]), 'pl-semak'],
        [pt(bad3[0], bad3[1]), 'pl-semak']
      ]),
      sol: lines(L(`Semak ${pt(good[0], good[1])}: ${good[0]} + ${good[1]} = ${good[0] + good[1]} ${LE} ${S} ✓, ${good[0]} ${GE} ${a} ✓, ${good[1]} ${GE} ${b} ✓`,
        `Check ${pt(good[0], good[1])}: ${good[0]} + ${good[1]} = ${good[0] + good[1]} ${LE} ${S} ✓, ${good[0]} ${GE} ${a} ✓, ${good[1]} ${GE} ${b} ✓`),
        L('Setiap titik lain melanggar sekurang-kurangnya satu ketaksamaan.', 'Each of the other points breaks at least one inequality.'))
    };
  }

  function A3() {
    const a = ri(2, 9) * 5;
    const b = ri(2, 9) * 5;
    const x0 = ri(2, 12);
    const y0 = ri(2, 12);
    const ans = a * x0 + b * y0;
    return {
      id: 'PL-A3', sub: 'pl-objektif', type: 'num', ans: ans,
      q: L(`Diberi fungsi objektif ${K} = ${lc(a, b)}. Cari nilai ${K} pada titik ${pt(x0, y0)}.`,
        `Given the objective function ${K} = ${lc(a, b)}. Find the value of ${K} at the point ${pt(x0, y0)}.`),
      sol: lines(`${K} = ${a}(${x0}) + ${b}(${y0})`, `= ${a * x0} + ${b * y0} = <b>${ans}</b>`)
    };
  }

  function A4() {
    const m = pick([1, 2, 3]);
    const c = nz(-4, 5);
    const syms = [LT, LE, GT, GE];
    const idx = ri(0, 3);
    const descr = function (i) {
      const solid = i === 1 || i === 3;
      const below = i < 2;
      return L(`Garis ${solid ? 'padu' : 'sempang'}; rantau di ${below ? 'bawah' : 'atas'} garis`,
        `${solid ? 'Solid' : 'Dashed'} line; region ${below ? 'below' : 'above'} the line`);
    };
    return {
      id: 'PL-A4', sub: 'pl-rantau', type: 'mcq',
      q: L(`Bagaimanakah ketaksamaan ${Y} ${syms[idx]} ${lin(m, c)} diwakili pada graf?`,
        `How is the inequality ${Y} ${syms[idx]} ${lin(m, c)} represented on a graph?`),
      opts: mcq(descr(idx), [0, 1, 2, 3].filter(function (i) { return i !== idx; }).map(function (i) { return [descr(i), 'pl-graf']; })),
      sol: lines(L('Tanda ≤ atau ≥: garis padu (titik pada garis termasuk). Tanda &lt; atau >: garis sempang.',
        'The signs ≤ or ≥: solid line (points on the line are included). The signs &lt; or >: dashed line.'),
        L(`${Y} lebih kecil: rantau di bawah garis. ${Y} lebih besar: rantau di atas garis.`, `${Y} smaller: region below the line. ${Y} greater: region above the line.`),
        L(`<b>${descr(idx).bm}</b>`, `<b>${descr(idx).en}</b>`))
    };
  }

  function A5() {
    const pool = [
      [L('sekurang-kurangnya', 'at least'), GE],
      [L('selebih-lebihnya', 'at most'), LE],
      [L('kurang daripada', 'less than'), LT],
      [L('lebih daripada', 'more than'), GT],
      [L('Fungsi objektif', 'Objective function'), `${K} = <i>ax</i> + <i>by</i>`],
      [L('Rantau tersaur', 'Feasible region'), L('Memuaskan semua kekangan', 'Satisfies all the constraints')]
    ];
    return {
      id: 'PL-A5', sub: 'pl-ketaksamaan', type: 'match',
      q: L('Padankan setiap istilah dengan simbol atau maksudnya.', 'Match each term with its symbol or meaning.'),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    const S = pick([20, 30, 40, 50]);
    const b = ri(3, 12);
    const ans = S - b;
    return {
      id: 'PL-A6', sub: 'pl-rantau', type: 'num', ans: ans,
      q: L(`Diberi ${X} + ${Y} ${LE} ${S} dan ${Y} ${GE} ${b}. Cari nilai maksimum bagi ${X}.`,
        `Given ${X} + ${Y} ${LE} ${S} and ${Y} ${GE} ${b}. Find the maximum value of ${X}.`),
      sol: lines(`${X} ${LE} ${S} − ${Y}`,
        L(`${X} paling besar apabila ${Y} paling kecil, iaitu ${Y} = ${b}.`, `${X} is greatest when ${Y} is smallest, that is ${Y} = ${b}.`),
        `${X} = ${S} − ${b} = <b>${ans}</b>`)
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    let p;
    let q;
    do {
      p = ri(2, 9) * 10;
      q = ri(2, 9) * 10;
    } while (p === q);
    const M = pick([600, 800, 1000, 1200, 1500]);
    const expr = function (a, b, sym) { return lc(a, b) + ' ' + sym + ' ' + M; };
    return {
      id: 'PL-S1', sub: 'pl-ketaksamaan', type: 'mcq',
      q: L(`${ctx.bm} Kos menghasilkan seunit produk A ialah RM${p} dan seunit produk B ialah RM${q}. Jumlah kos sehari tidak boleh melebihi RM${M}.<br>Ketaksamaan manakah yang mewakili kekangan ini?`,
        `${ctx.en} The cost of producing one unit of product A is RM${p} and one unit of product B is RM${q}. The total cost per day must not exceed RM${M}.<br>Which inequality represents this constraint?`),
      opts: mcq(expr(p, q, LE), [
        [expr(p, q, GE), 'pl-simbol'],
        [expr(q, p, LE), 'pl-pekali'],
        [`${X} + ${Y} ${LE} ${M}`, 'pl-pekali']
      ]),
      sol: lines(L(`Kos produk A = ${p}${X}, kos produk B = ${q}${Y}`, `Cost of product A = ${p}${X}, cost of product B = ${q}${Y}`),
        L('"Tidak boleh melebihi" bermaksud ≤.', '"Must not exceed" means ≤.'), `<b>${expr(p, q, LE)}</b>`)
    };
  }

  function S2() {
    const k = ri(1, 3);
    const x0 = ri(2, 9);
    const S = x0 * (1 + k);
    const askY = Math.random() < 0.5;
    return {
      id: 'PL-S2', sub: 'pl-rantau', type: 'num', ans: askY ? k * x0 : x0,
      q: L(`Satu bucu rantau tersaur ialah titik persilangan garis ${X} + ${Y} = ${S} dengan garis ${Y} = ${k === 1 ? '' : k}${X}. Cari koordinat-${askY ? Y : X} bucu itu.`,
        `One vertex of a feasible region is the point of intersection of the line ${X} + ${Y} = ${S} and the line ${Y} = ${k === 1 ? '' : k}${X}. Find the ${askY ? Y : X}-coordinate of the vertex.`),
      sol: lines(`${X} + ${k === 1 ? '' : k}${X} = ${S}`, `${k + 1}${X} = ${S} &nbsp;⟹&nbsp; ${X} = ${x0}`,
        `${Y} = ${k === 1 ? '' : k + '(' + x0 + ') = '}${k * x0}`,
        L(`Bucu: ${pt(x0, k * x0)}, maka jawapan = <b>${askY ? k * x0 : x0}</b>`, `Vertex: ${pt(x0, k * x0)}, so the answer = <b>${askY ? k * x0 : x0}</b>`))
    };
  }

  /* Empat bucu rantau tersaur dan fungsi objektif dengan maksimum yang unik. */
  function vertexSet() {
    let verts;
    let a;
    let b;
    let vals;
    do {
      const x1 = ri(1, 3);
      const y1 = ri(1, 3);
      const x2 = x1 + ri(4, 8);
      const y2 = y1 + ri(4, 8);
      const cut = ri(1, 3);
      verts = [[x1, y1], [x2, y1], [x2, y2 - cut - ri(1, 2)], [x2 - cut - ri(1, 2), y2], [x1, y2]];
      verts = shuffle(verts).slice(0, 4);
      a = ri(2, 9);
      b = ri(2, 9);
      vals = verts.map(function (v) { return a * v[0] + b * v[1]; });
    } while (new Set(vals).size < 4);
    const best = vals.indexOf(Math.max.apply(null, vals));
    return { verts: verts, a: a, b: b, vals: vals, best: best };
  }

  function S3() {
    const s = vertexSet();
    const list = s.verts.map(function (v) { return pt(v[0], v[1]); }).join(', ');
    return {
      id: 'PL-S3', sub: 'pl-objektif', type: 'num', ans: s.vals[s.best],
      q: L(`Bucu-bucu rantau tersaur ialah ${list}. Cari nilai maksimum bagi ${K} = ${lc(s.a, s.b)}.`,
        `The vertices of a feasible region are ${list}. Find the maximum value of ${K} = ${lc(s.a, s.b)}.`),
      sol: lines.apply(null, s.verts.map(function (v, i) {
        return `${pt(v[0], v[1])}: ${K} = ${s.a}(${v[0]}) + ${s.b}(${v[1]}) = ${i === s.best ? '<b>' + s.vals[i] + '</b>' : s.vals[i]}`;
      }).concat([L(`Nilai maksimum = <b>${s.vals[s.best]}</b>`, `Maximum value = <b>${s.vals[s.best]}</b>`)]))
    };
  }

  function S4() {
    const s = vertexSet();
    const list = s.verts.map(function (v) { return pt(v[0], v[1]); });
    return {
      id: 'PL-S4', sub: 'pl-objektif', type: 'mcq',
      q: L(`Bucu-bucu rantau tersaur ialah ${list.join(', ')}. Pada bucu manakah ${K} = ${lc(s.a, s.b)} mencapai nilai maksimum?`,
        `The vertices of a feasible region are ${list.join(', ')}. At which vertex does ${K} = ${lc(s.a, s.b)} reach its maximum value?`),
      opts: mcq(list[s.best], list.filter(function (p, i) { return i !== s.best; }).map(function (p) { return [p, 'pl-bucu']; })),
      sol: lines.apply(null, s.verts.map(function (v, i) {
        return `${list[i]}: ${K} = ${s.a}(${v[0]}) + ${s.b}(${v[1]}) = ${s.vals[i]}`;
      }).concat([L(`Maksimum pada <b>${list[s.best]}</b>`, `Maximum at <b>${list[s.best]}</b>`)]))
    };
  }

  function S5() {
    return {
      id: 'PL-S5', sub: 'pl-objektif', type: 'order',
      q: L('Susun langkah untuk menyelesaikan suatu masalah pengaturcaraan linear.', 'Arrange the steps to solve a linear programming problem.'),
      steps: [
        L(`Takrifkan pemboleh ubah ${X} dan ${Y}`, `Define the variables ${X} and ${Y}`),
        L('Tulis semua kekangan sebagai ketaksamaan linear', 'Write all the constraints as linear inequalities'),
        L('Lukis graf dan lorek rantau tersaur', 'Draw the graphs and shade the feasible region'),
        L('Tentukan bucu-bucu rantau tersaur', 'Determine the vertices of the feasible region'),
        L('Ganti setiap bucu ke dalam fungsi objektif dan pilih nilai optimum', 'Substitute each vertex into the objective function and choose the optimum value')
      ]
    };
  }

  function S6() {
    const least = Math.random() < 0.5;
    const k = pick([2, 3, 4]);
    const x0 = ri(4, 15) * (least ? k : 1);
    const ans = least ? x0 / k : k * x0;
    return {
      id: 'PL-S6', sub: 'pl-ketaksamaan', type: 'num', ans: ans,
      q: least
        ? L(`${ctx.bm} Bilangan produk B mesti sekurang-kurangnya ${fr(1, k)} daripada bilangan produk A. Jika ${X} = ${x0}, cari nilai minimum bagi ${Y}.`,
          `${ctx.en} The number of product B must be at least ${fr(1, k)} of the number of product A. If ${X} = ${x0}, find the minimum value of ${Y}.`)
        : L(`${ctx.bm} Bilangan produk B tidak boleh melebihi ${k} kali bilangan produk A. Jika ${X} = ${x0}, cari nilai maksimum bagi ${Y}.`,
          `${ctx.en} The number of product B must not exceed ${k} times the number of product A. If ${X} = ${x0}, find the maximum value of ${Y}.`),
      sol: least
        ? lines(`${Y} ${GE} ${fr(1, k)}${X}`, `${Y} ${GE} ${fr(x0, k)} = ${ans}`, L(`Nilai minimum ${Y} = <b>${ans}</b>`, `Minimum value of ${Y} = <b>${ans}</b>`))
        : lines(`${Y} ${LE} ${k}${X}`, `${Y} ${LE} ${k}(${x0}) = ${ans}`, L(`Nilai maksimum ${Y} = <b>${ans}</b>`, `Maximum value of ${Y} = <b>${ans}</b>`))
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  /* x + y ≤ S, x ≤ A, y ≤ B dengan A + B > S; untung px + qy. */
  function capacityCase() {
    let S;
    let A;
    let B;
    let p;
    let q;
    do {
      S = pick([40, 50, 60, 80]);
      A = ri(2, 6) * 5;
      B = ri(2, 6) * 5;
      p = ri(2, 9) * 10;
      q = ri(2, 9) * 10;
    } while (A + B <= S || A >= S || B >= S || p === q);
    const verts = [[A, 0], [A, S - A], [S - B, B], [0, B]];
    const vals = verts.map(function (v) { return p * v[0] + q * v[1]; });
    const best = vals.indexOf(Math.max.apply(null, vals));
    return { S: S, A: A, B: B, p: p, q: q, verts: verts, vals: vals, best: best };
  }

  function K1() {
    const c = capacityCase();
    return {
      id: 'PL-K1', sub: 'pl-app', type: 'num', ans: c.vals[c.best],
      q: L(`${ctx.bm} Kekangannya ialah ${X} + ${Y} ${LE} ${c.S}, ${X} ${LE} ${c.A} dan ${Y} ${LE} ${c.B}, dengan ${X} ${GE} 0 dan ${Y} ${GE} 0. Untung seunit produk A ialah RM${c.p} dan seunit produk B ialah RM${c.q}.<br>Cari untung maksimum sehari, dalam RM.`,
        `${ctx.en} The constraints are ${X} + ${Y} ${LE} ${c.S}, ${X} ${LE} ${c.A} and ${Y} ${LE} ${c.B}, with ${X} ${GE} 0 and ${Y} ${GE} 0. The profit per unit of product A is RM${c.p} and per unit of product B is RM${c.q}.<br>Find the maximum profit per day, in RM.`),
      sol: lines.apply(null, [L(`Bucu rantau tersaur: (0, 0), ${c.verts.map(function (v) { return pt(v[0], v[1]); }).join(', ')}`,
        `Vertices of the feasible region: (0, 0), ${c.verts.map(function (v) { return pt(v[0], v[1]); }).join(', ')}`),
        L(`Untung ${K} = ${lc(c.p, c.q)}`, `Profit ${K} = ${lc(c.p, c.q)}`)]
        .concat(c.verts.map(function (v, i) { return `${pt(v[0], v[1])}: ${K} = ${c.vals[i]}`; }))
        .concat([L(`Untung maksimum = <b>RM${c.vals[c.best]}</b> pada ${pt(c.verts[c.best][0], c.verts[c.best][1])}`,
          `Maximum profit = <b>RM${c.vals[c.best]}</b> at ${pt(c.verts[c.best][0], c.verts[c.best][1])}`)]))
    };
  }

  function K2() {
    const x0 = ri(2, 8) * 2;
    const y0 = ri(2, 8) * 2;
    const c1 = x0 + 2 * y0;
    const c2 = 2 * x0 + y0;
    const obj = pick([[3, 2], [2, 3], [4, 3], [3, 4]]);
    const p = obj[0] * 10;
    const q = obj[1] * 10;
    const ans = p * x0 + q * y0;
    return {
      id: 'PL-K2', sub: 'pl-app', type: 'num', ans: ans,
      q: L(`${ctx.bm} Produk A memerlukan 1 jam mesin P dan 2 jam mesin Q; produk B memerlukan 2 jam mesin P dan 1 jam mesin Q. Mesin P boleh digunakan selebih-lebihnya ${c1} jam dan mesin Q selebih-lebihnya ${c2} jam sehari. Untung seunit produk A ialah RM${p} dan seunit produk B ialah RM${q}.<br>Cari untung maksimum sehari, dalam RM.`,
        `${ctx.en} Product A needs 1 hour on machine P and 2 hours on machine Q; product B needs 2 hours on machine P and 1 hour on machine Q. Machine P can be used for at most ${c1} hours and machine Q for at most ${c2} hours per day. The profit per unit of product A is RM${p} and per unit of product B is RM${q}.<br>Find the maximum profit per day, in RM.`),
      sol: lines(L(`Kekangan: ${X} + 2${Y} ${LE} ${c1}, &nbsp;2${X} + ${Y} ${LE} ${c2}, &nbsp;${X} ${GE} 0, ${Y} ${GE} 0`,
        `Constraints: ${X} + 2${Y} ${LE} ${c1}, &nbsp;2${X} + ${Y} ${LE} ${c2}, &nbsp;${X} ${GE} 0, ${Y} ${GE} 0`),
        L(`Bucu: (0, 0), ${pt(c2 / 2, 0)}, ${pt(x0, y0)}, ${pt(0, c1 / 2)}`, `Vertices: (0, 0), ${pt(c2 / 2, 0)}, ${pt(x0, y0)}, ${pt(0, c1 / 2)}`),
        `${K} = ${lc(p, q)}: &nbsp;${pt(c2 / 2, 0)} → ${p * c2 / 2}, &nbsp;${pt(x0, y0)} → ${ans}, &nbsp;${pt(0, c1 / 2)} → ${q * c1 / 2}`,
        L(`Untung maksimum = <b>RM${ans}</b>`, `Maximum profit = <b>RM${ans}</b>`))
    };
  }

  function K3() {
    let S;
    let A;
    let B;
    let p;
    let q;
    let vals;
    do {
      S = pick([20, 30, 40, 50]);
      A = ri(1, 4) * 2;
      B = ri(1, 4) * 2;
      p = ri(2, 9);
      q = ri(2, 9);
      const v1 = p * A + q * (S - A);
      const v2 = p * (S - B) + q * B;
      vals = [Math.min(v1, v2), Math.max(v1, v2), Math.min(p, q) * S, p * A + q * B];
    } while (p === q || A + B >= S || new Set(vals).size < 4);
    const cheapX = p < q;
    const best = cheapX ? [S - B, B] : [A, S - A];
    return {
      id: 'PL-K3', sub: 'pl-app', type: 'mcq',
      q: L(`Seorang peniaga perlu membeli ${X} kg bahan P dan ${Y} kg bahan Q dengan syarat ${X} + ${Y} ${GE} ${S}, ${X} ${GE} ${A} dan ${Y} ${GE} ${B}. Harga bahan P ialah RM${p} sekilogram dan bahan Q ialah RM${q} sekilogram.<br>Cari kos minimum, dalam RM.`,
        `A trader needs to buy ${X} kg of material P and ${Y} kg of material Q subject to ${X} + ${Y} ${GE} ${S}, ${X} ${GE} ${A} and ${Y} ${GE} ${B}. Material P costs RM${p} per kilogram and material Q costs RM${q} per kilogram.<br>Find the minimum cost, in RM.`),
      opts: mcq(String(vals[0]), [[String(vals[1]), 'pl-bucu'], [String(vals[2]), 'pl-kekangan'], [String(vals[3]), 'pl-kekangan']]),
      sol: lines(L(`Bucu rantau tersaur: ${pt(A, S - A)} dan ${pt(S - B, B)}`, `Vertices of the feasible region: ${pt(A, S - A)} and ${pt(S - B, B)}`),
        L(`Kos ${K} = ${lc(p, q)}`, `Cost ${K} = ${lc(p, q)}`),
        `${pt(A, S - A)}: ${K} = ${p * A + q * (S - A)}, &nbsp;${pt(S - B, B)}: ${K} = ${p * (S - B) + q * B}`,
        L(`Kos minimum = <b>RM${vals[0]}</b> pada ${pt(best[0], best[1])}`, `Minimum cost = <b>RM${vals[0]}</b> at ${pt(best[0], best[1])}`))
    };
  }

  function K4() {
    let c;
    let a;
    do {
      c = ri(20, 60);
      a = ri(2, 8);
    } while ((c - 2 * a) % 3 === 0 || c - 2 * a < 6);
    const ans = Math.floor((c - 2 * a) / 3);
    return {
      id: 'PL-K4', sub: 'pl-rantau', type: 'num', ans: ans,
      q: L(`Diberi 2${X} + 3${Y} ${LE} ${c} dan ${X} ${GE} ${a}, dengan keadaan ${X} dan ${Y} ialah integer. Cari nilai maksimum bagi ${Y}.`,
        `Given 2${X} + 3${Y} ${LE} ${c} and ${X} ${GE} ${a}, where ${X} and ${Y} are integers. Find the maximum value of ${Y}.`),
      sol: lines(L(`${Y} paling besar apabila ${X} paling kecil, iaitu ${X} = ${a}.`, `${Y} is greatest when ${X} is smallest, that is ${X} = ${a}.`),
        `2(${a}) + 3${Y} ${LE} ${c} &nbsp;⟹&nbsp; 3${Y} ${LE} ${c - 2 * a}`,
        `${Y} ${LE} ${((c - 2 * a) / 3).toFixed(2)}`,
        L(`${Y} ialah integer, maka nilai maksimum = <b>${ans}</b>`, `${Y} is an integer, so the maximum value = <b>${ans}</b>`))
    };
  }

  function K5() {
    const c = capacityCase();
    const list = c.verts.map(function (v) { return pt(v[0], v[1]); });
    return {
      id: 'PL-K5', sub: 'pl-objektif', type: 'order',
      q: L(`${ctx.bm} Jumlah pengeluaran selebih-lebihnya ${c.S} unit, produk A selebih-lebihnya ${c.A} unit dan produk B selebih-lebihnya ${c.B} unit. Untung seunit produk A ialah RM${c.p} dan seunit produk B ialah RM${c.q}.<br>Susun langkah untuk mencari untung maksimum.`,
        `${ctx.en} The total production is at most ${c.S} units, product A at most ${c.A} units and product B at most ${c.B} units. The profit per unit of product A is RM${c.p} and per unit of product B is RM${c.q}.<br>Arrange the steps to find the maximum profit.`),
      steps: [
        L(`Kekangan: ${X} + ${Y} ${LE} ${c.S}, ${X} ${LE} ${c.A}, ${Y} ${LE} ${c.B}, ${X} ${GE} 0, ${Y} ${GE} 0`,
          `Constraints: ${X} + ${Y} ${LE} ${c.S}, ${X} ${LE} ${c.A}, ${Y} ${LE} ${c.B}, ${X} ${GE} 0, ${Y} ${GE} 0`),
        L(`Bucu rantau tersaur: (0, 0), ${list.join(', ')}`, `Vertices of the feasible region: (0, 0), ${list.join(', ')}`),
        L(`Nilai ${K} = ${lc(c.p, c.q)} pada setiap bucu: 0, ${c.vals.join(', ')}`, `Values of ${K} = ${lc(c.p, c.q)} at each vertex: 0, ${c.vals.join(', ')}`),
        L(`Nilai terbesar ialah ${c.vals[c.best]}, pada bucu ${list[c.best]}`, `The greatest value is ${c.vals[c.best]}, at the vertex ${list[c.best]}`),
        L(`Maka untung maksimum = RM${c.vals[c.best]}`, `Therefore the maximum profit = RM${c.vals[c.best]}`)
      ]
    };
  }

  function K6() {
    let a1;
    let b1;
    let c1;
    let a2;
    let b2;
    let c2;
    let x1;
    let lim1;
    let lim2;
    do {
      a1 = ri(1, 3);
      b1 = ri(2, 4);
      a2 = ri(2, 4);
      b2 = ri(1, 3);
      c1 = ri(8, 20) * 5;
      c2 = ri(8, 20) * 5;
      x1 = ri(3, 12);
      lim1 = (c1 - a1 * x1) / b1;
      lim2 = (c2 - a2 * x1) / b2;
    } while (a1 >= a2 || b1 <= b2 || lim1 < 2 || lim2 < 2 || Math.floor(lim1) === Math.floor(lim2));
    const ans = Math.floor(Math.min(lim1, lim2));
    return {
      id: 'PL-K6', sub: 'pl-app', type: 'num', ans: ans,
      q: L(`${ctx.bm} Kekangannya ialah ${lc(a1, b1)} ${LE} ${c1} dan ${lc(a2, b2)} ${LE} ${c2}. Jika ${x1} unit produk A dihasilkan, cari bilangan maksimum produk B yang boleh dihasilkan.`,
        `${ctx.en} The constraints are ${lc(a1, b1)} ${LE} ${c1} and ${lc(a2, b2)} ${LE} ${c2}. If ${x1} units of product A are produced, find the maximum number of product B that can be produced.`),
      sol: lines(`${a1 === 1 ? '' : a1}(${x1}) + ${b1 === 1 ? '' : b1}${Y} ${LE} ${c1} &nbsp;⟹&nbsp; ${Y} ${LE} ${lim1.toFixed(2)}`,
        `${a2 === 1 ? '' : a2}(${x1}) + ${b2 === 1 ? '' : b2}${Y} ${LE} ${c2} &nbsp;⟹&nbsp; ${Y} ${LE} ${lim2.toFixed(2)}`,
        L(`Kedua-dua kekangan mesti dipatuhi dan ${Y} ialah integer, maka ${Y} maksimum = <b>${ans}</b>`,
          `Both constraints must hold and ${Y} is an integer, so the maximum ${Y} = <b>${ans}</b>`))
    };
  }

  registerTopic('T5B7', {
    subs: {
      'pl-ketaksamaan': L('Membentuk ketaksamaan linear daripada situasi', 'Forming linear inequalities from situations'),
      'pl-rantau': L('Rantau tersaur dan bucunya', 'The feasible region and its vertices'),
      'pl-objektif': L('Fungsi objektif dan nilai optimum', 'Objective function and optimum value'),
      'pl-app': L('Penyelesaian masalah pengaturcaraan linear', 'Problem solving with linear programming')
    },
    errs: {
      'pl-simbol': L('Simbol ketaksamaan tidak sepadan dengan frasa dalam soalan', 'Inequality symbol does not match the phrase in the question'),
      'pl-pekali': L('Pekali x dan y salah atau tertinggal', 'Coefficients of x and y wrong or missing'),
      'pl-semak': L('Titik tidak memuaskan semua ketaksamaan', 'The point does not satisfy all the inequalities'),
      'pl-graf': L('Jenis garis (padu/sempang) atau rantau (atas/bawah) salah', 'Wrong type of line (solid/dashed) or region (above/below)'),
      'pl-bucu': L('Bucu yang dipilih bukan bucu optimum', 'The chosen vertex is not the optimum vertex'),
      'pl-kekangan': L('Satu atau lebih kekangan diabaikan', 'One or more constraints ignored')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();

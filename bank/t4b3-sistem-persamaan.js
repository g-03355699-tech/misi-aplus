'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 4 Bab 3 - Sistem Persamaan (Systems of Equations)
   ===================================================================== */
(function () {
  const X = '<i>x</i>';
  const Y = '<i>y</i>';
  const Z = '<i>z</i>';
  const VARS = ['x', 'y', 'z'];

  /* Ungkapan linear: expr([2,-1,1]) = 2x − y + z */
  function expr(coefs, names) {
    names = names || VARS;
    let out = '';
    coefs.forEach(function (c, i) {
      if (!c) {
        return;
      }
      const a = Math.abs(c);
      const body = (a === 1 ? '' : nf(a)) + '<i>' + names[i] + '</i>';
      out += out ? (c < 0 ? ' − ' : ' + ') + body : (c < 0 ? '−' : '') + body;
    });
    return out || '0';
  }
  function eq(coefs, rhs, names) {
    return expr(coefs, names) + ' = ' + nf(rhs);
  }
  function dot(row, sol) {
    return row[0] * sol[0] + row[1] * sol[1] + row[2] * sol[2];
  }
  /* Paparan sistem tiga persamaan bernombor. */
  function system(rows, rhs) {
    return rows.map(function (r, i) { return eq(r, rhs[i]) + ' &nbsp;…(' + (i + 1) + ')'; }).join('<br>');
  }
  const MATRICES = [
    [[1, 1, 1], [2, -1, 1], [1, 2, -1]],
    [[1, -1, 2], [3, 1, -1], [2, 2, 1]],
    [[2, 1, -1], [1, -1, 1], [1, 2, 3]]
  ];
  function randomSolution() {
    return [nz(-4, 5), nz(-4, 5), nz(-4, 5)];
  }
  /* Hapuskan y daripada baris i dan j; pulangkan persamaan dalam x dan z. */
  function eliminateY(rows, rhs, i, j) {
    const bi = rows[i][1];
    const bj = rows[j][1];
    const g = gcd(bi, bj);
    const p = Math.abs(bj) / g;
    const q = Math.abs(bi) / g;
    const same = bi * bj > 0;
    const s = same ? -1 : 1;
    const part = function (k, n) { return (k === 1 ? '' : k + ' × ') + '(' + (n + 1) + ')'; };
    return {
      label: part(p, i) + (same ? ' − ' : ' + ') + part(q, j),
      a: p * rows[i][0] + s * q * rows[j][0],
      c: p * rows[i][2] + s * q * rows[j][2],
      r: p * rhs[i] + s * q * rhs[j]
    };
  }
  function eq2(e) {
    return eq([e.a, 0, e.c], e.r);
  }

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    const s = randomSolution();
    const rows = [[1, 1, 1], [0, 1, 2], [0, 0, 1]];
    const rhs = rows.map(function (r) { return dot(r, s); });
    return {
      id: 'SP-A1', sub: 'sp-linear3', type: 'num', ans: s[0],
      q: L(`Diberi sistem persamaan linear<br>${system(rows, rhs)}<br>Cari nilai ${X}.`,
        `Given the system of linear equations<br>${system(rows, rhs)}<br>Find the value of ${X}.`),
      sol: lines(L(`Daripada (3): ${Z} = ${nf(s[2])}`, `From (3): ${Z} = ${nf(s[2])}`),
        L(`Ganti dalam (2): ${Y} + 2(${nf(s[2])}) = ${nf(rhs[1])} &nbsp;⟹&nbsp; ${Y} = ${nf(s[1])}`,
          `Substitute into (2): ${Y} + 2(${nf(s[2])}) = ${nf(rhs[1])} &nbsp;⟹&nbsp; ${Y} = ${nf(s[1])}`),
        L(`Ganti dalam (1): ${X} + ${pn(s[1])} + ${pn(s[2])} = ${nf(rhs[0])}`, `Substitute into (1): ${X} + ${pn(s[1])} + ${pn(s[2])} = ${nf(rhs[0])}`),
        `${X} = <b>${nf(s[0])}</b>`)
    };
  }

  function A2() {
    const cases = [
      [L('Tiga satah bersilang pada satu titik sahaja.', 'The three planes intersect at exactly one point.'),
        L('Satu penyelesaian', 'One solution')],
      [L('Tiga satah bersilang pada satu garis lurus.', 'The three planes intersect along a straight line.'),
        L('Penyelesaian tak terhingga', 'Infinitely many solutions')],
      [L('Tiga satah itu tidak mempunyai titik sepunya.', 'The three planes have no common point.'),
        L('Tiada penyelesaian', 'No solution')]
    ];
    const idx = ri(0, 2);
    const extra = L('Tepat dua penyelesaian', 'Exactly two solutions');
    return {
      id: 'SP-A2', sub: 'sp-jenis', type: 'mcq',
      q: L(`Suatu sistem tiga persamaan linear dalam tiga pemboleh ubah diwakili oleh tiga satah. ${cases[idx][0].bm}<br>Berapakah bilangan penyelesaian sistem itu?`,
        `A system of three linear equations in three variables is represented by three planes. ${cases[idx][0].en}<br>How many solutions does the system have?`),
      opts: mcq(cases[idx][1], cases.filter(function (c, i) { return i !== idx; }).map(function (c) { return [c[1], 'sp-jenis']; }).concat([[extra, 'sp-jenis']])),
      sol: lines(L('Setiap penyelesaian ialah titik yang terletak pada ketiga-tiga satah.', 'Each solution is a point that lies on all three planes.'),
        L(`${cases[idx][0].bm} Maka: <b>${cases[idx][1].bm}</b>.`, `${cases[idx][0].en} Therefore: <b>${cases[idx][1].en}</b>.`))
    };
  }

  function A3() {
    let m;
    let p;
    let q;
    do {
      m = pick([2, 3, -2, 1, -1]);
      p = ri(1, 3);
      q = ri(1, 3);
    } while (p + q * m === 0);
    const c = nz(-5, 5);
    const x0 = nz(-4, 5);
    const y0 = m * x0 + c;
    const r = p * x0 + q * y0;
    return {
      id: 'SP-A3', sub: 'sp-hapus', type: 'num', ans: x0,
      q: L(`Selesaikan persamaan serentak<br>${Y} = ${lin(m, c)}<br>${eq([p, q, 0], r)}<br>Nyatakan nilai ${X}.`,
        `Solve the simultaneous equations<br>${Y} = ${lin(m, c)}<br>${eq([p, q, 0], r)}<br>State the value of ${X}.`),
      sol: lines(L('Kaedah penggantian:', 'Substitution method:'),
        `${p === 1 ? '' : p}${X} + ${q === 1 ? '' : q}(${lin(m, c)}) = ${nf(r)}`,
        `${lin(p + q * m, q * c)} = ${nf(r)}`, `${X} = <b>${nf(x0)}</b>`)
    };
  }

  function A4() {
    let s;
    let opts;
    const rows = pick(MATRICES);
    const t = function (v) { return '(' + nf(v[0]) + ', ' + nf(v[1]) + ', ' + nf(v[2]) + ')'; };
    do {
      s = randomSolution();
      opts = [t(s), t([s[0] + 1, s[1] - 1, s[2]]), t([s[0] + 1, s[1], s[2] - 1]), t([s[1], s[0], s[2]])];
    } while (new Set(opts).size < 4);
    const rhs = rows.map(function (r) { return dot(r, s); });
    return {
      id: 'SP-A4', sub: 'sp-linear3', type: 'mcq',
      q: L(`Antara berikut, yang manakah penyelesaian (${X}, ${Y}, ${Z}) bagi sistem persamaan<br>${system(rows, rhs)}`,
        `Which of the following is the solution (${X}, ${Y}, ${Z}) of the system of equations<br>${system(rows, rhs)}`),
      opts: mcq(opts[0], [[opts[1], 'sp-semak'], [opts[2], 'sp-semak'], [opts[3], 'sp-semak']]),
      sol: lines(L('Penyelesaian mesti memuaskan <b>ketiga-tiga</b> persamaan.', 'The solution must satisfy <b>all three</b> equations.'),
        L(`Semak ${opts[0]}:`, `Check ${opts[0]}:`),
        `(1): ${nf(dot(rows[0], s))} ✓ &nbsp;(2): ${nf(dot(rows[1], s))} ✓ &nbsp;(3): ${nf(dot(rows[2], s))} ✓`)
    };
  }

  function A5() {
    const pool = [
      [L('Kaedah penghapusan', 'Elimination method'),
        L('Tambah atau tolak persamaan untuk menghapuskan satu pemboleh ubah', 'Add or subtract equations to eliminate one variable')],
      [L('Kaedah penggantian', 'Substitution method'),
        L('Ungkapkan satu pemboleh ubah dalam sebutan yang lain, kemudian ganti', 'Express one variable in terms of the others, then substitute')],
      [L('Satu penyelesaian', 'One solution'), L('Tiga satah bersilang pada satu titik', 'Three planes intersect at one point')],
      [L('Penyelesaian tak terhingga', 'Infinitely many solutions'), L('Tiga satah bersilang pada satu garis', 'Three planes intersect along a line')],
      [L('Tiada penyelesaian', 'No solution'), L('Tiga satah tiada titik sepunya', 'Three planes have no common point')]
    ];
    return {
      id: 'SP-A5', sub: 'sp-jenis', type: 'match',
      q: L('Padankan setiap istilah dengan penerangannya.', 'Match each term with its description.'),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    const s = randomSolution();
    const S = s[0] + s[1] + s[2];
    const D = s[0] + s[1] - s[2];
    return {
      id: 'SP-A6', sub: 'sp-hapus', type: 'num', ans: s[2],
      q: L(`Diberi<br>${eq([1, 1, 1], S)} &nbsp;…(1)<br>${eq([1, 1, -1], D)} &nbsp;…(2)<br>Cari nilai ${Z}.`,
        `Given<br>${eq([1, 1, 1], S)} &nbsp;…(1)<br>${eq([1, 1, -1], D)} &nbsp;…(2)<br>Find the value of ${Z}.`),
      sol: lines(`(1) − (2): &nbsp;2${Z} = ${nf(S)} − ${pn(D)} = ${nf(S - D)}`, `${Z} = <b>${nf(s[2])}</b>`)
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    const rows = pick(MATRICES);
    const s = randomSolution();
    const rhs = rows.map(function (r) { return dot(r, s); });
    const which = ri(0, 2);
    const e4 = eliminateY(rows, rhs, 0, 1);
    const e5 = eliminateY(rows, rhs, 1, 2);
    return {
      id: 'SP-S1', sub: 'sp-linear3', type: 'num', ans: s[which],
      q: L(`Selesaikan sistem persamaan linear<br>${system(rows, rhs)}<br>Nyatakan nilai <i>${VARS[which]}</i>.`,
        `Solve the system of linear equations<br>${system(rows, rhs)}<br>State the value of <i>${VARS[which]}</i>.`),
      sol: lines(`${e4.label}: &nbsp;${eq2(e4)} &nbsp;…(4)`, `${e5.label}: &nbsp;${eq2(e5)} &nbsp;…(5)`,
        L(`Selesaikan (4) dan (5): ${X} = ${nf(s[0])}, ${Z} = ${nf(s[2])}`, `Solve (4) and (5): ${X} = ${nf(s[0])}, ${Z} = ${nf(s[2])}`),
        L(`Ganti dalam (1): ${Y} = ${nf(s[1])}`, `Substitute into (1): ${Y} = ${nf(s[1])}`),
        `<i>${VARS[which]}</i> = <b>${nf(s[which])}</b>`)
    };
  }

  /* Garis y = mx + c dan lengkung y = x² + bx + d yang bersilang pada x1 < x2 (integer). */
  function lineCurve() {
    let x1;
    let x2;
    do {
      x1 = ri(-4, 3);
      x2 = ri(-2, 5);
    } while (x1 >= x2 || x1 + x2 === 0);
    const m = pick([1, 2, -1, 3]);
    const c = ri(-4, 5);
    const b = m - (x1 + x2);
    const d = c + x1 * x2;
    return { x1: x1, x2: x2, m: m, c: c, b: b, d: d, y1: m * x1 + c, y2: m * x2 + c };
  }

  function S2() {
    const v = lineCurve();
    return {
      id: 'SP-S2', sub: 'sp-serentak', type: 'num', ans: v.x2,
      q: L(`Selesaikan persamaan serentak<br>${Y} = ${lin(v.m, v.c)}<br>${Y} = ${poly([1, v.b, v.d])}<br>Nyatakan nilai ${X} yang <b>lebih besar</b>.`,
        `Solve the simultaneous equations<br>${Y} = ${lin(v.m, v.c)}<br>${Y} = ${poly([1, v.b, v.d])}<br>State the <b>larger</b> value of ${X}.`),
      sol: lines(`${poly([1, v.b, v.d])} = ${lin(v.m, v.c)}`, `${poly([1, v.b - v.m, v.d - v.c])} = 0`,
        `${xm(v.x1)}${xm(v.x2)} = 0`,
        L(`${X} = ${nf(v.x1)} atau ${X} = <b>${nf(v.x2)}</b>`, `${X} = ${nf(v.x1)} or ${X} = <b>${nf(v.x2)}</b>`))
    };
  }

  function S3() {
    let v;
    let opts;
    const pair = function (a, b, c, d) { return '(' + nf(a) + ', ' + nf(b) + '), (' + nf(c) + ', ' + nf(d) + ')'; };
    do {
      v = lineCurve();
      opts = [pair(v.x1, v.y1, v.x2, v.y2), pair(v.x1, v.y2, v.x2, v.y1), pair(-v.x1, v.y1, -v.x2, v.y2), pair(v.x1, -v.y1, v.x2, -v.y2)];
    } while (new Set(opts).size < 4);
    return {
      id: 'SP-S3', sub: 'sp-serentak', type: 'mcq',
      q: L(`Cari titik-titik persilangan (${X}, ${Y}) antara garis lurus ${Y} = ${lin(v.m, v.c)} dengan lengkung ${Y} = ${poly([1, v.b, v.d])}.`,
        `Find the points of intersection (${X}, ${Y}) of the straight line ${Y} = ${lin(v.m, v.c)} and the curve ${Y} = ${poly([1, v.b, v.d])}.`),
      opts: mcq(opts[0], [[opts[1], 'sp-pasang'], [opts[2], 'sp-tanda'], [opts[3], 'sp-tanda']]),
      sol: lines(`${poly([1, v.b, v.d])} = ${lin(v.m, v.c)} &nbsp;⟹&nbsp; ${poly([1, v.b - v.m, v.d - v.c])} = 0`,
        `${xm(v.x1)}${xm(v.x2)} = 0 &nbsp;⟹&nbsp; ${X} = ${nf(v.x1)}, ${nf(v.x2)}`,
        L(`Ganti dalam ${Y} = ${lin(v.m, v.c)}: ${Y} = ${nf(v.y1)}, ${nf(v.y2)}`, `Substitute into ${Y} = ${lin(v.m, v.c)}: ${Y} = ${nf(v.y1)}, ${nf(v.y2)}`),
        `<b>${opts[0]}</b>`)
    };
  }

  function S4() {
    let s;
    do {
      s = [ri(1, 6), ri(2, 9), ri(1, 5)];
    } while (s[0] === s[1] || s[1] === s[2] || s[0] === s[2]);
    const S1v = s[0] + s[1] + s[2];
    const S2v = 2 * s[0] + s[1];
    const S3v = s[0] + 2 * s[2];
    return {
      id: 'SP-S4', sub: 'sp-app', type: 'num', ans: s[0],
      q: L(`Sebatang pen, sebuah buku dan sebatang pembaris berharga RM${S1v}. Dua batang pen dan sebuah buku berharga RM${S2v}. Sebatang pen dan dua batang pembaris berharga RM${S3v}.<br>Cari harga, dalam RM, sebatang pen.`,
        `A pen, a book and a ruler cost RM${S1v}. Two pens and a book cost RM${S2v}. A pen and two rulers cost RM${S3v}.<br>Find the price, in RM, of a pen.`),
      sol: lines(L(`Katakan harga pen = ${X}, buku = ${Y}, pembaris = ${Z}.`, `Let the price of a pen = ${X}, a book = ${Y}, a ruler = ${Z}.`),
        `${eq([1, 1, 1], S1v)} …(1), &nbsp;${eq([2, 1, 0], S2v)} …(2), &nbsp;${eq([1, 0, 2], S3v)} …(3)`,
        L(`Daripada (2): ${Y} = ${S2v} − 2${X}. &nbsp;(1) menjadi ${Z} − ${X} = ${nf(S1v - S2v)} …(4)`,
          `From (2): ${Y} = ${S2v} − 2${X}. &nbsp;(1) becomes ${Z} − ${X} = ${nf(S1v - S2v)} …(4)`),
        L(`Ganti ${Z} = ${X}${sg(S1v - S2v)} dalam (3): 3${X}${sg(2 * (S1v - S2v))} = ${S3v}`, `Substitute ${Z} = ${X}${sg(S1v - S2v)} into (3): 3${X}${sg(2 * (S1v - S2v))} = ${S3v}`),
        `${X} = <b>${s[0]}</b>`)
    };
  }

  function S5() {
    const rows = pick(MATRICES);
    const s = randomSolution();
    const rhs = rows.map(function (r) { return dot(r, s); });
    const e4 = eliminateY(rows, rhs, 0, 1);
    const e5 = eliminateY(rows, rhs, 1, 2);
    return {
      id: 'SP-S5', sub: 'sp-hapus', type: 'order',
      q: L(`Susun langkah untuk menyelesaikan sistem persamaan<br>${system(rows, rhs)}`, `Arrange the steps to solve the system of equations<br>${system(rows, rhs)}`),
      steps: [
        L(`Hapuskan ${Y}: ${e4.label} memberi ${eq2(e4)} …(4)`, `Eliminate ${Y}: ${e4.label} gives ${eq2(e4)} …(4)`),
        L(`Hapuskan ${Y}: ${e5.label} memberi ${eq2(e5)} …(5)`, `Eliminate ${Y}: ${e5.label} gives ${eq2(e5)} …(5)`),
        L(`Selesaikan (4) dan (5): ${X} = ${nf(s[0])}, ${Z} = ${nf(s[2])}`, `Solve (4) and (5): ${X} = ${nf(s[0])}, ${Z} = ${nf(s[2])}`),
        L(`Ganti ${X} dan ${Z} dalam (1): ${Y} = ${nf(s[1])}`, `Substitute ${X} and ${Z} into (1): ${Y} = ${nf(s[1])}`),
        L(`Penyelesaian: ${X} = ${nf(s[0])}, ${Y} = ${nf(s[1])}, ${Z} = ${nf(s[2])}`, `Solution: ${X} = ${nf(s[0])}, ${Y} = ${nf(s[1])}, ${Z} = ${nf(s[2])}`)
      ]
    };
  }

  function S6() {
    let r1;
    let r2;
    do {
      r1 = ri(2, 7);
      r2 = ri(-6, -1);
    } while (r1 + r2 === 0);
    const k = r1 + r2;
    const p = -r1 * r2;
    return {
      id: 'SP-S6', sub: 'sp-serentak', type: 'num', ans: r1,
      q: L(`Selesaikan persamaan serentak<br>${X} − ${Y} = ${nf(k)}<br>${X}${Y} = ${p}<br>Nyatakan nilai ${X} yang <b>positif</b>.`,
        `Solve the simultaneous equations<br>${X} − ${Y} = ${nf(k)}<br>${X}${Y} = ${p}<br>State the <b>positive</b> value of ${X}.`),
      sol: lines(`${Y} = ${lin(1, -k)}`, `${X}(${lin(1, -k)}) = ${p}`, `${poly([1, -k, -p])} = 0`,
        `${xm(r1)}${xm(r2)} = 0`,
        L(`${X} = <b>${r1}</b> atau ${X} = ${nf(r2)}`, `${X} = <b>${r1}</b> or ${X} = ${nf(r2)}`))
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function K1() {
    const w = ri(3, 9);
    const l = w + ri(1, 8);
    const perimeter = 2 * (l + w);
    const area = l * w;
    return {
      id: 'SP-K1', sub: 'sp-app', type: 'num', ans: l,
      q: L(`Sebuah taman berbentuk segi empat tepat mempunyai perimeter ${perimeter} m dan luas ${area} m<sup>2</sup>. Cari panjang taman itu, dalam m. (Panjang lebih besar daripada lebar.)`,
        `A rectangular garden has a perimeter of ${perimeter} m and an area of ${area} m<sup>2</sup>. Find the length of the garden, in m. (The length is greater than the width.)`),
      sol: lines(L(`Katakan panjang = ${X}, lebar = ${Y}.`, `Let the length = ${X}, the width = ${Y}.`),
        `2${X} + 2${Y} = ${perimeter} &nbsp;⟹&nbsp; ${Y} = ${l + w} − ${X}`,
        `${X}(${l + w} − ${X}) = ${area} &nbsp;⟹&nbsp; ${poly([1, -(l + w), area])} = 0`,
        `${xm(l)}${xm(w)} = 0`,
        L(`Panjang lebih besar, maka ${X} = <b>${l}</b>`, `The length is greater, so ${X} = <b>${l}</b>`))
    };
  }

  function K2() {
    const x0 = ri(10, 40);
    const z0 = ri(5, 15);
    const total = x0 + 3 * z0;
    const money = 10 * x0 + 14 * z0;
    return {
      id: 'SP-K2', sub: 'sp-app', type: 'num', ans: x0,
      q: L(`Sebuah pawagam menjual tiket dewasa RM10, tiket kanak-kanak RM5 dan tiket warga emas RM4. Sebanyak ${total} keping tiket dijual dengan kutipan RM${money}. Bilangan tiket kanak-kanak ialah dua kali bilangan tiket warga emas.<br>Cari bilangan tiket dewasa yang dijual.`,
        `A cinema sells adult tickets at RM10, child tickets at RM5 and senior citizen tickets at RM4. A total of ${total} tickets are sold with takings of RM${money}. The number of child tickets is twice the number of senior citizen tickets.<br>Find the number of adult tickets sold.`),
      sol: lines(L(`Katakan dewasa = ${X}, kanak-kanak = ${Y}, warga emas = ${Z}.`, `Let adults = ${X}, children = ${Y}, senior citizens = ${Z}.`),
        `${eq([1, 1, 1], total)} …(1), &nbsp;${eq([10, 5, 4], money)} …(2), &nbsp;${Y} = 2${Z} …(3)`,
        L(`Ganti (3): ${X} + 3${Z} = ${total} …(4), &nbsp;10${X} + 14${Z} = ${money} …(5)`, `Substitute (3): ${X} + 3${Z} = ${total} …(4), &nbsp;10${X} + 14${Z} = ${money} …(5)`),
        `10 × (4) − (5): &nbsp;16${Z} = ${10 * total - money} &nbsp;⟹&nbsp; ${Z} = ${z0}`,
        `${X} = ${total} − 3(${z0}) = <b>${x0}</b>`)
    };
  }

  function K3() {
    const v = pick([[3, 4, 25], [-3, 4, 25], [3, -4, 25], [0, 5, 25], [6, 8, 100], [-6, 8, 100], [5, 12, 169], [-5, 12, 169], [-3, -4, 25]]);
    const a = v[0];
    const b = v[1];
    const pair = function (p, q, r, t) { return '(' + nf(p) + ', ' + nf(q) + '), (' + nf(r) + ', ' + nf(t) + ')'; };
    const s = a + b;
    return {
      id: 'SP-K3', sub: 'sp-serentak', type: 'mcq',
      q: L(`Selesaikan persamaan serentak<br>${X} + ${Y} = ${nf(s)}<br>${xp(2)} + ${xp(2, 'y')} = ${v[2]}<br>Nyatakan semua penyelesaian (${X}, ${Y}).`,
        `Solve the simultaneous equations<br>${X} + ${Y} = ${nf(s)}<br>${xp(2)} + ${xp(2, 'y')} = ${v[2]}<br>State all the solutions (${X}, ${Y}).`),
      opts: mcq(pair(a, b, b, a), [
        [pair(-a, -b, -b, -a), 'sp-tanda'],
        [pair(a, -b, b, -a), 'sp-tanda'],
        ['(' + nf(a) + ', ' + nf(b) + ')', 'sp-separuh']
      ]),
      sol: lines(`${Y} = ${nf(s)} − ${X}`, `${xp(2)} + (${nf(s)} − ${X})<sup>2</sup> = ${v[2]}`,
        `${poly([2, -2 * s, s * s - v[2]])} = 0 &nbsp;⟹&nbsp; ${poly([1, -s, (s * s - v[2]) / 2])} = 0`,
        `${xm(a)}${xm(b)} = 0 &nbsp;⟹&nbsp; ${X} = ${nf(a)}, ${nf(b)}`,
        `<b>${pair(a, b, b, a)}</b>`)
    };
  }

  function K4() {
    let x0;
    let y0;
    let a;
    do {
      x0 = nz(-5, 7);
      y0 = nz(-4, 4);
      a = x0 - 2 * y0;
    } while (a === 0 || x0 + 2 * y0 === 0);
    const sum = x0 + 2 * y0;
    const b = a * sum;
    return {
      id: 'SP-K4', sub: 'sp-serentak', type: 'num', ans: x0,
      q: L(`Diberi ${X} − 2${Y} = ${nf(a)} dan ${xp(2)} − 4${xp(2, 'y')} = ${nf(b)}. Cari nilai ${X}.`,
        `Given ${X} − 2${Y} = ${nf(a)} and ${xp(2)} − 4${xp(2, 'y')} = ${nf(b)}. Find the value of ${X}.`),
      sol: lines(`${xp(2)} − 4${xp(2, 'y')} = (${X} − 2${Y})(${X} + 2${Y})`,
        `${nf(b)} = ${pn(a)}(${X} + 2${Y}) &nbsp;⟹&nbsp; ${X} + 2${Y} = ${nf(sum)}`,
        L(`Tambah dengan ${X} − 2${Y} = ${nf(a)}: &nbsp;2${X} = ${nf(a + sum)}`, `Add to ${X} − 2${Y} = ${nf(a)}: &nbsp;2${X} = ${nf(a + sum)}`),
        `${X} = <b>${nf(x0)}</b>`)
    };
  }

  function K5() {
    let r1;
    let r2;
    do {
      r1 = ri(1, 5);
      r2 = ri(2, 7);
    } while (r1 >= r2);
    const k = r1 + r2;
    const p = r1 * r2;
    return {
      id: 'SP-K5', sub: 'sp-serentak', type: 'order',
      q: L(`Susun langkah untuk menyelesaikan persamaan serentak<br>2${X} + ${Y} = ${k}<br>${xp(2)} + ${X}${Y} = ${p}`,
        `Arrange the steps to solve the simultaneous equations<br>2${X} + ${Y} = ${k}<br>${xp(2)} + ${X}${Y} = ${p}`),
      steps: [
        `${Y} = ${k} − 2${X}`,
        `${xp(2)} + ${X}(${k} − 2${X}) = ${p}`,
        `${poly([1, -k, p])} = 0`,
        `${xm(r1)}${xm(r2)} = 0`,
        L(`${X} = ${r1} atau ${X} = ${r2}`, `${X} = ${r1} or ${X} = ${r2}`),
        L(`${Y} = ${nf(k - 2 * r1)} atau ${Y} = ${nf(k - 2 * r2)}`, `${Y} = ${nf(k - 2 * r1)} or ${Y} = ${nf(k - 2 * r2)}`)
      ]
    };
  }

  function K6() {
    const y0 = ri(1, 8);
    const d = ri(1, 6);
    const x0 = y0 + d;
    const Q = x0 * x0 + y0 * y0;
    return {
      id: 'SP-K6', sub: 'sp-app', type: 'num', ans: x0,
      q: L(`Beza antara dua nombor positif ialah ${d} dan hasil tambah kuasa dua kedua-dua nombor itu ialah ${Q}. Cari nombor yang lebih besar.`,
        `The difference between two positive numbers is ${d} and the sum of their squares is ${Q}. Find the larger number.`),
      sol: lines(L(`Katakan nombor itu ${X} dan ${Y}, dengan ${X} > ${Y}.`, `Let the numbers be ${X} and ${Y}, with ${X} > ${Y}.`),
        `${X} − ${Y} = ${d} &nbsp;⟹&nbsp; ${Y} = ${X} − ${d}`,
        `${xp(2)} + (${X} − ${d})<sup>2</sup> = ${Q} &nbsp;⟹&nbsp; ${poly([2, -2 * d, d * d - Q])} = 0`,
        `${poly([1, -d, (d * d - Q) / 2])} = 0 &nbsp;⟹&nbsp; ${xm(x0)}${xm(-y0)} = 0`,
        L(`${X} > 0, maka ${X} = <b>${x0}</b>`, `${X} > 0, so ${X} = <b>${x0}</b>`))
    };
  }

  registerTopic('T4B3', {
    subs: {
      'sp-linear3': L('Sistem persamaan linear dalam tiga pemboleh ubah', 'Systems of linear equations in three variables'),
      'sp-hapus': L('Kaedah penghapusan dan penggantian', 'Elimination and substitution methods'),
      'sp-jenis': L('Jenis penyelesaian sistem persamaan', 'Types of solutions of a system'),
      'sp-serentak': L('Persamaan serentak: satu linear dan satu tak linear', 'Simultaneous equations: one linear and one non-linear'),
      'sp-app': L('Penyelesaian masalah sistem persamaan', 'Problem solving with systems of equations')
    },
    errs: {
      'sp-jenis': L('Tafsiran geometri bagi bilangan penyelesaian salah', 'Wrong geometric interpretation of the number of solutions'),
      'sp-semak': L('Jawapan tidak memuaskan ketiga-tiga persamaan', 'Answer does not satisfy all three equations'),
      'sp-pasang': L('Nilai x dan y dipasangkan dengan salah', 'Values of x and y paired wrongly'),
      'sp-tanda': L('Kesilapan tanda (+/−) pada penyelesaian', 'Sign error (+/−) in the solutions'),
      'sp-separuh': L('Hanya satu penyelesaian diberi', 'Only one solution given')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();

'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 4 Bab 9 - Penyelesaian Segi Tiga (Solution of Triangles)
   Jawapan berangka memerlukan kalkulator; toleransi kecil dibenarkan bagi pembundaran.
   ===================================================================== */
(function () {
  const COS = '§c';
  const ANG = '∠';
  const HALF = fr(1, 2);
  const TOL_LEN = 0.05;
  const TOL_ANG = 0.15;
  const rad = function (d) { return d * Math.PI / 180; };
  const deg = function (r) { return r * 180 / Math.PI; };
  const d2 = function (x) { return (Math.round(x * 100) / 100).toFixed(2); };
  const d4 = function (x) { return (Math.round(x * 10000) / 10000).toFixed(4); };
  const r2 = function (x) { return Math.round(x * 100) / 100; };
  const it = function (s) { return '<i>' + s + '</i>'; };
  const TRI = 'segi tiga ' + it('ABC');
  const TRI_EN = 'triangle ' + it('ABC');

  function names(s, lang) {
    return s.replace(/§c/g, lang === 'bm' ? 'kos' : 'cos');
  }
  function LT(bm, en) {
    return L(names(bm, 'bm'), names(en === undefined ? bm : en, 'en'));
  }

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    let A;
    let B;
    do {
      A = ri(6, 16) * 5;
      B = ri(6, 16) * 5;
    } while (A + B > 160 || A === B);
    const b = ri(5, 15);
    const ans = b * Math.sin(rad(A)) / Math.sin(rad(B));
    return {
      id: 'SG-A1', sub: 'sg-sinus', type: 'num', ans: r2(ans), tol: TOL_LEN,
      q: L(`Dalam ${TRI}, ${ANG}${it('A')} = ${A}°, ${ANG}${it('B')} = ${B}° dan ${it('AC')} = ${b} cm. Cari panjang ${it('BC')}, dalam cm, betul kepada 2 tempat perpuluhan.`,
        `In ${TRI_EN}, ${ANG}${it('A')} = ${A}°, ${ANG}${it('B')} = ${B}° and ${it('AC')} = ${b} cm. Find the length of ${it('BC')}, in cm, correct to 2 decimal places.`),
      sol: lines(L('Petua sinus:', 'Sine rule:'), `${fr(it('BC'), 'sin ' + it('A'))} = ${fr(it('AC'), 'sin ' + it('B'))}`,
        `${it('BC')} = ${fr(b + ' sin ' + A + '°', 'sin ' + B + '°')}`, `= <b>${d2(ans)} cm</b>`)
    };
  }

  function A2() {
    const cases = [
      [L('dua sisi dan sudut kandung diberi, dan sisi ketiga hendak dicari', 'two sides and the included angle are given, and the third side is required'), 1],
      [L('ketiga-tiga sisi diberi, dan satu sudut hendak dicari', 'all three sides are given, and an angle is required'), 1],
      [L('dua sudut dan satu sisi diberi, dan satu sisi lain hendak dicari', 'two angles and one side are given, and another side is required'), 0],
      [L('dua sisi dan sudut kandung diberi, dan luas hendak dicari', 'two sides and the included angle are given, and the area is required'), 2]
    ];
    const opts = [
      L('Petua sinus', 'Sine rule'), L('Petua kosinus', 'Cosine rule'),
      LT(`Luas = ${HALF}${it('ab')} sin ${it('C')}`, `Area = ${HALF}${it('ab')} sin ${it('C')}`),
      L('Teorem Pythagoras', "Pythagoras' theorem")
    ];
    const v = pick(cases);
    return {
      id: 'SG-A2', sub: 'sg-kosinus', type: 'mcq',
      q: L(`Bagi suatu segi tiga yang bukan bersudut tegak, ${v[0].bm}. Rumus manakah yang paling sesuai digunakan terus?`,
        `For a triangle that is not right-angled, ${v[0].en}. Which formula is the most suitable to use directly?`),
      opts: mcq(opts[v[1]], opts.filter(function (o, i) { return i !== v[1]; }).map(function (o) { return [o, 'sg-pilih']; })),
      sol: lines(L('Petua sinus: apabila sepasang sisi dan sudut bertentangan diketahui.', 'Sine rule: when a side and its opposite angle are known as a pair.'),
        L('Petua kosinus: dua sisi dengan sudut kandung, atau tiga sisi.', 'Cosine rule: two sides with the included angle, or three sides.'),
        L(`Jawapan: <b>${opts[v[1]].bm}</b>`, `Answer: <b>${opts[v[1]].en}</b>`))
    };
  }

  function A3() {
    const b = ri(5, 12);
    const c = ri(5, 12);
    const A = pick([30, 40, 50, 60, 70, 110, 120, 135]);
    const ans = 0.5 * b * c * Math.sin(rad(A));
    return {
      id: 'SG-A3', sub: 'sg-luas', type: 'num', ans: r2(ans), tol: 0.1,
      q: L(`Dalam ${TRI}, ${it('AB')} = ${c} cm, ${it('AC')} = ${b} cm dan ${ANG}${it('BAC')} = ${A}°. Cari luas segi tiga itu, dalam cm<sup>2</sup>, betul kepada 2 tempat perpuluhan.`,
        `In ${TRI_EN}, ${it('AB')} = ${c} cm, ${it('AC')} = ${b} cm and ${ANG}${it('BAC')} = ${A}°. Find the area of the triangle, in cm<sup>2</sup>, correct to 2 decimal places.`),
      sol: lines(L(`Luas = ${HALF} × ${it('AB')} × ${it('AC')} × sin ${ANG}${it('BAC')}`, `Area = ${HALF} × ${it('AB')} × ${it('AC')} × sin ${ANG}${it('BAC')}`),
        `= ${HALF}(${c})(${b}) sin ${A}°`, `= <b>${d2(ans)} cm<sup>2</sup></b>`)
    };
  }

  /* Tigaan dengan sudut kandung 60° atau 120° yang memberi sisi ketiga integer. */
  const NICE = [[3, 8, 60, 7], [5, 8, 60, 7], [7, 15, 60, 13], [8, 15, 60, 13], [5, 21, 60, 19], [16, 21, 60, 19],
    [3, 5, 120, 7], [7, 8, 120, 13], [5, 16, 120, 19]];

  function A4() {
    const v = pick(NICE);
    const b = v[0];
    const c = v[1];
    const A = v[2];
    const cosText = A === 60 ? HALF : '−' + HALF;
    return {
      id: 'SG-A4', sub: 'sg-kosinus', type: 'num', ans: v[3], tol: TOL_LEN,
      q: L(`Dalam ${TRI}, ${it('AB')} = ${c} cm, ${it('AC')} = ${b} cm dan ${ANG}${it('BAC')} = ${A}°. Cari panjang ${it('BC')}, dalam cm.`,
        `In ${TRI_EN}, ${it('AB')} = ${c} cm, ${it('AC')} = ${b} cm and ${ANG}${it('BAC')} = ${A}°. Find the length of ${it('BC')}, in cm.`),
      sol: lines(LT(`Petua kosinus: ${it('BC')}<sup>2</sup> = ${it('AB')}<sup>2</sup> + ${it('AC')}<sup>2</sup> − 2(${it('AB')})(${it('AC')}) ${COS} ${ANG}${it('BAC')}`,
        `Cosine rule: ${it('BC')}<sup>2</sup> = ${it('AB')}<sup>2</sup> + ${it('AC')}<sup>2</sup> − 2(${it('AB')})(${it('AC')}) ${COS} ${ANG}${it('BAC')}`),
        LT(`= ${c}<sup>2</sup> + ${b}<sup>2</sup> − 2(${c})(${b}) ${COS} ${A}°`),
        `= ${c * c} + ${b * b} − ${2 * b * c}(${cosText}) = ${v[3] * v[3]}`,
        `${it('BC')} = <b>${v[3]} cm</b>`)
    };
  }

  function A5() {
    const a = it('a');
    const b = it('b');
    const c = it('c');
    const s = it('s');
    const pool = [
      [L('Petua sinus', 'Sine rule'), LT(`${fr(a, 'sin ' + it('A'))} = ${fr(b, 'sin ' + it('B'))}`)],
      [L('Petua kosinus', 'Cosine rule'), LT(`${a}<sup>2</sup> = ${b}<sup>2</sup> + ${c}<sup>2</sup> − 2${b}${c} ${COS} ${it('A')}`)],
      [L('Luas segi tiga (dua sisi dan sudut kandung)', 'Area of a triangle (two sides and the included angle)'), LT(`${HALF}${a}${b} sin ${it('C')}`)],
      [L('Rumus Heron', "Heron's formula"), LT(sqrtH(`${s}(${s} − ${a})(${s} − ${b})(${s} − ${c})`))],
      [L(`Nilai ${s} dalam rumus Heron`, `The value of ${s} in Heron's formula`), LT(fr(`${a} + ${b} + ${c}`, 2))]
    ];
    return {
      id: 'SG-A5', sub: 'sg-luas', type: 'match',
      q: L('Padankan setiap perkara dengan rumusnya.', 'Match each item with its formula.'),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    const A = ri(8, 16) * 5;
    const a = ri(9, 15);
    const b = ri(4, a - 2);
    const ans = deg(Math.asin(b * Math.sin(rad(A)) / a));
    return {
      id: 'SG-A6', sub: 'sg-sinus', type: 'num', ans: r2(ans), tol: TOL_ANG,
      q: L(`Dalam ${TRI}, ${ANG}${it('A')} = ${A}°, ${it('BC')} = ${a} cm dan ${it('AC')} = ${b} cm. Cari ${ANG}${it('B')}, dalam darjah, betul kepada 2 tempat perpuluhan.`,
        `In ${TRI_EN}, ${ANG}${it('A')} = ${A}°, ${it('BC')} = ${a} cm and ${it('AC')} = ${b} cm. Find ${ANG}${it('B')}, in degrees, correct to 2 decimal places.`),
      sol: lines(`${fr('sin ' + it('B'), it('AC'))} = ${fr('sin ' + it('A'), it('BC'))}`,
        `sin ${it('B')} = ${fr(b + ' sin ' + A + '°', a)} = ${d4(b * Math.sin(rad(A)) / a)}`,
        L(`${it('AC')} &lt; ${it('BC')}, maka ${ANG}${it('B')} ialah sudut tirus: ${ANG}${it('B')} = <b>${d2(ans)}°</b>`,
          `${it('AC')} &lt; ${it('BC')}, so ${ANG}${it('B')} is acute: ${ANG}${it('B')} = <b>${d2(ans)}°</b>`))
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    const v = pick([[5, 6, 7], [4, 5, 6], [7, 8, 9], [6, 7, 10], [5, 7, 10], [6, 8, 11], [7, 9, 12], [5, 8, 11]]);
    const p = v[0];
    const q = v[1];
    const r = v[2];
    const cosv = (p * p + q * q - r * r) / (2 * p * q);
    const ans = deg(Math.acos(cosv));
    return {
      id: 'SG-S1', sub: 'sg-kosinus', type: 'num', ans: r2(ans), tol: TOL_ANG,
      q: L(`Sebuah segi tiga mempunyai sisi ${p} cm, ${q} cm dan ${r} cm. Cari sudut terbesar segi tiga itu, dalam darjah, betul kepada 2 tempat perpuluhan.`,
        `A triangle has sides of ${p} cm, ${q} cm and ${r} cm. Find the largest angle of the triangle, in degrees, correct to 2 decimal places.`),
      sol: lines(L(`Sudut terbesar, ${it('θ')}, bertentangan dengan sisi terpanjang (${r} cm).`, `The largest angle, ${it('θ')}, is opposite the longest side (${r} cm).`),
        LT(`${COS} ${it('θ')} = ${fr(p + '<sup>2</sup> + ' + q + '<sup>2</sup> − ' + r + '<sup>2</sup>', '2(' + p + ')(' + q + ')')} = ${d4(cosv)}`),
        `${it('θ')} = <b>${d2(ans)}°</b>`)
    };
  }

  function S2() {
    const b = pick([10, 12, 16]);
    const kind = ri(0, 3);
    const a = [b / 2 - ri(1, 3), b / 2, b / 2 + ri(1, b / 2 - 1), b + ri(1, 4)][kind];
    const count = [0, 1, 2, 1][kind];
    const why = [
      L(`${it('BC')} &lt; ${it('AC')} sin ${it('A')} (${a} &lt; ${b / 2}): sisi ${it('BC')} terlalu pendek untuk membentuk segi tiga.`,
        `${it('BC')} &lt; ${it('AC')} sin ${it('A')} (${a} &lt; ${b / 2}): side ${it('BC')} is too short to form a triangle.`),
      L(`${it('BC')} = ${it('AC')} sin ${it('A')} = ${b / 2}: tepat satu segi tiga bersudut tegak.`, `${it('BC')} = ${it('AC')} sin ${it('A')} = ${b / 2}: exactly one right-angled triangle.`),
      L(`${it('AC')} sin ${it('A')} &lt; ${it('BC')} &lt; ${it('AC')} (${b / 2} &lt; ${a} &lt; ${b}): kes berambiguiti, dua segi tiga.`,
        `${it('AC')} sin ${it('A')} &lt; ${it('BC')} &lt; ${it('AC')} (${b / 2} &lt; ${a} &lt; ${b}): the ambiguous case, two triangles.`),
      L(`${it('BC')} ≥ ${it('AC')} (${a} ≥ ${b}): hanya satu segi tiga.`, `${it('BC')} ≥ ${it('AC')} (${a} ≥ ${b}): only one triangle.`)
    ][kind];
    return {
      id: 'SG-S2', sub: 'sg-kes', type: 'mcq',
      q: L(`Diberi ${ANG}${it('A')} = 30°, ${it('AC')} = ${b} cm dan ${it('BC')} = ${a} cm. Berapakah bilangan ${TRI} berlainan yang boleh dibina?`,
        `Given ${ANG}${it('A')} = 30°, ${it('AC')} = ${b} cm and ${it('BC')} = ${a} cm. How many different triangles ${it('ABC')} can be constructed?`),
      opts: mcq(String(count), ['0', '1', '2', '3'].filter(function (o) { return o !== String(count); }).map(function (o) { return [o, 'sg-kes']; })),
      sol: lines(`${it('AC')} sin ${it('A')} = ${b} sin 30° = ${b / 2}`, why, L(`Bilangan segi tiga = <b>${count}</b>`, `Number of triangles = <b>${count}</b>`))
    };
  }

  const AMBIG = [[6, 10], [7, 10], [8, 12], [9, 14], [7, 12], [8, 14], [6, 11], [9, 16]];

  function S3() {
    const v = pick(AMBIG);
    const a = v[0];
    const b = v[1];
    const acute = deg(Math.asin(b * 0.5 / a));
    const ans = 180 - acute;
    return {
      id: 'SG-S3', sub: 'sg-kes', type: 'num', ans: r2(ans), tol: TOL_ANG,
      q: L(`Dalam ${TRI}, ${ANG}${it('A')} = 30°, ${it('BC')} = ${a} cm dan ${it('AC')} = ${b} cm. Diberi ${ANG}${it('B')} ialah sudut cakah. Cari ${ANG}${it('B')}, dalam darjah, betul kepada 2 tempat perpuluhan.`,
        `In ${TRI_EN}, ${ANG}${it('A')} = 30°, ${it('BC')} = ${a} cm and ${it('AC')} = ${b} cm. Given that ${ANG}${it('B')} is an obtuse angle. Find ${ANG}${it('B')}, in degrees, correct to 2 decimal places.`),
      sol: lines(`sin ${it('B')} = ${fr(b + ' sin 30°', a)} = ${d4(b * 0.5 / a)}`,
        L(`Sudut rujukan = ${d2(acute)}°`, `Reference angle = ${d2(acute)}°`),
        L(`${ANG}${it('B')} cakah: 180° − ${d2(acute)}° = <b>${d2(ans)}°</b>`, `${ANG}${it('B')} is obtuse: 180° − ${d2(acute)}° = <b>${d2(ans)}°</b>`))
    };
  }

  function S4() {
    const v = pick([[3, 4, 5, 6], [5, 5, 6, 12], [5, 5, 8, 12], [6, 8, 10, 24], [5, 12, 13, 30], [13, 14, 15, 84], [7, 15, 20, 42],
      [9, 10, 17, 36], [10, 13, 13, 60], [4, 13, 15, 24], [13, 13, 24, 60]]);
    const s = (v[0] + v[1] + v[2]) / 2;
    return {
      id: 'SG-S4', sub: 'sg-luas', type: 'num', ans: v[3], tol: TOL_LEN,
      q: L(`Sebuah segi tiga mempunyai sisi ${v[0]} cm, ${v[1]} cm dan ${v[2]} cm. Dengan menggunakan rumus Heron, cari luas segi tiga itu, dalam cm<sup>2</sup>.`,
        `A triangle has sides of ${v[0]} cm, ${v[1]} cm and ${v[2]} cm. Using Heron's formula, find the area of the triangle, in cm<sup>2</sup>.`),
      sol: lines(`${it('s')} = ${fr(v[0] + ' + ' + v[1] + ' + ' + v[2], 2)} = ${s}`,
        L(`Luas = ${sqrtH(s + '(' + s + ' − ' + v[0] + ')(' + s + ' − ' + v[1] + ')(' + s + ' − ' + v[2] + ')')}`,
          `Area = ${sqrtH(s + '(' + s + ' − ' + v[0] + ')(' + s + ' − ' + v[1] + ')(' + s + ' − ' + v[2] + ')')}`),
        `= ${sqrtH(s * (s - v[0]) * (s - v[1]) * (s - v[2]))} = <b>${v[3]} cm<sup>2</sup></b>`)
    };
  }

  function S5() {
    const b = ri(5, 11);
    const c = ri(6, 12);
    const A = pick([35, 40, 50, 55, 65, 70, 100, 110, 130]);
    const cosv = Math.cos(rad(A));
    const sq = b * b + c * c - 2 * b * c * cosv;
    return {
      id: 'SG-S5', sub: 'sg-kosinus', type: 'order',
      q: L(`Dalam ${TRI}, ${it('AB')} = ${c} cm, ${it('AC')} = ${b} cm dan ${ANG}${it('BAC')} = ${A}°.<br>Susun langkah untuk mencari panjang ${it('BC')}.`,
        `In ${TRI_EN}, ${it('AB')} = ${c} cm, ${it('AC')} = ${b} cm and ${ANG}${it('BAC')} = ${A}°.<br>Arrange the steps to find the length of ${it('BC')}.`),
      steps: [
        LT(`${it('BC')}<sup>2</sup> = ${it('AB')}<sup>2</sup> + ${it('AC')}<sup>2</sup> − 2(${it('AB')})(${it('AC')}) ${COS} ${ANG}${it('BAC')}`),
        LT(`${it('BC')}<sup>2</sup> = ${c}<sup>2</sup> + ${b}<sup>2</sup> − 2(${c})(${b}) ${COS} ${A}°`),
        `${it('BC')}<sup>2</sup> = ${c * c + b * b} − ${2 * b * c}(${d4(cosv).replace('-', '−')})`,
        `${it('BC')}<sup>2</sup> = ${d2(sq)}`,
        `${it('BC')} = ${d2(Math.sqrt(sq))} cm`
      ]
    };
  }

  function S6() {
    let A;
    let B;
    do {
      A = ri(6, 14) * 5;
      B = ri(6, 14) * 5;
    } while (A + B > 150);
    const C = 180 - A - B;
    const c = ri(6, 15);
    const ans = c * Math.sin(rad(A)) / Math.sin(rad(C));
    return {
      id: 'SG-S6', sub: 'sg-sinus', type: 'num', ans: r2(ans), tol: TOL_LEN,
      q: L(`Dalam ${TRI}, ${ANG}${it('A')} = ${A}°, ${ANG}${it('B')} = ${B}° dan ${it('AB')} = ${c} cm. Cari panjang ${it('BC')}, dalam cm, betul kepada 2 tempat perpuluhan.`,
        `In ${TRI_EN}, ${ANG}${it('A')} = ${A}°, ${ANG}${it('B')} = ${B}° and ${it('AB')} = ${c} cm. Find the length of ${it('BC')}, in cm, correct to 2 decimal places.`),
      sol: lines(`${ANG}${it('C')} = 180° − ${A}° − ${B}° = ${C}°`,
        `${fr(it('BC'), 'sin ' + it('A'))} = ${fr(it('AB'), 'sin ' + it('C'))}`,
        `${it('BC')} = ${fr(c + ' sin ' + A + '°', 'sin ' + C + '°')} = <b>${d2(ans)} cm</b>`)
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function K1() {
    const u = pick([12, 15, 18, 20]);
    const v = pick([10, 14, 16, 24]);
    const t = ri(2, 3);
    const A = pick([40, 50, 60, 70, 100, 110, 120]);
    const p = u * t;
    const q = v * t;
    const sq = p * p + q * q - 2 * p * q * Math.cos(rad(A));
    const ans = Math.sqrt(sq);
    return {
      id: 'SG-K1', sub: 'sg-app', type: 'num', ans: r2(ans), tol: 0.1,
      q: L(`Dua buah kapal bertolak serentak dari pelabuhan yang sama. Kapal ${it('P')} belayar dengan laju ${u} km j<sup>−1</sup> dan kapal ${it('Q')} dengan laju ${v} km j<sup>−1</sup>. Sudut di antara arah pelayaran mereka ialah ${A}°.<br>Cari jarak di antara dua kapal itu, dalam km, selepas ${t} jam, betul kepada 2 tempat perpuluhan.`,
        `Two ships leave the same port at the same time. Ship ${it('P')} sails at ${u} km h<sup>−1</sup> and ship ${it('Q')} at ${v} km h<sup>−1</sup>. The angle between their directions is ${A}°.<br>Find the distance between the two ships, in km, after ${t} hours, correct to 2 decimal places.`),
      sol: lines(L(`Jarak dilalui: ${it('P')} = ${u} × ${t} = ${p} km, ${it('Q')} = ${v} × ${t} = ${q} km`, `Distances travelled: ${it('P')} = ${u} × ${t} = ${p} km, ${it('Q')} = ${v} × ${t} = ${q} km`),
        LT(`${it('PQ')}<sup>2</sup> = ${p}<sup>2</sup> + ${q}<sup>2</sup> − 2(${p})(${q}) ${COS} ${A}° = ${d2(sq)}`),
        `${it('PQ')} = <b>${d2(ans)} km</b>`)
    };
  }

  function K2() {
    const a = ri(6, 12);
    const c = ri(6, 12);
    const B = pick([110, 120, 130, 135, 140, 150]);
    const area = r2(0.5 * a * c * Math.sin(rad(B)));
    const sinv = 2 * area / (a * c);
    const acute = deg(Math.asin(Math.min(1, sinv)));
    return {
      id: 'SG-K2', sub: 'sg-luas', type: 'num', ans: B, tol: 0.3,
      q: L(`Luas ${TRI} ialah ${d2(area)} cm<sup>2</sup>. Diberi ${it('AB')} = ${c} cm, ${it('BC')} = ${a} cm dan ${ANG}${it('ABC')} ialah sudut cakah. Cari ${ANG}${it('ABC')}, dalam darjah, betul kepada integer terdekat.`,
        `The area of ${TRI_EN} is ${d2(area)} cm<sup>2</sup>. Given ${it('AB')} = ${c} cm, ${it('BC')} = ${a} cm and ${ANG}${it('ABC')} is an obtuse angle. Find ${ANG}${it('ABC')}, in degrees, correct to the nearest integer.`),
      sol: lines(`${HALF}(${c})(${a}) sin ${ANG}${it('ABC')} = ${d2(area)}`,
        `sin ${ANG}${it('ABC')} = ${fr('2(' + d2(area) + ')', c * a)} = ${d4(sinv)}`,
        L(`Sudut rujukan = ${d2(acute)}°`, `Reference angle = ${d2(acute)}°`),
        L(`Sudut cakah: 180° − ${d2(acute)}° ≈ <b>${B}°</b>`, `Obtuse angle: 180° − ${d2(acute)}° ≈ <b>${B}°</b>`))
    };
  }

  function K3() {
    const v = pick(AMBIG);
    const a = v[0];
    const b = v[1];
    const b1 = deg(Math.asin(b * 0.5 / a));
    const b2 = 180 - b1;
    const c1 = 150 - b1;
    const c2 = 150 - b2;
    const both = function (x, y) { return L(d2(x) + '° dan ' + d2(y) + '°', d2(x) + '° and ' + d2(y) + '°'); };
    return {
      id: 'SG-K3', sub: 'sg-kes', type: 'mcq',
      q: L(`Dalam ${TRI}, ${ANG}${it('A')} = 30°, ${it('BC')} = ${a} cm dan ${it('AC')} = ${b} cm. Cari dua nilai yang mungkin bagi ${ANG}${it('C')}.`,
        `In ${TRI_EN}, ${ANG}${it('A')} = 30°, ${it('BC')} = ${a} cm and ${it('AC')} = ${b} cm. Find the two possible values of ${ANG}${it('C')}.`),
      opts: mcq(both(c1, c2), [
        [both(b1, b2), 'sg-kes-sudut'],
        [d2(c1) + '°', 'sg-separuh'],
        [both(c1, 180 - c1), 'sg-kes']
      ]),
      sol: lines(`sin ${it('B')} = ${fr(b + ' sin 30°', a)} = ${d4(b * 0.5 / a)}`,
        L(`${ANG}${it('B')} = ${d2(b1)}° atau 180° − ${d2(b1)}° = ${d2(b2)}°`, `${ANG}${it('B')} = ${d2(b1)}° or 180° − ${d2(b1)}° = ${d2(b2)}°`),
        `${ANG}${it('C')} = 180° − 30° − ${ANG}${it('B')}`,
        L(`<b>${d2(c1)}° dan ${d2(c2)}°</b>`, `<b>${d2(c1)}° and ${d2(c2)}°</b>`))
    };
  }

  function K4() {
    const v = pick([[13, 15, 14, 84, 12], [5, 5, 6, 12, 4], [5, 5, 8, 12, 3], [13, 13, 10, 60, 12], [7, 15, 20, 42, 4.2], [10, 17, 9, 36, 8],
      [13, 15, 4, 24, 12], [13, 14, 15, 84, 11.2], [6, 5, 5, 12, 4.8]]);
    const s = (v[0] + v[1] + v[2]) / 2;
    return {
      id: 'SG-K4', sub: 'sg-app', type: 'num', ans: v[4], tol: TOL_LEN,
      q: L(`Dalam ${TRI}, ${it('AB')} = ${v[0]} cm, ${it('AC')} = ${v[1]} cm dan ${it('BC')} = ${v[2]} cm. Cari jarak terpendek, dalam cm, dari bucu ${it('A')} ke sisi ${it('BC')}.`,
        `In ${TRI_EN}, ${it('AB')} = ${v[0]} cm, ${it('AC')} = ${v[1]} cm and ${it('BC')} = ${v[2]} cm. Find the shortest distance, in cm, from vertex ${it('A')} to side ${it('BC')}.`),
      sol: lines(`${it('s')} = ${fr(v[0] + ' + ' + v[1] + ' + ' + v[2], 2)} = ${s}`,
        L(`Luas (rumus Heron) = ${sqrtH(s + '(' + nf(s - v[0]) + ')(' + nf(s - v[1]) + ')(' + nf(s - v[2]) + ')')} = ${v[3]} cm<sup>2</sup>`,
          `Area (Heron's formula) = ${sqrtH(s + '(' + nf(s - v[0]) + ')(' + nf(s - v[1]) + ')(' + nf(s - v[2]) + ')')} = ${v[3]} cm<sup>2</sup>`),
        L(`Jarak terpendek ialah tinggi serenjang ${it('h')}: ${HALF}(${v[2]})${it('h')} = ${v[3]}`, `The shortest distance is the perpendicular height ${it('h')}: ${HALF}(${v[2]})${it('h')} = ${v[3]}`),
        `${it('h')} = <b>${nf(v[4])} cm</b>`)
    };
  }

  function K5() {
    const v = pick([[5, 6, 7], [4, 5, 6], [7, 8, 9], [6, 7, 8], [5, 7, 8], [6, 8, 9]]);
    const b = v[0];
    const c = v[1];
    const a = v[2];
    const cosv = (b * b + c * c - a * a) / (2 * b * c);
    const A = deg(Math.acos(cosv));
    const area = 0.5 * b * c * Math.sin(rad(r2(A)));
    return {
      id: 'SG-K5', sub: 'sg-app', type: 'order',
      q: L(`Dalam ${TRI}, ${it('AB')} = ${c} cm, ${it('AC')} = ${b} cm dan ${it('BC')} = ${a} cm.<br>Susun langkah untuk mencari luas segi tiga itu melalui ${ANG}${it('BAC')}.`,
        `In ${TRI_EN}, ${it('AB')} = ${c} cm, ${it('AC')} = ${b} cm and ${it('BC')} = ${a} cm.<br>Arrange the steps to find the area of the triangle by way of ${ANG}${it('BAC')}.`),
      steps: [
        LT(`${COS} ${ANG}${it('BAC')} = ${fr(c + '<sup>2</sup> + ' + b + '<sup>2</sup> − ' + a + '<sup>2</sup>', '2(' + c + ')(' + b + ')')}`),
        LT(`${COS} ${ANG}${it('BAC')} = ${d4(cosv)}`),
        `${ANG}${it('BAC')} = ${d2(A)}°`,
        L(`Luas = ${HALF}(${c})(${b}) sin ${d2(A)}°`, `Area = ${HALF}(${c})(${b}) sin ${d2(A)}°`),
        `= ${d2(area)} cm<sup>2</sup>`
      ]
    };
  }

  function K6() {
    const v = pick([[3, 8, 60, 7], [5, 8, 60, 7], [7, 15, 60, 13], [8, 15, 60, 13], [5, 21, 60, 19], [3, 5, 120, 7], [7, 8, 120, 13], [5, 16, 120, 19]]);
    const p = v[0];
    const xAns = v[1];
    const A = v[2];
    const r = v[3];
    const mid = A === 60 ? -p : p;
    return {
      id: 'SG-K6', sub: 'sg-kosinus', type: 'num', ans: xAns, tol: TOL_LEN,
      q: L(`Dalam ${TRI}, ${it('AB')} = ${p} cm, ${it('BC')} = ${r} cm dan ${ANG}${it('BAC')} = ${A}°. Cari panjang ${it('AC')}, dalam cm.`,
        `In ${TRI_EN}, ${it('AB')} = ${p} cm, ${it('BC')} = ${r} cm and ${ANG}${it('BAC')} = ${A}°. Find the length of ${it('AC')}, in cm.`),
      sol: lines(L(`Katakan ${it('AC')} = ${it('x')}.`, `Let ${it('AC')} = ${it('x')}.`),
        LT(`${r}<sup>2</sup> = ${p}<sup>2</sup> + ${it('x')}<sup>2</sup> − 2(${p})(${it('x')}) ${COS} ${A}°`),
        `${r * r} = ${p * p} + ${it('x')}<sup>2</sup>${sg(mid)}${it('x')}`,
        `${poly([1, mid, p * p - r * r])} = 0 &nbsp;⟹&nbsp; ${xm(xAns)}${xm(-(r * r - p * p) / xAns)} = 0`,
        L(`${it('x')} > 0, maka ${it('AC')} = <b>${xAns} cm</b>`, `${it('x')} > 0, so ${it('AC')} = <b>${xAns} cm</b>`))
    };
  }

  registerTopic('T4B9', {
    subs: {
      'sg-sinus': L('Petua sinus', 'Sine rule'),
      'sg-kes': L('Kes berambiguiti', 'The ambiguous case'),
      'sg-kosinus': L('Petua kosinus', 'Cosine rule'),
      'sg-luas': L('Luas segi tiga', 'Area of a triangle'),
      'sg-app': L('Penyelesaian masalah segi tiga', 'Problem solving with triangles')
    },
    errs: {
      'sg-pilih': L('Rumus yang dipilih tidak sepadan dengan maklumat yang diberi', 'The chosen formula does not match the given information'),
      'sg-kes': L('Syarat kes berambiguiti tidak disemak dengan betul', 'Conditions of the ambiguous case not checked correctly'),
      'sg-kes-sudut': L('Memberi sudut B, bukan sudut C yang diminta', 'Gave angle B instead of the requested angle C'),
      'sg-separuh': L('Hanya satu daripada dua nilai yang mungkin diberi', 'Only one of the two possible values given')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();

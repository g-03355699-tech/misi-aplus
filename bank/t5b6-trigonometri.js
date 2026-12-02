'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 5 Bab 6 - Fungsi Trigonometri (Trigonometric Functions)
   Nama fungsi berbeza mengikut bahasa (kos/cos, sek/sec, kosek/cosec, kot/cot),
   jadi teks ditulis dengan token dan ditukar oleh LT().
   ===================================================================== */
(function () {
  const COS = '§c';
  const SEC = '§s';
  const CSC = '§k';
  const COT = '§t';
  const TH = '<i>θ</i>';
  const X = '<i>x</i>';
  const A = '<i>A</i>';
  const B = '<i>B</i>';

  function names(s, lang) {
    const bm = lang === 'bm';
    return s.replace(/§c/g, bm ? 'kos' : 'cos').replace(/§s/g, bm ? 'sek' : 'sec')
      .replace(/§k/g, bm ? 'kosek' : 'cosec').replace(/§t/g, bm ? 'kot' : 'cot');
  }
  /* Teks dwibahasa dengan nama fungsi trigonometri yang betul bagi setiap bahasa. */
  function LT(bm, en) {
    return L(names(bm, 'bm'), names(en === undefined ? bm : en, 'en'));
  }
  const sq = function (f, arg) { return f + '<sup>2</sup> ' + arg; };
  const HALF = fr(1, 2);
  const R3 = sqrtH(3);
  const neg = function (h) { return '−' + h; };
  const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25]];

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    let base;
    do {
      base = ri(1, 71) * 5;
    } while (base % 90 === 0);
    const angle = base + pick([-360, 0, 0, 360]);
    const quad = Math.floor(base / 90);
    const label = function (i) { return L('Sukuan ' + ['I', 'II', 'III', 'IV'][i], 'Quadrant ' + ['I', 'II', 'III', 'IV'][i]); };
    return {
      id: 'T-A1', sub: 't-sudut', type: 'mcq',
      q: L(`Sudut ${nf(angle)}° terletak dalam sukuan yang mana?`, `In which quadrant does the angle ${nf(angle)}° lie?`),
      opts: mcq(label(quad), [0, 1, 2, 3].filter(function (i) { return i !== quad; }).map(function (i) { return [label(i), 't-sukuan']; })),
      sol: lines.apply(null, (angle === base ? [] : [L(`${nf(angle)}° ${angle < 0 ? '+' : '−'} 360° = ${base}° (sudut yang setara)`,
        `${nf(angle)}° ${angle < 0 ? '+' : '−'} 360° = ${base}° (an equivalent angle)`)])
        .concat([L(`${quad * 90}° &lt; ${base}° &lt; ${quad * 90 + 90}°, maka sudut itu berada dalam <b>${label(quad).bm}</b>.`,
          `${quad * 90}° &lt; ${base}° &lt; ${quad * 90 + 90}°, so the angle is in <b>${label(quad).en}</b>.`)]))
    };
  }

  function A2() {
    const f = pick(['sin', COS, 'tan']);
    const alpha = pick([30, 60]);
    const quad = pick([2, 3, 4]);
    const angle = quad === 2 ? 180 - alpha : quad === 3 ? 180 + alpha : 360 - alpha;
    const positive = (f === 'sin' && quad === 2) || (f === COS && quad === 4) || (f === 'tan' && quad === 3);
    const table = {
      sin: { 30: HALF, 60: fr(R3, 2) },
      '§c': { 30: fr(R3, 2), 60: HALF },
      tan: { 30: fr(1, R3), 60: R3 }
    };
    const base = table[f][alpha];
    const other = table[f][90 - alpha];
    const signed = function (h, pos) { return pos ? h : neg(h); };
    const qName = ['', 'I', 'II', 'III', 'IV'][quad];
    return {
      id: 'T-A2', sub: 't-sudut', type: 'mcq',
      q: LT(`Tanpa menggunakan kalkulator, cari nilai ${f} ${angle}°.`, `Without using a calculator, find the value of ${f} ${angle}°.`),
      opts: mcq(signed(base, positive), [
        [signed(base, !positive), 't-tanda-sukuan'],
        [signed(other, positive), 't-nisbah'],
        [signed(other, !positive), 't-nisbah']
      ]),
      sol: lines(LT(`${angle}° berada dalam sukuan ${qName}; sudut rujukan = ${alpha}°`, `${angle}° is in quadrant ${qName}; reference angle = ${alpha}°`),
        LT(`Dalam sukuan ${qName}, ${f} bernilai ${positive ? 'positif' : 'negatif'}.`, `In quadrant ${qName}, ${f} is ${positive ? 'positive' : 'negative'}.`),
        LT(`${f} ${angle}° = ${positive ? '' : '−'}${f} ${alpha}° = <b>${signed(base, positive)}</b>`))
    };
  }

  function A3() {
    const f = pick(['sin', COS, 'tan']);
    const a = ri(2, 5);
    const b = ri(2, 6);
    const full = f === 'tan' ? 180 : 360;
    const ans = full / b;
    return {
      id: 'T-A3', sub: 't-graf', type: 'num', ans: ans,
      q: LT(`Nyatakan tempoh, dalam darjah, bagi graf <i>y</i> = ${a} ${f} ${b}${X}.`, `State the period, in degrees, of the graph of <i>y</i> = ${a} ${f} ${b}${X}.`),
      sol: lines(LT(`Tempoh bagi <i>y</i> = <i>a</i> ${f} <i>bx</i> ialah ${fr(full + '°', '<i>b</i>')}`, `The period of <i>y</i> = <i>a</i> ${f} <i>bx</i> is ${fr(full + '°', '<i>b</i>')}`),
        `= ${fr(full + '°', b)} = <b>${ans}°</b>`)
    };
  }

  function A4() {
    const items = [
      [`1 − ${sq('sin', TH)}`, sq(COS, TH)],
      [`1 − ${sq(COS, TH)}`, sq('sin', TH)],
      [`1 + ${sq('tan', TH)}`, sq(SEC, TH)],
      [`${sq(SEC, TH)} − 1`, sq('tan', TH)],
      [`1 + ${sq(COT, TH)}`, sq(CSC, TH)],
      [`${sq(CSC, TH)} − 1`, sq(COT, TH)]
    ];
    const idx = ri(0, 5);
    const others = shuffle(items.filter(function (it, i) { return i !== idx; })).slice(0, 3);
    const base = idx < 2 ? `${sq('sin', TH)} + ${sq(COS, TH)} = 1` : idx < 4 ? `1 + ${sq('tan', TH)} = ${sq(SEC, TH)}` : `1 + ${sq(COT, TH)} = ${sq(CSC, TH)}`;
    return {
      id: 'T-A4', sub: 't-identiti', type: 'mcq',
      q: LT(`Permudahkan ${items[idx][0]}.`, `Simplify ${items[idx][0]}.`),
      opts: mcq(LT(items[idx][1]), others.map(function (it) { return [LT(it[1]), 't-identiti-asas']; })),
      sol: lines(LT(`Identiti asas: ${base}`, `Basic identity: ${base}`), LT(`${items[idx][0]} = <b>${items[idx][1]}</b>`))
    };
  }

  function A5() {
    const pool = [
      [`${sq('sin', TH)} + ${sq(COS, TH)}`, '1'],
      [`1 + ${sq('tan', TH)}`, sq(SEC, TH)],
      [`1 + ${sq(COT, TH)}`, sq(CSC, TH)],
      [`sin 2${TH}`, `2 sin ${TH} ${COS} ${TH}`],
      [`tan ${TH}`, fr(`sin ${TH}`, `${COS} ${TH}`)],
      [`${SEC} ${TH}`, fr(1, `${COS} ${TH}`)],
      [`${CSC} ${TH}`, fr(1, `sin ${TH}`)]
    ];
    return {
      id: 'T-A5', sub: 't-identiti', type: 'match',
      q: L('Padankan setiap ungkapan dengan ungkapan yang setara.', 'Match each expression with its equivalent expression.'),
      pairs: shuffle(pool).slice(0, 4).map(function (p) { return [LT(p[0]), LT(p[1])]; })
    };
  }

  function A6() {
    const v = pick(TRIPLES);
    return {
      id: 'T-A6', sub: 't-sudut', type: 'num', ans: v[1] / v[2], ansH: fr(v[1], v[2]),
      q: LT(`Diberi sin ${TH} = ${fr(v[0], v[2])} dan ${TH} ialah sudut tirus. Cari nilai ${COS} ${TH}. (Jawapan boleh ditaip sebagai pecahan, contohnya 4/5.)`,
        `Given sin ${TH} = ${fr(v[0], v[2])} and ${TH} is an acute angle. Find the value of ${COS} ${TH}. (You may type the answer as a fraction, for example 4/5.)`),
      sol: lines(LT(`${sq(COS, TH)} = 1 − ${sq('sin', TH)} = 1 − ${fr(v[0] * v[0], v[2] * v[2])} = ${fr(v[1] * v[1], v[2] * v[2])}`),
        LT(`${TH} sudut tirus, maka ${COS} ${TH} > 0`, `${TH} is acute, so ${COS} ${TH} > 0`),
        LT(`${COS} ${TH} = <b>${fr(v[1], v[2])}</b>`))
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    const v = pick(TRIPLES);
    const quad = pick([2, 3, 4]);
    const sinPos = quad === 2;
    const tanPos = quad === 3;
    const range = ['', '', '90° &lt; ' + TH + ' &lt; 180°', '180° &lt; ' + TH + ' &lt; 270°', '270° &lt; ' + TH + ' &lt; 360°'][quad];
    const qName = ['', 'I', 'II', 'III', 'IV'][quad];
    const signed = function (n, d, pos) { return (pos ? '' : '−') + fr(n, d); };
    return {
      id: 'T-S1', sub: 't-sudut', type: 'mcq',
      q: LT(`Diberi sin ${TH} = ${signed(v[0], v[2], sinPos)} dan ${range}. Cari nilai tan ${TH}.`,
        `Given sin ${TH} = ${signed(v[0], v[2], sinPos)} and ${range}. Find the value of tan ${TH}.`),
      opts: mcq(signed(v[0], v[1], tanPos), [
        [signed(v[0], v[1], !tanPos), 't-tanda-sukuan'],
        [signed(v[1], v[0], tanPos), 't-nisbah'],
        [signed(v[1], v[0], !tanPos), 't-nisbah']
      ]),
      sol: lines(LT(`Segi tiga rujukan: sisi bertentangan = ${v[0]}, hipotenus = ${v[2]}, sisi bersebelahan = ${v[1]}`,
        `Reference triangle: opposite = ${v[0]}, hypotenuse = ${v[2]}, adjacent = ${v[1]}`),
        LT(`${TH} berada dalam sukuan ${qName}, maka tan ${TH} bernilai ${tanPos ? 'positif' : 'negatif'}.`,
          `${TH} is in quadrant ${qName}, so tan ${TH} is ${tanPos ? 'positive' : 'negative'}.`),
        `tan ${TH} = <b>${signed(v[0], v[1], tanPos)}</b>`)
    };
  }

  function S2() {
    const f = pick(['sin', COS]);
    const a = ri(2, 5) * pick([1, -1]);
    const b = ri(1, 3);
    const c = nz(-4, 5);
    const wantMax = Math.random() < 0.5;
    const ans = (wantMax ? Math.abs(a) : -Math.abs(a)) + c;
    const expr = `${nf(a)} ${f} ${b === 1 ? '' : b}${X}${sg(c)}`;
    return {
      id: 'T-S2', sub: 't-graf', type: 'num', ans: ans,
      q: LT(`Cari nilai ${wantMax ? 'maksimum' : 'minimum'} bagi <i>y</i> = ${expr}.`, `Find the ${wantMax ? 'maximum' : 'minimum'} value of <i>y</i> = ${expr}.`),
      sol: lines(LT(`−1 ≤ ${f} ${b === 1 ? '' : b}${X} ≤ 1, dan amplitud = |${nf(a)}| = ${Math.abs(a)}`,
        `−1 ≤ ${f} ${b === 1 ? '' : b}${X} ≤ 1, and the amplitude = |${nf(a)}| = ${Math.abs(a)}`),
        L(`Nilai ${wantMax ? 'maksimum' : 'minimum'} = ${wantMax ? '' : '−'}${Math.abs(a)}${sg(c)} = <b>${nf(ans)}</b>`,
          `${wantMax ? 'Maximum' : 'Minimum'} value = ${wantMax ? '' : '−'}${Math.abs(a)}${sg(c)} = <b>${nf(ans)}</b>`))
    };
  }

  function S3() {
    const v = pick(TRIPLES);
    const a = v[0];
    const b = v[1];
    const c = v[2];
    return {
      id: 'T-S3', sub: 't-rumus', type: 'mcq',
      q: LT(`Diberi sin ${TH} = ${fr(a, c)} dan ${TH} ialah sudut tirus. Cari nilai sin 2${TH}.`,
        `Given sin ${TH} = ${fr(a, c)} and ${TH} is an acute angle. Find the value of sin 2${TH}.`),
      opts: mcq(fracH(2 * a * b, c * c), [
        [fracH(2 * a, c), 't-ganda-darab'],
        [fracH(a * b, c * c), 't-rumus-ganda'],
        [fracH(b * b - a * a, c * c), 't-rumus-ganda']
      ]),
      sol: lines(LT(`${COS} ${TH} = ${fr(b, c)}`),
        LT(`sin 2${TH} = 2 sin ${TH} ${COS} ${TH}`),
        `= 2(${fr(a, c)})(${fr(b, c)}) = <b>${fracH(2 * a * b, c * c)}</b>`)
    };
  }

  function S4() {
    const half = HALF;
    const r32 = fr(R3, 2);
    const v = pick([
      ['sin', half, 30, [30, 150], 'I, II'], ['sin', neg(half), 30, [210, 330], 'III, IV'],
      ['sin', r32, 60, [60, 120], 'I, II'], ['sin', neg(r32), 60, [240, 300], 'III, IV'],
      [COS, half, 60, [60, 300], 'I, IV'], [COS, neg(half), 60, [120, 240], 'II, III'],
      [COS, r32, 30, [30, 330], 'I, IV'], [COS, neg(r32), 30, [150, 210], 'II, III'],
      ['tan', '1', 45, [45, 225], 'I, III'], ['tan', '−1', 45, [135, 315], 'II, IV'],
      ['tan', R3, 60, [60, 240], 'I, III'], ['tan', neg(R3), 60, [120, 300], 'II, IV']
    ]);
    return {
      id: 'T-S4', sub: 't-pers', type: 'num', ans: v[3][1],
      q: LT(`Selesaikan ${v[0]} ${X} = ${v[1]} bagi 0° ≤ ${X} ≤ 360°.<br>Nyatakan nilai ${X} yang <b>lebih besar</b>, dalam darjah.`,
        `Solve ${v[0]} ${X} = ${v[1]} for 0° ≤ ${X} ≤ 360°.<br>State the <b>larger</b> value of ${X}, in degrees.`),
      sol: lines(L(`Sudut rujukan = ${v[2]}°`, `Reference angle = ${v[2]}°`),
        LT(`${v[0]} ${X} bernilai ${v[1].charAt(0) === '−' ? 'negatif' : 'positif'} dalam sukuan ${v[4]}.`,
          `${v[0]} ${X} is ${v[1].charAt(0) === '−' ? 'negative' : 'positive'} in quadrants ${v[4]}.`),
        `${X} = ${v[3][0]}°, <b>${v[3][1]}°</b>`)
    };
  }

  function S5() {
    const s = 'sin ' + TH;
    const c = COS + ' ' + TH;
    const variants = [
      {
        ask: `tan ${TH} + ${COT} ${TH} = ${SEC} ${TH} ${CSC} ${TH}`,
        steps: [
          `tan ${TH} + ${COT} ${TH} = ${fr(s, c)} + ${fr(c, s)}`,
          `= ${fr(sq('sin', TH) + ' + ' + sq(COS, TH), s + ' ' + c)}`,
          `= ${fr(1, s + ' ' + c)}`,
          `= ${fr(1, c)} × ${fr(1, s)}`,
          `= ${SEC} ${TH} ${CSC} ${TH}`
        ]
      },
      {
        ask: `sin ${TH} tan ${TH} + ${COS} ${TH} = ${SEC} ${TH}`,
        steps: [
          `sin ${TH} tan ${TH} + ${c} = sin ${TH} (${fr(s, c)}) + ${c}`,
          `= ${fr(sq('sin', TH), c)} + ${fr(sq(COS, TH), c)}`,
          `= ${fr(sq('sin', TH) + ' + ' + sq(COS, TH), c)}`,
          `= ${fr(1, c)}`,
          `= ${SEC} ${TH}`
        ]
      },
      {
        ask: `${COS}<sup>4</sup> ${TH} − sin<sup>4</sup> ${TH} = ${COS} 2${TH}`,
        steps: [
          `${COS}<sup>4</sup> ${TH} − sin<sup>4</sup> ${TH} = (${sq(COS, TH)})<sup>2</sup> − (${sq('sin', TH)})<sup>2</sup>`,
          `= (${sq(COS, TH)} − ${sq('sin', TH)})(${sq(COS, TH)} + ${sq('sin', TH)})`,
          `= (${sq(COS, TH)} − ${sq('sin', TH)})(1)`,
          `= ${COS} 2${TH}`
        ]
      }
    ];
    const v = pick(variants);
    return {
      id: 'T-S5', sub: 't-identiti', type: 'order',
      q: LT(`Susun langkah untuk membuktikan identiti<br>${v.ask}`, `Arrange the steps to prove the identity<br>${v.ask}`),
      steps: v.steps.map(function (st) { return LT(st); })
    };
  }

  function S6() {
    const sa = 'sin ' + A;
    const sb = 'sin ' + B;
    const ca = COS + ' ' + A;
    const cb = COS + ' ' + B;
    const forms = [
      [`sin (${A} + ${B})`, `${sa} ${cb} + ${ca} ${sb}`],
      [`sin (${A} − ${B})`, `${sa} ${cb} − ${ca} ${sb}`],
      [`${COS} (${A} + ${B})`, `${ca} ${cb} − ${sa} ${sb}`],
      [`${COS} (${A} − ${B})`, `${ca} ${cb} + ${sa} ${sb}`]
    ];
    const idx = ri(0, 3);
    return {
      id: 'T-S6', sub: 't-rumus', type: 'mcq',
      q: LT(`Kembangan manakah yang betul bagi ${forms[idx][0]}?`, `Which is the correct expansion of ${forms[idx][0]}?`),
      opts: mcq(LT(forms[idx][1]), forms.filter(function (f, i) { return i !== idx; }).map(function (f) { return [LT(f[1]), 't-rumus-majmuk']; })),
      sol: lines(LT(`sin (${A} ± ${B}) = ${sa} ${cb} ± ${ca} ${sb}`), LT(`${COS} (${A} ± ${B}) = ${ca} ${cb} ∓ ${sa} ${sb}`),
        LT(`${forms[idx][0]} = <b>${forms[idx][1]}</b>`))
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function K1() {
    const sx = 'sin ' + X;
    const cx = COS + ' ' + X;
    const v = pick([
      [`2 ${sq('sin', X)} − ${sx} − 1 = 0`, `(2 ${sx} + 1)(${sx} − 1) = 0`, `${sx} = −${HALF}`, `${sx} = 1`, '90°, 210°, 330°', 330],
      [`2 ${sq(COS, X)} + ${cx} − 1 = 0`, `(2 ${cx} − 1)(${cx} + 1) = 0`, `${cx} = ${HALF}`, `${cx} = −1`, '60°, 180°, 300°', 300],
      [`2 ${sq('sin', X)} + ${sx} − 1 = 0`, `(2 ${sx} − 1)(${sx} + 1) = 0`, `${sx} = ${HALF}`, `${sx} = −1`, '30°, 150°, 270°', 270],
      [`2 ${sq(COS, X)} + 3 ${cx} + 1 = 0`, `(2 ${cx} + 1)(${cx} + 1) = 0`, `${cx} = −${HALF}`, `${cx} = −1`, '120°, 180°, 240°', 240],
      [`${sq('tan', X)} − 1 = 0`, `(tan ${X} − 1)(tan ${X} + 1) = 0`, `tan ${X} = 1`, `tan ${X} = −1`, '45°, 135°, 225°, 315°', 315]
    ]);
    return {
      id: 'T-K1', sub: 't-pers', type: 'num', ans: v[5],
      q: LT(`Selesaikan ${v[0]} bagi 0° ≤ ${X} ≤ 360°.<br>Nyatakan nilai ${X} yang <b>terbesar</b>, dalam darjah.`,
        `Solve ${v[0]} for 0° ≤ ${X} ≤ 360°.<br>State the <b>largest</b> value of ${X}, in degrees.`),
      sol: lines(LT(v[1]), LT(`${v[2]} &nbsp;atau&nbsp; ${v[3]}`, `${v[2]} &nbsp;or&nbsp; ${v[3]}`),
        `${X} = ${v[4]}`, L(`Nilai terbesar = <b>${v[5]}°</b>`, `Largest value = <b>${v[5]}°</b>`))
    };
  }

  function K2() {
    const v = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [8, 15, 17], [12, 5, 13]]);
    const a = v[0];
    const b = v[1];
    const c = v[2];
    return {
      id: 'T-K2', sub: 't-rumus', type: 'mcq',
      q: LT(`Diberi sin ${TH} = ${fr(a, c)}. Cari nilai ${COS} 2${TH}.`, `Given sin ${TH} = ${fr(a, c)}. Find the value of ${COS} 2${TH}.`),
      opts: mcq(fracH(c * c - 2 * a * a, c * c), [
        [fracH(2 * a * b, c * c), 't-rumus-ganda'],
        [fracH(c - 2 * a, c), 't-ganda-darab'],
        [fracH(2 * a * a - c * c, c * c), 't-tanda']
      ]),
      sol: lines(LT(`${COS} 2${TH} = 1 − 2 ${sq('sin', TH)}`),
        `= 1 − 2(${fr(a, c)})<sup>2</sup> = 1 − ${fr(2 * a * a, c * c)}`,
        `= <b>${fracH(c * c - 2 * a * a, c * c)}</b>`)
    };
  }

  function K3() {
    const va = pick([[3, 4, 5], [4, 3, 5]]);
    const vb = pick([[5, 12, 13], [12, 5, 13]]);
    const sinA = va[0];
    const cosA = va[1];
    const sinB = vb[0];
    const cosB = vb[1];
    const den = 65;
    const kind = ri(0, 3);
    const ask = [`sin (${A} + ${B})`, `sin (${A} − ${B})`, `${COS} (${A} + ${B})`, `${COS} (${A} − ${B})`][kind];
    const num = [sinA * cosB + cosA * sinB, sinA * cosB - cosA * sinB, cosA * cosB - sinA * sinB, cosA * cosB + sinA * sinB][kind];
    const formula = [
      `sin ${A} ${COS} ${B} + ${COS} ${A} sin ${B}`, `sin ${A} ${COS} ${B} − ${COS} ${A} sin ${B}`,
      `${COS} ${A} ${COS} ${B} − sin ${A} sin ${B}`, `${COS} ${A} ${COS} ${B} + sin ${A} sin ${B}`
    ][kind];
    const p = function (n, d) { return '(' + fr(n, d) + ')'; };
    const work = kind < 2
      ? `${p(sinA, 5)}${p(cosB, 13)} ${kind === 0 ? '+' : '−'} ${p(cosA, 5)}${p(sinB, 13)}`
      : `${p(cosA, 5)}${p(cosB, 13)} ${kind === 2 ? '−' : '+'} ${p(sinA, 5)}${p(sinB, 13)}`;
    return {
      id: 'T-K3', sub: 't-rumus', type: 'num', ans: num / den, ansH: fracH(num, den),
      q: LT(`Diberi sin ${A} = ${fr(sinA, 5)} dan sin ${B} = ${fr(sinB, 13)}, dengan keadaan ${A} dan ${B} ialah sudut tirus. Cari nilai ${ask}. (Jawapan boleh ditaip sebagai pecahan.)`,
        `Given sin ${A} = ${fr(sinA, 5)} and sin ${B} = ${fr(sinB, 13)}, where ${A} and ${B} are acute angles. Find the value of ${ask}. (You may type the answer as a fraction.)`),
      sol: lines(LT(`${COS} ${A} = ${fr(cosA, 5)}, &nbsp;${COS} ${B} = ${fr(cosB, 13)}`),
        LT(`${ask} = ${formula}`), `= ${work}`, `= <b>${fracH(num, den)}</b>`)
    };
  }

  function K4() {
    let P;
    let R;
    do {
      P = ri(2, 5);
      R = nz(-4, 6);
    } while (P === R);
    const Q = ri(2, 4);
    const maxV = R + P;
    const minV = R - P;
    const T = 360 / Q;
    const opt = function (p, q, r) { return `<i>p</i> = ${nf(p)}, <i>q</i> = ${nf(q)}, <i>r</i> = ${nf(r)}`; };
    return {
      id: 'T-K4', sub: 't-graf', type: 'mcq',
      q: L(`Fungsi <i>y</i> = <i>p</i> sin <i>qx</i> + <i>r</i>, dengan keadaan <i>p</i> > 0 dan <i>q</i> > 0, mempunyai nilai maksimum ${nf(maxV)}, nilai minimum ${nf(minV)} dan tempoh ${T}°.<br>Nyatakan nilai <i>p</i>, <i>q</i> dan <i>r</i>.`,
        `The function <i>y</i> = <i>p</i> sin <i>qx</i> + <i>r</i>, where <i>p</i> > 0 and <i>q</i> > 0, has a maximum value of ${nf(maxV)}, a minimum value of ${nf(minV)} and a period of ${T}°.<br>State the values of <i>p</i>, <i>q</i> and <i>r</i>.`),
      opts: mcq(opt(P, Q, R), [
        [opt(R, Q, P), 't-graf-amp'],
        [opt(maxV, Q, minV), 't-graf-amp'],
        [opt(P, T, R), 't-graf-kala']
      ]),
      sol: lines(L(`Amplitud: <i>p</i> = ${fr(nf(maxV) + ' − ' + pn(minV), 2)} = ${P}`, `Amplitude: <i>p</i> = ${fr(nf(maxV) + ' − ' + pn(minV), 2)} = ${P}`),
        L(`Anjakan menegak: <i>r</i> = ${fr(nf(maxV) + ' + ' + pn(minV), 2)} = ${nf(R)}`, `Vertical shift: <i>r</i> = ${fr(nf(maxV) + ' + ' + pn(minV), 2)} = ${nf(R)}`),
        L(`Tempoh = ${fr('360°', '<i>q</i>')} = ${T}° &nbsp;⟹&nbsp; <i>q</i> = ${Q}`, `Period = ${fr('360°', '<i>q</i>')} = ${T}° &nbsp;⟹&nbsp; <i>q</i> = ${Q}`),
        `<b>${opt(P, Q, R)}</b>`)
    };
  }

  function K5() {
    const sx = 'sin ' + X;
    const cx = COS + ' ' + X;
    const variants = [
      {
        eq: `sin 2${X} = ${sx}`,
        steps: [
          [`2 ${sx} ${cx} = ${sx}`],
          [`2 ${sx} ${cx} − ${sx} = 0`],
          [`${sx} (2 ${cx} − 1) = 0`],
          [`${sx} = 0 &nbsp;atau&nbsp; ${cx} = ${HALF}`, `${sx} = 0 &nbsp;or&nbsp; ${cx} = ${HALF}`],
          [`${X} = 0°, 60°, 180°, 300°, 360°`]
        ]
      },
      {
        eq: `${COS} 2${X} + ${cx} = 0`,
        steps: [
          [`(2 ${sq(COS, X)} − 1) + ${cx} = 0`],
          [`2 ${sq(COS, X)} + ${cx} − 1 = 0`],
          [`(2 ${cx} − 1)(${cx} + 1) = 0`],
          [`${cx} = ${HALF} &nbsp;atau&nbsp; ${cx} = −1`, `${cx} = ${HALF} &nbsp;or&nbsp; ${cx} = −1`],
          [`${X} = 60°, 180°, 300°`]
        ]
      },
      {
        eq: `2 ${sq(COS, X)} = 3 ${sx}`,
        steps: [
          [`2(1 − ${sq('sin', X)}) = 3 ${sx}`],
          [`2 ${sq('sin', X)} + 3 ${sx} − 2 = 0`],
          [`(2 ${sx} − 1)(${sx} + 2) = 0`],
          [`${sx} = ${HALF} &nbsp;(${sx} = −2 ditolak)`, `${sx} = ${HALF} &nbsp;(${sx} = −2 is rejected)`],
          [`${X} = 30°, 150°`]
        ]
      }
    ];
    const v = pick(variants);
    return {
      id: 'T-K5', sub: 't-pers', type: 'order',
      q: LT(`Susun langkah untuk menyelesaikan ${v.eq} bagi 0° ≤ ${X} ≤ 360°.`, `Arrange the steps to solve ${v.eq} for 0° ≤ ${X} ≤ 360°.`),
      steps: v.steps.map(function (st) { return LT(st[0], st[1]); })
    };
  }

  function K6() {
    const v = pick([[7, 5, 12, 25], [17, 13, 60, 169], [1, 5, -12, 25], [23, 17, 120, 289], [7, 13, -60, 169]]);
    const s = fr(v[0], v[1]);
    const prod = `sin ${TH} ${COS} ${TH}`;
    return {
      id: 'T-K6', sub: 't-identiti', type: 'num', ans: v[2] / v[3], ansH: fracH(v[2], v[3]),
      q: LT(`Diberi sin ${TH} + ${COS} ${TH} = ${s}. Cari nilai ${prod}. (Jawapan boleh ditaip sebagai pecahan, contohnya -12/25.)`,
        `Given sin ${TH} + ${COS} ${TH} = ${s}. Find the value of ${prod}. (You may type the answer as a fraction, for example -12/25.)`),
      sol: lines(LT(`(sin ${TH} + ${COS} ${TH})<sup>2</sup> = ${sq('sin', TH)} + 2 ${prod} + ${sq(COS, TH)}`),
        LT(`(${s})<sup>2</sup> = 1 + 2 ${prod}`),
        LT(`2 ${prod} = ${fr(v[0] * v[0], v[1] * v[1])} − 1 = ${fracH(v[0] * v[0] - v[1] * v[1], v[1] * v[1])}`),
        LT(`${prod} = <b>${fracH(v[2], v[3])}</b>`))
    };
  }

  registerTopic('T5B6', {
    subs: {
      't-sudut': L('Sudut positif, sudut negatif dan nisbah trigonometri sebarang sudut', 'Positive and negative angles and trigonometric ratios of any angle'),
      't-graf': L('Graf fungsi sinus, kosinus dan tangen', 'Graphs of sine, cosine and tangent functions'),
      't-identiti': L('Identiti asas', 'Basic identities'),
      't-rumus': L('Rumus sudut majmuk dan sudut berganda', 'Addition formulae and double angle formulae'),
      't-pers': L('Penyelesaian persamaan trigonometri', 'Solving trigonometric equations')
    },
    errs: {
      't-sukuan': L('Sukuan sudut dikenal pasti dengan salah', 'Quadrant of the angle identified wrongly'),
      't-tanda-sukuan': L('Tanda nisbah trigonometri dalam sukuan itu salah', 'Wrong sign of the trigonometric ratio in that quadrant'),
      't-nisbah': L('Nisbah trigonometri atau nilai sudut khas tertukar', 'Trigonometric ratio or special angle value mixed up'),
      't-identiti-asas': L('Identiti asas tidak diingat dengan betul', 'Basic identity not recalled correctly'),
      't-ganda-darab': L('Menganggap sin 2θ = 2 sin θ atau kos 2θ = 1 − 2 sin θ', 'Treated sin 2θ as 2 sin θ or cos 2θ as 1 − 2 sin θ'),
      't-rumus-ganda': L('Rumus sudut berganda yang salah digunakan', 'Wrong double angle formula used'),
      't-rumus-majmuk': L('Rumus sudut majmuk tertukar (sin/kos atau tanda)', 'Addition formula mixed up (sin/cos or sign)'),
      't-tanda': L('Kesilapan tanda (+/−)', 'Sign error (+/−)'),
      't-graf-amp': L('Amplitud dan anjakan menegak tertukar atau salah', 'Amplitude and vertical shift swapped or wrong'),
      't-graf-kala': L('Tempoh disangka nilai q (sepatutnya q = 360° ÷ tempoh)', 'Period mistaken for the value of q (it should be q = 360° ÷ period)')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();

'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 5 Bab 1 - Sukatan Membulat (Circular Measure)
   ===================================================================== */
(function () {
  const R = '<i>r</i>';
  const TH = '<i>θ</i>';
  const S = '<i>s</i>';
  const A = '<i>A</i>';
  const HALF = fr(1, 2);
  const ANGLES = [0.5, 0.8, 1.2, 1.5, 2, 2.5];
  const d2 = function (x) { return (Math.round(x * 100) / 100).toFixed(2); };

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    const deg = pick([30, 45, 60, 90, 120, 135, 150, 210, 240, 270, 300, 315]);
    return {
      id: 'C-A1', sub: 'c-radian', type: 'mcq',
      q: L(`Tukarkan ${deg}° kepada radian, dalam sebutan π.`, `Convert ${deg}° to radians, in terms of π.`),
      opts: mcq(piFrac(deg, 180), [
        [piFrac(deg, 360), 'c-rad-360'],
        [piFrac(180, deg), 'c-rad-songsang'],
        [piFrac(deg, 90), 'c-rad-360']
      ]),
      sol: lines(`180° = π rad`, `${deg}° = ${deg} × ${fr('π', 180)}`, `= <b>${piFrac(deg, 180)} rad</b>`)
    };
  }

  function A2() {
    const v = pick([[1, 6, 30], [1, 4, 45], [1, 3, 60], [2, 3, 120], [3, 4, 135], [5, 6, 150], [7, 6, 210], [4, 3, 240],
      [3, 2, 270], [5, 3, 300], [1, 5, 36], [2, 5, 72], [3, 5, 108]]);
    return {
      id: 'C-A2', sub: 'c-radian', type: 'num', ans: v[2],
      q: L(`Tukarkan ${piFrac(v[0], v[1])} rad kepada darjah.`, `Convert ${piFrac(v[0], v[1])} rad to degrees.`),
      sol: lines(`π rad = 180°`, `${piFrac(v[0], v[1])} rad = ${fr(v[0], v[1])} × 180°`, `= <b>${v[2]}°</b>`)
    };
  }

  function A3() {
    const r = ri(4, 12);
    const th = pick(ANGLES);
    const ans = r4(r * th);
    return {
      id: 'C-A3', sub: 'c-lengkok', type: 'num', ans: ans,
      q: L(`Sebuah sektor berjejari ${r} cm mencangkum sudut ${th} rad di pusat bulatan. Cari panjang lengkok sektor itu, dalam cm.`,
        `A sector of radius ${r} cm subtends an angle of ${th} rad at the centre of the circle. Find the arc length of the sector, in cm.`),
      sol: lines(`${S} = ${R}${TH}`, `${S} = ${r} × ${th} = <b>${nf(ans)} cm</b>`)
    };
  }

  function A4() {
    const r = pick([4, 6, 8, 10]);
    const th = pick([0.5, 1.2, 1.5, 2]);
    const ans = r4(0.5 * r * r * th);
    return {
      id: 'C-A4', sub: 'c-sektor', type: 'num', ans: ans,
      q: L(`Sebuah sektor berjejari ${r} cm mencangkum sudut ${th} rad di pusat bulatan. Cari luas sektor itu, dalam cm<sup>2</sup>.`,
        `A sector of radius ${r} cm subtends an angle of ${th} rad at the centre of the circle. Find the area of the sector, in cm<sup>2</sup>.`),
      sol: lines(`${A} = ${HALF}${R}<sup>2</sup>${TH}`, `${A} = ${HALF}(${r})<sup>2</sup>(${th}) = <b>${nf(ans)} cm<sup>2</sup></b>`)
    };
  }

  function A5() {
    const pool = [
      [L('Panjang lengkok', 'Arc length'), `${R}${TH}`],
      [L('Luas sektor', 'Area of a sector'), `${HALF}${R}<sup>2</sup>${TH}`],
      [L('Luas tembereng', 'Area of a segment'), `${HALF}${R}<sup>2</sup>(${TH} − sin ${TH})`],
      [L('Perimeter sektor', 'Perimeter of a sector'), `2${R} + ${R}${TH}`],
      [L('Lilitan bulatan', 'Circumference of a circle'), `2π${R}`],
      [L('Luas bulatan', 'Area of a circle'), `π${R}<sup>2</sup>`]
    ];
    return {
      id: 'C-A5', sub: 'c-sektor', type: 'match',
      q: L(`Padankan setiap kuantiti dengan rumusnya (${TH} dalam radian).`, `Match each quantity with its formula (${TH} in radians).`),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    const r = ri(4, 12);
    const th = pick(ANGLES);
    const s = r4(r * th);
    return {
      id: 'C-A6', sub: 'c-lengkok', type: 'num', ans: th,
      q: L(`Panjang lengkok sebuah sektor berjejari ${r} cm ialah ${nf(s)} cm. Cari sudut sektor itu, dalam radian.`,
        `The arc length of a sector of radius ${r} cm is ${nf(s)} cm. Find the angle of the sector, in radians.`),
      sol: lines(`${S} = ${R}${TH}`, `${TH} = ${fr(S, R)} = ${fr(nf(s), r)} = <b>${th} rad</b>`)
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    const r = ri(5, 12);
    const th = pick(ANGLES);
    const ans = r4(2 * r + r * th);
    return {
      id: 'C-S1', sub: 'c-lengkok', type: 'num', ans: ans,
      q: L(`Sebuah sektor berjejari ${r} cm mencangkum sudut ${th} rad di pusat bulatan. Cari perimeter sektor itu, dalam cm.`,
        `A sector of radius ${r} cm subtends an angle of ${th} rad at the centre of the circle. Find the perimeter of the sector, in cm.`),
      sol: lines(L(`Panjang lengkok = ${R}${TH} = ${r} × ${th} = ${nf(r4(r * th))}`, `Arc length = ${R}${TH} = ${r} × ${th} = ${nf(r4(r * th))}`),
        L(`Perimeter = 2${R} + ${R}${TH} = 2(${r}) + ${nf(r4(r * th))} = <b>${nf(ans)} cm</b>`,
          `Perimeter = 2${R} + ${R}${TH} = 2(${r}) + ${nf(r4(r * th))} = <b>${nf(ans)} cm</b>`))
    };
  }

  function S2() {
    const r = pick([4, 5, 6, 8, 10]);
    const th = pick([0.5, 0.8, 1.2, 1.5, 2]);
    const area = r4(0.5 * r * r * th);
    return {
      id: 'C-S2', sub: 'c-sektor', type: 'num', ans: th,
      q: L(`Luas sebuah sektor berjejari ${r} cm ialah ${nf(area)} cm<sup>2</sup>. Cari sudut sektor itu, dalam radian.`,
        `The area of a sector of radius ${r} cm is ${nf(area)} cm<sup>2</sup>. Find the angle of the sector, in radians.`),
      sol: lines(`${HALF}${R}<sup>2</sup>${TH} = ${nf(area)}`, `${HALF}(${r})<sup>2</sup>${TH} = ${nf(area)}`,
        `${TH} = ${fr('2(' + nf(area) + ')', r * r)} = <b>${th} rad</b>`)
    };
  }

  function S3() {
    const r = pick([6, 8, 10]);
    const th = pick([0.8, 1, 1.2, 1.5, 2]);
    const half = 0.5 * r * r;
    const sector = half * th;
    const tri = half * Math.sin(th);
    const degMode = half * (th - Math.sin(th * Math.PI / 180));
    return {
      id: 'C-S3', sub: 'c-tembereng', type: 'mcq',
      q: L(`Perentas <i>AB</i> sebuah bulatan berjejari ${r} cm mencangkum sudut ${th} rad di pusat <i>O</i>. Cari luas tembereng minor, dalam cm<sup>2</sup>, betul kepada 2 tempat perpuluhan.`,
        `The chord <i>AB</i> of a circle of radius ${r} cm subtends an angle of ${th} rad at the centre <i>O</i>. Find the area of the minor segment, in cm<sup>2</sup>, correct to 2 decimal places.`),
      opts: mcq(d2(sector - tri), [
        [d2(sector), 'c-temb-sektor'],
        [d2(degMode), 'c-mod-darjah'],
        [d2(tri), 'c-temb-segitiga']
      ]),
      sol: lines(L(`Luas tembereng = ${HALF}${R}<sup>2</sup>(${TH} − sin ${TH}), kalkulator dalam mod radian`,
        `Area of segment = ${HALF}${R}<sup>2</sup>(${TH} − sin ${TH}), calculator in radian mode`),
        `= ${HALF}(${r})<sup>2</sup>(${th} − sin ${th})`,
        `= ${half}(${th} − ${Math.sin(th).toFixed(4)})`,
        `= <b>${d2(sector - tri)} cm<sup>2</sup></b>`)
    };
  }

  function S4() {
    const r = pick([6, 9, 12, 18]);
    const deg = pick([20, 30, 40, 60, 80, 100, 120, 150]);
    return {
      id: 'C-S4', sub: 'c-lengkok', type: 'mcq',
      q: L(`Sebuah sektor berjejari ${r} cm mencangkum sudut ${deg}° di pusat bulatan. Cari panjang lengkok, dalam cm, dalam sebutan π.`,
        `A sector of radius ${r} cm subtends an angle of ${deg}° at the centre of the circle. Find the arc length, in cm, in terms of π.`),
      opts: mcq(piFrac(r * deg, 180), [
        [String(r * deg), 'c-tak-tukar'],
        [piFrac(r * deg, 360), 'c-rad-360'],
        [piFrac(r * r * deg, 360), 'c-rumus-luas']
      ]),
      sol: lines(L(`Tukar sudut kepada radian: ${deg}° = ${piFrac(deg, 180)} rad`, `Convert the angle to radians: ${deg}° = ${piFrac(deg, 180)} rad`),
        `${S} = ${R}${TH} = ${r} × ${piFrac(deg, 180)}`, `= <b>${piFrac(r * deg, 180)} cm</b>`)
    };
  }

  function S5() {
    const r = pick([6, 8, 10]);
    const th = pick([0.8, 1, 1.2, 1.5, 2]);
    const sector = 0.5 * r * r * th;
    const tri = 0.5 * r * r * Math.sin(th);
    return {
      id: 'C-S5', sub: 'c-tembereng', type: 'order',
      q: L(`Perentas <i>AB</i> sebuah bulatan berjejari ${r} cm mencangkum sudut ${th} rad di pusat <i>O</i>.<br>Susun langkah untuk mencari luas tembereng minor.`,
        `The chord <i>AB</i> of a circle of radius ${r} cm subtends an angle of ${th} rad at the centre <i>O</i>.<br>Arrange the steps to find the area of the minor segment.`),
      steps: [
        L(`Luas sektor <i>OAB</i> = ${HALF}(${r})<sup>2</sup>(${th}) = ${d2(sector)}`, `Area of sector <i>OAB</i> = ${HALF}(${r})<sup>2</sup>(${th}) = ${d2(sector)}`),
        L(`Luas segi tiga <i>OAB</i> = ${HALF}(${r})<sup>2</sup> sin ${th} = ${d2(tri)}`, `Area of triangle <i>OAB</i> = ${HALF}(${r})<sup>2</sup> sin ${th} = ${d2(tri)}`),
        L('Luas tembereng = luas sektor − luas segi tiga', 'Area of segment = area of sector − area of triangle'),
        `= ${d2(sector)} − ${d2(tri)}`,
        `= ${d2(Number(d2(sector)) - Number(d2(tri)))} cm<sup>2</sup>`
      ]
    };
  }

  function S6() {
    const r = ri(4, 10);
    const th = pick([0.5, 1, 1.5, 2, 2.5]);
    const P = r4(2 * r + r * th);
    const ans = r4(0.5 * r * r * th);
    return {
      id: 'C-S6', sub: 'c-sektor', type: 'num', ans: ans,
      q: L(`Perimeter sebuah sektor berjejari ${r} cm ialah ${nf(P)} cm. Cari luas sektor itu, dalam cm<sup>2</sup>.`,
        `The perimeter of a sector of radius ${r} cm is ${nf(P)} cm. Find the area of the sector, in cm<sup>2</sup>.`),
      sol: lines(`2(${r}) + ${r}${TH} = ${nf(P)}`, `${r}${TH} = ${nf(r4(P - 2 * r))} &nbsp;⟹&nbsp; ${TH} = ${th} rad`,
        `${A} = ${HALF}(${r})<sup>2</sup>(${th}) = <b>${nf(ans)} cm<sup>2</sup></b>`)
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function K1() {
    const r = ri(3, 6);
    const R2 = r + ri(2, 5);
    const th = pick([0.5, 0.8, 1.2, 1.5, 2]);
    const ans = r4(0.5 * th * (R2 * R2 - r * r));
    return {
      id: 'C-K1', sub: 'c-app', type: 'num', ans: ans,
      q: L(`Dua sektor sepusat <i>OAB</i> dan <i>OCD</i> masing-masing berjejari ${R2} cm dan ${r} cm, dan kedua-duanya mencangkum sudut ${th} rad di <i>O</i>.<br>Cari luas rantau di antara lengkok <i>AB</i> dan lengkok <i>CD</i>, dalam cm<sup>2</sup>.`,
        `Two concentric sectors <i>OAB</i> and <i>OCD</i> have radii ${R2} cm and ${r} cm respectively, and both subtend an angle of ${th} rad at <i>O</i>.<br>Find the area of the region between arc <i>AB</i> and arc <i>CD</i>, in cm<sup>2</sup>.`),
      sol: lines(L(`Luas = luas sektor besar − luas sektor kecil`, `Area = area of large sector − area of small sector`),
        `= ${HALF}(${R2})<sup>2</sup>(${th}) − ${HALF}(${r})<sup>2</sup>(${th})`,
        `= ${nf(r4(0.5 * R2 * R2 * th))} − ${nf(r4(0.5 * r * r * th))} = <b>${nf(ans)} cm<sup>2</sup></b>`)
    };
  }

  function K2() {
    const P = pick([20, 24, 32, 40, 48]);
    const ans = P * P / 16;
    return {
      id: 'C-K2', sub: 'c-app', type: 'num', ans: ans,
      q: L(`Seutas dawai sepanjang ${P} cm dibengkokkan untuk membentuk sebuah sektor bulatan. Cari luas maksimum, dalam cm<sup>2</sup>, sektor itu.`,
        `A wire of length ${P} cm is bent to form a sector of a circle. Find the maximum area, in cm<sup>2</sup>, of the sector.`),
      sol: lines(`2${R} + ${R}${TH} = ${P} &nbsp;⟹&nbsp; ${R}${TH} = ${P} − 2${R}`,
        `${A} = ${HALF}${R}<sup>2</sup>${TH} = ${HALF}${R}(${P} − 2${R}) = ${P / 2}${R} − ${R}<sup>2</sup>`,
        `${fr('d' + A, 'd' + R)} = ${P / 2} − 2${R} = 0 &nbsp;⟹&nbsp; ${R} = ${P / 4}`,
        L(`${fr('d<sup>2</sup>' + A, 'd' + R + '<sup>2</sup>')} = −2 &lt; 0, maka maksimum.`, `${fr('d<sup>2</sup>' + A, 'd' + R + '<sup>2</sup>')} = −2 &lt; 0, so it is a maximum.`),
        `${A} = ${P / 2}(${P / 4}) − (${P / 4})<sup>2</sup> = <b>${ans} cm<sup>2</sup></b>`)
    };
  }

  function K3() {
    const r = pick([4, 6, 8, 12]);
    const t = r * r / 4;
    const sector = piFrac(r * r, 6);
    return {
      id: 'C-K3', sub: 'c-tembereng', type: 'mcq',
      q: L(`Perentas <i>AB</i> sebuah bulatan berjejari ${r} cm mencangkum sudut 60° di pusat <i>O</i>. Cari luas tembereng minor, dalam cm<sup>2</sup>, dalam bentuk tepat.`,
        `The chord <i>AB</i> of a circle of radius ${r} cm subtends an angle of 60° at the centre <i>O</i>. Find the area of the minor segment, in cm<sup>2</sup>, in exact form.`),
      opts: mcq(`${sector} − ${t}${sqrtH(3)}`, [
        [sector, 'c-temb-sektor'],
        [`${sector} − ${2 * t}${sqrtH(3)}`, 'c-temb-segitiga'],
        [`${piFrac(r * r, 3)} − ${t}${sqrtH(3)}`, 'c-rumus-luas']
      ]),
      sol: lines(`60° = ${piFrac(1, 3)} rad, &nbsp;sin 60° = ${fr(sqrtH(3), 2)}`,
        L(`Luas sektor = ${HALF}(${r})<sup>2</sup>(${piFrac(1, 3)}) = ${sector}`, `Area of sector = ${HALF}(${r})<sup>2</sup>(${piFrac(1, 3)}) = ${sector}`),
        L(`Luas segi tiga = ${HALF}(${r})<sup>2</sup> sin 60° = ${t}${sqrtH(3)}`, `Area of triangle = ${HALF}(${r})<sup>2</sup> sin 60° = ${t}${sqrtH(3)}`),
        L(`Luas tembereng = <b>${sector} − ${t}${sqrtH(3)}</b>`, `Area of segment = <b>${sector} − ${t}${sqrtH(3)}</b>`))
    };
  }

  function K4() {
    const r = ri(4, 10);
    const th = pick(ANGLES);
    const s = r4(r * th);
    const area = r4(0.5 * r * r * th);
    return {
      id: 'C-K4', sub: 'c-sektor', type: 'num', ans: th,
      q: L(`Sebuah sektor mempunyai panjang lengkok ${nf(s)} cm dan luas ${nf(area)} cm<sup>2</sup>. Cari sudut sektor itu, dalam radian.`,
        `A sector has an arc length of ${nf(s)} cm and an area of ${nf(area)} cm<sup>2</sup>. Find the angle of the sector, in radians.`),
      sol: lines(`${A} = ${HALF}${R}<sup>2</sup>${TH} = ${HALF}${R}(${R}${TH}) = ${HALF}${R}${S}`,
        `${nf(area)} = ${HALF}${R}(${nf(s)}) &nbsp;⟹&nbsp; ${R} = ${r}`,
        `${TH} = ${fr(S, R)} = ${fr(nf(s), r)} = <b>${th} rad</b>`)
    };
  }

  function K5() {
    const r = pick([5, 6, 8, 10]);
    const th = pick([1, 1.2, 1.5, 2]);
    const arc = r * th;
    const chord = 2 * r * Math.sin(th / 2);
    return {
      id: 'C-K5', sub: 'c-tembereng', type: 'order',
      q: L(`Perentas <i>AB</i> sebuah bulatan berjejari ${r} cm mencangkum sudut ${th} rad di pusat <i>O</i>.<br>Susun langkah untuk mencari perimeter tembereng minor.`,
        `The chord <i>AB</i> of a circle of radius ${r} cm subtends an angle of ${th} rad at the centre <i>O</i>.<br>Arrange the steps to find the perimeter of the minor segment.`),
      steps: [
        L(`Panjang lengkok <i>AB</i> = ${r} × ${th} = ${d2(arc)}`, `Arc length <i>AB</i> = ${r} × ${th} = ${d2(arc)}`),
        L(`Panjang perentas <i>AB</i> = 2(${r}) sin ${fr(th, 2)} = ${d2(chord)}`, `Chord length <i>AB</i> = 2(${r}) sin ${fr(th, 2)} = ${d2(chord)}`),
        L('Perimeter tembereng = panjang lengkok + panjang perentas', 'Perimeter of segment = arc length + chord length'),
        `= ${d2(arc)} + ${d2(chord)}`,
        `= ${d2(Number(d2(arc)) + Number(d2(chord)))} cm`
      ]
    };
  }

  function K6() {
    const v = pick([[1, 3], [1, 4], [1, 6], [2, 5], [3, 8], [1, 5], [3, 10]]);
    const p = v[0];
    const q = v[1];
    return {
      id: 'C-K6', sub: 'c-radian', type: 'mcq',
      q: L(`Luas sebuah sektor ialah ${fr(p, q)} daripada luas bulatannya. Cari sudut sektor itu, dalam radian, dalam sebutan π.`,
        `The area of a sector is ${fr(p, q)} of the area of its circle. Find the angle of the sector, in radians, in terms of π.`),
      opts: mcq(piFrac(2 * p, q), [
        [piFrac(p, q), 'c-rad-360'],
        [piFrac(p, 2 * q), 'c-kira'],
        [piFrac(4 * p, q), 'c-kira']
      ]),
      sol: lines(`${fr(HALF + R + '<sup>2</sup>' + TH, 'π' + R + '<sup>2</sup>')} = ${fr(p, q)}`,
        `${fr(TH, '2π')} = ${fr(p, q)}`, `${TH} = <b>${piFrac(2 * p, q)} rad</b>`)
    };
  }

  registerTopic('T5B1', {
    subs: {
      'c-radian': L('Radian dan darjah', 'Radians and degrees'),
      'c-lengkok': L('Panjang lengkok dan perimeter', 'Arc length and perimeter'),
      'c-sektor': L('Luas sektor', 'Area of a sector'),
      'c-tembereng': L('Tembereng bulatan', 'Segment of a circle'),
      'c-app': L('Penyelesaian masalah sukatan membulat', 'Problem solving with circular measure')
    },
    errs: {
      'c-rad-360': L('Menggunakan 360° = π rad (sepatutnya 180° = π rad)', 'Used 360° = π rad (it should be 180° = π rad)'),
      'c-rad-songsang': L('Nisbah penukaran darjah kepada radian terbalik', 'Degree-to-radian conversion ratio inverted'),
      'c-tak-tukar': L('Sudut dalam darjah tidak ditukar kepada radian', 'Angle in degrees not converted to radians'),
      'c-rumus-luas': L('Rumus panjang lengkok dan luas sektor tertukar atau tidak lengkap', 'Arc length and sector area formulae mixed up or incomplete'),
      'c-temb-sektor': L('Luas segi tiga tidak ditolak daripada luas sektor', 'Area of the triangle not subtracted from the area of the sector'),
      'c-temb-segitiga': L('Luas segi tiga dikira dengan salah atau diberi sebagai jawapan', 'Area of the triangle calculated wrongly or given as the answer'),
      'c-mod-darjah': L('Kalkulator dalam mod darjah, bukan mod radian', 'Calculator in degree mode instead of radian mode'),
      'c-kira': L('Kesilapan pengiraan', 'Calculation slip')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();

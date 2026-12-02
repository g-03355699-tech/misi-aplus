'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 5 Bab 8 - Kinematik Gerakan Linear (Kinematics of Linear Motion)
   s = sesaran (m), v = halaju (m s⁻¹), a = pecutan (m s⁻²), t = masa (s)
   ===================================================================== */
(function () {
  const T = '<i>t</i>';
  const S = '<i>s</i>';
  const V = '<i>v</i>';
  const AC = '<i>a</i>';
  const O = '<i>O</i>';
  const DSDT = fr('d' + S, 'd' + T);
  const DVDT = fr('d' + V, 'd' + T);
  const INT = intH();
  const DT = ' d' + T;
  const MS = 'm s<sup>−1</sup>';
  const MS2 = 'm s<sup>−2</sup>';
  const pt = function (list) { return pterms(list, 't'); };
  const tm = function (m) { return m === 0 ? T : '(' + T + sg(-m) + ')'; };
  const intro = L(`Suatu zarah bergerak di sepanjang garis lurus melalui titik tetap ${O}.`,
    `A particle moves along a straight line passing through a fixed point ${O}.`);

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    const a = ri(1, 4);
    const b = nz(-6, 6);
    const k = ri(2, 5);
    const ans = a * k * k + b * k;
    return {
      id: 'KN-A1', sub: 'kn-sesaran', type: 'num', ans: ans,
      q: L(`${intro.bm} Sesarannya, ${S} m, dari ${O} pada masa ${T} saat diberi oleh ${S} = ${pt([[a, 2], [b, 1]])}. Cari sesaran zarah itu, dalam m, apabila ${T} = ${k}.`,
        `${intro.en} Its displacement, ${S} m, from ${O} at time ${T} seconds is given by ${S} = ${pt([[a, 2], [b, 1]])}. Find the displacement of the particle, in m, when ${T} = ${k}.`),
      sol: lines(`${S} = ${a === 1 ? '' : a}(${k})<sup>2</sup>${sg(b)}(${k})`, `= ${a * k * k}${sg(b * k)} = <b>${nf(ans)} m</b>`)
    };
  }

  function A2() {
    const a = ri(1, 2);
    const b = nz(-4, 4);
    const c = nz(-6, 6);
    const k = ri(1, 4);
    const ans = 3 * a * k * k + 2 * b * k + c;
    return {
      id: 'KN-A2', sub: 'kn-beza', type: 'num', ans: ans,
      q: L(`${intro.bm} Sesarannya diberi oleh ${S} = ${pt([[a, 3], [b, 2], [c, 1]])}. Cari halaju zarah itu, dalam ${MS}, apabila ${T} = ${k}.`,
        `${intro.en} Its displacement is given by ${S} = ${pt([[a, 3], [b, 2], [c, 1]])}. Find the velocity of the particle, in ${MS}, when ${T} = ${k}.`),
      sol: lines(`${V} = ${DSDT} = ${pt([[3 * a, 2], [2 * b, 1], [c, 0]])}`,
        L(`Apabila ${T} = ${k}: ${V} = <b>${nf(ans)} ${MS}</b>`, `When ${T} = ${k}: ${V} = <b>${nf(ans)} ${MS}</b>`))
    };
  }

  function A3() {
    const a = ri(1, 4);
    const b = nz(-8, 8);
    const c = ri(-6, 6);
    const k = ri(1, 5);
    const ans = 2 * a * k + b;
    return {
      id: 'KN-A3', sub: 'kn-beza', type: 'num', ans: ans,
      q: L(`${intro.bm} Halajunya, ${V} ${MS}, diberi oleh ${V} = ${pt([[a, 2], [b, 1], [c, 0]])}. Cari pecutan zarah itu, dalam ${MS2}, apabila ${T} = ${k}.`,
        `${intro.en} Its velocity, ${V} ${MS}, is given by ${V} = ${pt([[a, 2], [b, 1], [c, 0]])}. Find the acceleration of the particle, in ${MS2}, when ${T} = ${k}.`),
      sol: lines(`${AC} = ${DVDT} = ${pt([[2 * a, 1], [b, 0]])}`,
        L(`Apabila ${T} = ${k}: ${AC} = <b>${nf(ans)} ${MS2}</b>`, `When ${T} = ${k}: ${AC} = <b>${nf(ans)} ${MS2}</b>`))
    };
  }

  function A4() {
    const cases = [
      [L('berhenti seketika', 'is instantaneously at rest'), `${V} = 0`,
        L('Berhenti seketika bermaksud halaju sifar.', 'Instantaneously at rest means the velocity is zero.')],
      [L('mencapai halaju maksimum atau minimum', 'reaches its maximum or minimum velocity'), `${AC} = 0`,
        L(`Halaju maksimum atau minimum berlaku apabila ${DVDT} = 0.`, `Maximum or minimum velocity occurs when ${DVDT} = 0.`)],
      [L(`melalui titik ${O} semula`, `passes through the point ${O} again`), `${S} = 0`,
        L(`Di titik ${O}, sesaran dari ${O} ialah sifar.`, `At the point ${O}, the displacement from ${O} is zero.`)],
      [L('bergerak ke arah negatif (ke kiri)', 'moves in the negative direction (to the left)'), `${V} &lt; 0`,
        L('Arah gerakan ditentukan oleh tanda halaju.', 'The direction of motion is determined by the sign of the velocity.')]
    ];
    const idx = ri(0, 3);
    return {
      id: 'KN-A4', sub: 'kn-jarak', type: 'mcq',
      q: L(`Syarat manakah yang digunakan untuk mencari masa apabila zarah ${cases[idx][0].bm}?`,
        `Which condition is used to find the time when the particle ${cases[idx][0].en}?`),
      opts: mcq(cases[idx][1], cases.filter(function (c, i) { return i !== idx; }).map(function (c) { return [c[1], 'kn-syarat']; })),
      sol: lines(cases[idx][2], `<b>${cases[idx][1]}</b>`)
    };
  }

  function A5() {
    const pool = [
      [L('Halaju daripada sesaran', 'Velocity from displacement'), `${V} = ${DSDT}`],
      [L('Pecutan daripada halaju', 'Acceleration from velocity'), `${AC} = ${DVDT}`],
      [L('Sesaran daripada halaju', 'Displacement from velocity'), `${S} = ${INT} ${V}${DT}`],
      [L('Halaju daripada pecutan', 'Velocity from acceleration'), `${V} = ${INT} ${AC}${DT}`],
      [L('Berhenti seketika', 'Instantaneously at rest'), `${V} = 0`],
      [L('Halaju maksimum', 'Maximum velocity'), `${AC} = 0`]
    ];
    return {
      id: 'KN-A5', sub: 'kn-beza', type: 'match',
      q: L('Padankan setiap perkara dengan hubungan atau syaratnya.', 'Match each item with its relation or condition.'),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    const a = ri(1, 4);
    const b = nz(-6, 6);
    const k = ri(2, 5);
    const ans = a * k * k + b * k;
    return {
      id: 'KN-A6', sub: 'kn-kamir', type: 'num', ans: ans,
      q: L(`${intro.bm} Halajunya diberi oleh ${V} = ${pt([[2 * a, 1], [b, 0]])}, dan zarah itu berada di ${O} apabila ${T} = 0. Cari sesarannya, dalam m, apabila ${T} = ${k}.`,
        `${intro.en} Its velocity is given by ${V} = ${pt([[2 * a, 1], [b, 0]])}, and the particle is at ${O} when ${T} = 0. Find its displacement, in m, when ${T} = ${k}.`),
      sol: lines(`${S} = ${INT} (${pt([[2 * a, 1], [b, 0]])})${DT} = ${pt([[a, 2], [b, 1]])} + <i>c</i>`,
        L(`${T} = 0, ${S} = 0, maka <i>c</i> = 0`, `${T} = 0, ${S} = 0, so <i>c</i> = 0`),
        L(`Apabila ${T} = ${k}: ${S} = <b>${nf(ans)} m</b>`, `When ${T} = ${k}: ${S} = <b>${nf(ans)} m</b>`))
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function twoTimes() {
    let p;
    let q;
    do {
      p = ri(1, 4);
      q = ri(2, 7);
    } while (p >= q);
    return { p: p, q: q };
  }

  function S1() {
    const v = twoTimes();
    const expr = pt([[1, 2], [-(v.p + v.q), 1], [v.p * v.q, 0]]);
    return {
      id: 'KN-S1', sub: 'kn-jarak', type: 'num', ans: v.p,
      q: L(`${intro.bm} Halajunya diberi oleh ${V} = ${expr}. Cari masa, dalam saat, apabila zarah itu berhenti seketika buat <b>kali pertama</b>.`,
        `${intro.en} Its velocity is given by ${V} = ${expr}. Find the time, in seconds, when the particle is instantaneously at rest for the <b>first time</b>.`),
      sol: lines(L(`Berhenti seketika: ${V} = 0`, `Instantaneously at rest: ${V} = 0`), `${expr} = 0`,
        `${tm(v.p)}${tm(v.q)} = 0`, L(`${T} = <b>${v.p}</b> atau ${T} = ${v.q}`, `${T} = <b>${v.p}</b> or ${T} = ${v.q}`))
    };
  }

  function S2() {
    const b = nz(-6, 6);
    const v0 = nz(-8, 10);
    const k = ri(1, 4);
    const ans = 3 * k * k + b * k + v0;
    return {
      id: 'KN-S2', sub: 'kn-kamir', type: 'num', ans: ans,
      q: L(`${intro.bm} Pecutannya diberi oleh ${AC} = ${pt([[6, 1], [b, 0]])}, dan halaju awalnya ialah ${nf(v0)} ${MS}. Cari halaju zarah itu, dalam ${MS}, apabila ${T} = ${k}.`,
        `${intro.en} Its acceleration is given by ${AC} = ${pt([[6, 1], [b, 0]])}, and its initial velocity is ${nf(v0)} ${MS}. Find the velocity of the particle, in ${MS}, when ${T} = ${k}.`),
      sol: lines(`${V} = ${INT} (${pt([[6, 1], [b, 0]])})${DT} = ${pt([[3, 2], [b, 1]])} + <i>c</i>`,
        L(`${T} = 0, ${V} = ${nf(v0)}, maka <i>c</i> = ${nf(v0)}`, `${T} = 0, ${V} = ${nf(v0)}, so <i>c</i> = ${nf(v0)}`),
        `${V} = ${pt([[3, 2], [b, 1], [v0, 0]])}`,
        L(`Apabila ${T} = ${k}: ${V} = <b>${nf(ans)} ${MS}</b>`, `When ${T} = ${k}: ${V} = <b>${nf(ans)} ${MS}</b>`))
    };
  }

  function S3() {
    let a;
    let t0;
    let c;
    let vals;
    do {
      a = ri(1, 3);
      t0 = ri(2, 5);
      c = ri(1, 9);
      vals = [a * t0 * t0 + c, t0, c, 2 * a * t0];
    } while (new Set(vals).size < 4);
    const expr = pt([[-a, 2], [2 * a * t0, 1], [c, 0]]);
    return {
      id: 'KN-S3', sub: 'kn-beza', type: 'mcq',
      q: L(`${intro.bm} Halajunya diberi oleh ${V} = ${expr}. Cari halaju maksimum zarah itu, dalam ${MS}.`,
        `${intro.en} Its velocity is given by ${V} = ${expr}. Find the maximum velocity of the particle, in ${MS}.`),
      opts: mcq(String(vals[0]), [[String(vals[1]), 'kn-masa-nilai'], [String(vals[2]), 'kn-awal'], [String(vals[3]), 'kn-beza']]),
      sol: lines(L(`Halaju maksimum apabila ${AC} = ${DVDT} = 0`, `Maximum velocity when ${AC} = ${DVDT} = 0`),
        `${pt([[-2 * a, 1], [2 * a * t0, 0]])} = 0 &nbsp;⟹&nbsp; ${T} = ${t0}`,
        `${V} = −${a === 1 ? '' : a}(${t0})<sup>2</sup> + ${2 * a * t0}(${t0}) + ${c} = <b>${vals[0]} ${MS}</b>`)
    };
  }

  function S4() {
    const p = ri(1, 4);
    const ans = 6 * p;
    const expr = pt([[1, 3], [-3 * p, 2]]);
    return {
      id: 'KN-S4', sub: 'kn-beza', type: 'num', ans: ans,
      q: L(`${intro.bm} Sesarannya diberi oleh ${S} = ${expr}. Cari pecutan zarah itu, dalam ${MS2}, ketika ia berhenti seketika (${T} > 0).`,
        `${intro.en} Its displacement is given by ${S} = ${expr}. Find the acceleration of the particle, in ${MS2}, at the instant it is at rest (${T} > 0).`),
      sol: lines(`${V} = ${DSDT} = ${pt([[3, 2], [-6 * p, 1]])} = 3${T}${tm(2 * p)}`,
        L(`${V} = 0 dan ${T} > 0, maka ${T} = ${2 * p}`, `${V} = 0 and ${T} > 0, so ${T} = ${2 * p}`),
        `${AC} = ${DVDT} = ${pt([[6, 1], [-6 * p, 0]])}`,
        L(`Apabila ${T} = ${2 * p}: ${AC} = <b>${ans} ${MS2}</b>`, `When ${T} = ${2 * p}: ${AC} = <b>${ans} ${MS2}</b>`))
    };
  }

  function S5() {
    const b = nz(-4, 4) * 2;
    const v0 = nz(-6, 8);
    return {
      id: 'KN-S5', sub: 'kn-kamir', type: 'order',
      q: L(`${intro.bm} Pecutannya diberi oleh ${AC} = ${pt([[6, 1], [b, 0]])}. Apabila ${T} = 0, zarah itu berada di ${O} dengan halaju ${nf(v0)} ${MS}.<br>Susun langkah untuk mencari sesaran ${S} dalam sebutan ${T}.`,
        `${intro.en} Its acceleration is given by ${AC} = ${pt([[6, 1], [b, 0]])}. When ${T} = 0, the particle is at ${O} with a velocity of ${nf(v0)} ${MS}.<br>Arrange the steps to find the displacement ${S} in terms of ${T}.`),
      steps: [
        `${V} = ${INT} (${pt([[6, 1], [b, 0]])})${DT} = ${pt([[3, 2], [b, 1]])} + <i>c</i><sub>1</sub>`,
        L(`${T} = 0, ${V} = ${nf(v0)}, maka <i>c</i><sub>1</sub> = ${nf(v0)}`, `${T} = 0, ${V} = ${nf(v0)}, so <i>c</i><sub>1</sub> = ${nf(v0)}`),
        `${S} = ${INT} (${pt([[3, 2], [b, 1], [v0, 0]])})${DT} = ${pt([[1, 3], [b / 2, 2], [v0, 1]])} + <i>c</i><sub>2</sub>`,
        L(`${T} = 0, ${S} = 0, maka <i>c</i><sub>2</sub> = 0`, `${T} = 0, ${S} = 0, so <i>c</i><sub>2</sub> = 0`),
        `${S} = ${pt([[1, 3], [b / 2, 2], [v0, 1]])}`
      ]
    };
  }

  function S6() {
    const a = ri(1, 4);
    const b = nz(-5, 6);
    const n = ri(2, 5);
    const sn = a * n * n + b * n;
    const sp = a * (n - 1) * (n - 1) + b * (n - 1);
    const ans = sn - sp;
    return {
      id: 'KN-S6', sub: 'kn-sesaran', type: 'num', ans: ans,
      q: L(`${intro.bm} Sesarannya diberi oleh ${S} = ${pt([[a, 2], [b, 1]])}. Cari perubahan sesaran zarah itu, dalam m, dalam saat ke-${n}.`,
        `${intro.en} Its displacement is given by ${S} = ${pt([[a, 2], [b, 1]])}. Find the change in displacement of the particle, in m, during the ${ordEn(n)} second.`),
      sol: lines(L(`Saat ke-${n} ialah dari ${T} = ${n - 1} hingga ${T} = ${n}.`, `The ${ordEn(n)} second is from ${T} = ${n - 1} to ${T} = ${n}.`),
        `${S}<sub>${n}</sub> = ${nf(sn)}, &nbsp;${S}<sub>${n - 1}</sub> = ${nf(sp)}`,
        `${nf(sn)} − ${pn(sp)} = <b>${nf(ans)} m</b>`)
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function turnCase() {
    const p = ri(1, 4);
    const total = p + ri(1, 4);
    return { p: p, T: total, sp: -p * p, sT: total * total - 2 * p * total };
  }

  function K1() {
    const v = turnCase();
    const ans = v.p * v.p + (v.T - v.p) * (v.T - v.p);
    const expr = pt([[1, 2], [-2 * v.p, 1]]);
    return {
      id: 'KN-K1', sub: 'kn-jarak', type: 'num', ans: ans,
      q: L(`${intro.bm} Sesarannya diberi oleh ${S} = ${expr}. Cari <b>jumlah jarak</b>, dalam m, yang dilalui oleh zarah itu dalam ${v.T} saat pertama.`,
        `${intro.en} Its displacement is given by ${S} = ${expr}. Find the <b>total distance</b>, in m, travelled by the particle in the first ${v.T} seconds.`),
      sol: lines(`${V} = ${pt([[2, 1], [-2 * v.p, 0]])} = 0 &nbsp;⟹&nbsp; ${T} = ${v.p}`,
        L(`Zarah bertukar arah pada ${T} = ${v.p}.`, `The particle changes direction at ${T} = ${v.p}.`),
        `${S}<sub>0</sub> = 0, &nbsp;${S}<sub>${v.p}</sub> = ${nf(v.sp)}, &nbsp;${S}<sub>${v.T}</sub> = ${nf(v.sT)}`,
        L(`Jumlah jarak = |${nf(v.sp)} − 0| + |${nf(v.sT)} − (${nf(v.sp)})| = ${v.p * v.p} + ${(v.T - v.p) * (v.T - v.p)} = <b>${ans} m</b>`,
          `Total distance = |${nf(v.sp)} − 0| + |${nf(v.sT)} − (${nf(v.sp)})| = ${v.p * v.p} + ${(v.T - v.p) * (v.T - v.p)} = <b>${ans} m</b>`))
    };
  }

  function K2() {
    const u = pick([10, 20, 30, 40]);
    const ans = u * u / 20;
    return {
      id: 'KN-K2', sub: 'kn-app', type: 'num', ans: ans,
      q: L(`Sebiji bola dilontar tegak ke atas dari permukaan tanah. Tingginya, ${S} m, selepas ${T} saat diberi oleh ${S} = ${u}${T} − 5${T}<sup>2</sup>. Cari tinggi maksimum, dalam m, yang dicapai oleh bola itu.`,
        `A ball is thrown vertically upwards from the ground. Its height, ${S} m, after ${T} seconds is given by ${S} = ${u}${T} − 5${T}<sup>2</sup>. Find the maximum height, in m, reached by the ball.`),
      sol: lines(L(`Pada tinggi maksimum, ${V} = 0.`, `At the maximum height, ${V} = 0.`),
        `${V} = ${DSDT} = ${u} − 10${T} = 0 &nbsp;⟹&nbsp; ${T} = ${u / 10}`,
        `${S} = ${u}(${u / 10}) − 5(${u / 10})<sup>2</sup> = <b>${ans} m</b>`)
    };
  }

  function K3() {
    const v = twoTimes();
    const expr = pt([[1, 2], [-(v.p + v.q), 1], [v.p * v.q, 0]]);
    return {
      id: 'KN-K3', sub: 'kn-jarak', type: 'mcq',
      q: L(`${intro.bm} Halajunya diberi oleh ${V} = ${expr}. Cari julat masa apabila zarah itu bergerak ke arah negatif.`,
        `${intro.en} Its velocity is given by ${V} = ${expr}. Find the range of time during which the particle moves in the negative direction.`),
      opts: mcq(`${v.p} &lt; ${T} &lt; ${v.q}`, [
        [L(`0 ≤ ${T} &lt; ${v.p} atau ${T} > ${v.q}`, `0 ≤ ${T} &lt; ${v.p} or ${T} > ${v.q}`), 'kn-arah'],
        [`0 ≤ ${T} &lt; ${v.p}`, 'kn-separuh'],
        [`${T} > ${v.q}`, 'kn-separuh']
      ]),
      sol: lines(L(`Bergerak ke arah negatif: ${V} &lt; 0`, `Moving in the negative direction: ${V} &lt; 0`),
        `${tm(v.p)}${tm(v.q)} &lt; 0`,
        L('Graf kuadratik berbentuk ∪, jadi negatif di antara dua punca.', 'The quadratic graph is ∪-shaped, so it is negative between the two roots.'),
        `<b>${v.p} &lt; ${T} &lt; ${v.q}</b>`)
    };
  }

  function K4() {
    const m = ri(2, 6);
    const ans = m * m;
    const expr = pt([[1, 3], [-m, 2]]);
    return {
      id: 'KN-K4', sub: 'kn-sesaran', type: 'num', ans: ans,
      q: L(`${intro.bm} Sesarannya diberi oleh ${S} = ${expr}. Cari halaju zarah itu, dalam ${MS}, ketika ia melalui ${O} semula.`,
        `${intro.en} Its displacement is given by ${S} = ${expr}. Find the velocity of the particle, in ${MS}, at the instant it passes through ${O} again.`),
      sol: lines(L(`Melalui ${O} semula: ${S} = 0`, `Passing through ${O} again: ${S} = 0`),
        `${T}<sup>2</sup>${tm(m)} = 0 &nbsp;⟹&nbsp; ${T} = ${m} (${T} > 0)`,
        `${V} = ${DSDT} = ${pt([[3, 2], [-2 * m, 1]])}`,
        L(`Apabila ${T} = ${m}: ${V} = 3(${m})<sup>2</sup> − ${2 * m}(${m}) = <b>${ans} ${MS}</b>`, `When ${T} = ${m}: ${V} = 3(${m})<sup>2</sup> − ${2 * m}(${m}) = <b>${ans} ${MS}</b>`))
    };
  }

  function K5() {
    const v = turnCase();
    const expr = pt([[1, 2], [-2 * v.p, 1]]);
    const d1 = v.p * v.p;
    const d2 = (v.T - v.p) * (v.T - v.p);
    return {
      id: 'KN-K5', sub: 'kn-jarak', type: 'order',
      q: L(`${intro.bm} Sesarannya diberi oleh ${S} = ${expr}.<br>Susun langkah untuk mencari jumlah jarak yang dilalui dalam ${v.T} saat pertama.`,
        `${intro.en} Its displacement is given by ${S} = ${expr}.<br>Arrange the steps to find the total distance travelled in the first ${v.T} seconds.`),
      steps: [
        `${V} = ${DSDT} = ${pt([[2, 1], [-2 * v.p, 0]])}`,
        L(`${V} = 0 apabila ${T} = ${v.p} (zarah bertukar arah)`, `${V} = 0 when ${T} = ${v.p} (the particle changes direction)`),
        `${S}<sub>0</sub> = 0, &nbsp;${S}<sub>${v.p}</sub> = ${nf(v.sp)}, &nbsp;${S}<sub>${v.T}</sub> = ${nf(v.sT)}`,
        L(`Jumlah jarak = |${nf(v.sp)} − 0| + |${nf(v.sT)} − (${nf(v.sp)})|`, `Total distance = |${nf(v.sp)} − 0| + |${nf(v.sT)} − (${nf(v.sp)})|`),
        `= ${d1} + ${d2} = ${d1 + d2} m`
      ]
    };
  }

  function K6() {
    const m = ri(2, 5);
    const v0 = ri(1, 9);
    const ans = m * m + v0;
    return {
      id: 'KN-K6', sub: 'kn-kamir', type: 'num', ans: ans,
      q: L(`${intro.bm} Pecutannya diberi oleh ${AC} = ${2 * m} − 2${T}, dan halaju awalnya ialah ${v0} ${MS}. Cari halaju maksimum zarah itu, dalam ${MS}.`,
        `${intro.en} Its acceleration is given by ${AC} = ${2 * m} − 2${T}, and its initial velocity is ${v0} ${MS}. Find the maximum velocity of the particle, in ${MS}.`),
      sol: lines(`${V} = ${INT} (${2 * m} − 2${T})${DT} = ${2 * m}${T} − ${T}<sup>2</sup> + <i>c</i>`,
        L(`${T} = 0, ${V} = ${v0}, maka <i>c</i> = ${v0}`, `${T} = 0, ${V} = ${v0}, so <i>c</i> = ${v0}`),
        L(`Halaju maksimum apabila ${AC} = 0: ${T} = ${m}`, `Maximum velocity when ${AC} = 0: ${T} = ${m}`),
        `${V} = ${2 * m}(${m}) − (${m})<sup>2</sup> + ${v0} = <b>${ans} ${MS}</b>`)
    };
  }

  registerTopic('T5B8', {
    subs: {
      'kn-sesaran': L('Sesaran sebagai fungsi masa', 'Displacement as a function of time'),
      'kn-beza': L('Halaju dan pecutan melalui pembezaan', 'Velocity and acceleration by differentiation'),
      'kn-kamir': L('Halaju dan sesaran melalui pengamiran', 'Velocity and displacement by integration'),
      'kn-jarak': L('Berhenti seketika, arah gerakan dan jumlah jarak', 'Instantaneous rest, direction of motion and total distance'),
      'kn-app': L('Penyelesaian masalah kinematik', 'Problem solving with kinematics')
    },
    errs: {
      'kn-syarat': L('Syarat (s = 0, v = 0 atau a = 0) yang salah digunakan', 'Wrong condition (s = 0, v = 0 or a = 0) used'),
      'kn-masa-nilai': L('Memberi masa, bukan halaju yang diminta', 'Gave the time instead of the requested velocity'),
      'kn-awal': L('Memberi halaju awal, bukan halaju maksimum', 'Gave the initial velocity instead of the maximum velocity'),
      'kn-beza': L('Pembezaan atau penggantian nilai tidak lengkap', 'Differentiation or substitution incomplete'),
      'kn-arah': L('Julat arah gerakan terbalik (v > 0 disangka v < 0)', 'Direction range reversed (took v > 0 as v < 0)'),
      'kn-separuh': L('Hanya sebahagian julat diberi', 'Only part of the range given')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();

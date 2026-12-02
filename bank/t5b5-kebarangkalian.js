'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 5 Bab 5 - Taburan Kebarangkalian (Probability Distribution)
   Nilai P(Z > z) yang diperlukan diberi dalam soalan, jadi sifir normal tidak diperlukan.
   ===================================================================== */
(function () {
  const XV = '<i>X</i>';
  const Z = '<i>Z</i>';
  const N = '<i>n</i>';
  const P = '<i>p</i>';
  const Q = '<i>q</i>';
  const MU = '<i>μ</i>';
  const SG = '<i>σ</i>';
  const d4 = function (x) { return r4(x).toFixed(4); };
  const pr = function (inner) { return '<i>P</i>(' + inner + ')'; };
  const binom = function (n, p) { return XV + ' ~ <i>B</i>(' + n + ', ' + p + ')'; };
  const normal = function (mu, sd) { return XV + ' ~ <i>N</i>(' + mu + ', ' + sd + '<sup>2</sup>)'; };
  const pmf = function (n, p, r) { return ncr(n, r) * Math.pow(p, r) * Math.pow(1 - p, n - r); };
  const qOf = function (p) { return r4(1 - p); };
  const ZLIST = [0.5, 0.8, 1, 1.2, 1.5, 2];
  const TOL4 = 0.00015;

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    let parts;
    do {
      parts = [ri(1, 8), ri(1, 8), ri(1, 8), ri(1, 8)];
    } while (parts[0] + parts[1] + parts[2] + parts[3] !== 20);
    const miss = ri(0, 3);
    const cells = parts.map(function (v, i) { return i === miss ? '<i>k</i>' : nf(v / 20); });
    const known = parts.filter(function (v, i) { return i !== miss; }).map(function (v) { return nf(v / 20); });
    const ans = parts[miss] / 20;
    return {
      id: 'P-A1', sub: 'p-rawak', type: 'num', ans: ans, tol: 0.001,
      q: L(`Jadual menunjukkan taburan kebarangkalian bagi pemboleh ubah rawak diskret ${XV}.${tableH(XV + ' = <i>x</i>', [0, 1, 2, 3], pr(XV + ' = <i>x</i>'), cells)}Cari nilai <i>k</i>.`,
        `The table shows the probability distribution of a discrete random variable ${XV}.${tableH(XV + ' = <i>x</i>', [0, 1, 2, 3], pr(XV + ' = <i>x</i>'), cells)}Find the value of <i>k</i>.`),
      sol: lines(L('Jumlah semua kebarangkalian = 1', 'The sum of all probabilities = 1'),
        `<i>k</i> + ${known.join(' + ')} = 1`, `<i>k</i> = 1 − ${nf(r4(1 - ans))} = <b>${nf(ans)}</b>`)
    };
  }

  function A2() {
    const n = pick([10, 20, 25, 40, 50]);
    const p = pick([0.2, 0.3, 0.4, 0.5, 0.6]);
    const ans = r4(n * p);
    return {
      id: 'P-A2', sub: 'p-min', type: 'num', ans: ans, tol: 0.001,
      q: L(`Diberi ${binom(n, p)}. Cari min bagi ${XV}.`, `Given ${binom(n, p)}. Find the mean of ${XV}.`),
      sol: lines(L(`Min = ${N}${P}`, `Mean = ${N}${P}`), `= ${n} × ${p} = <b>${nf(ans)}</b>`)
    };
  }

  function A3() {
    let n;
    let r;
    do {
      n = ri(5, 8);
      r = ri(1, n - 1);
    } while (r === n - r);
    const p = pick([0.2, 0.3, 0.4, 0.6]);
    const q = qOf(p);
    const term = function (base, e) { return '(' + base + ')<sup>' + e + '</sup>'; };
    return {
      id: 'P-A3', sub: 'p-binomial', type: 'mcq',
      q: L(`Diberi ${binom(n, p)}. Ungkapan manakah yang mewakili ${pr(XV + ' = ' + r)}?`,
        `Given ${binom(n, p)}. Which expression represents ${pr(XV + ' = ' + r)}?`),
      opts: mcq(ncrH(n, r) + term(p, r) + term(q, n - r), [
        [ncrH(n, r) + term(p, n - r) + term(q, r), 'p-tukar-pq'],
        [term(p, r) + term(q, n - r), 'p-lupa-ncr'],
        [ncrH(n, r) + term(p, r), 'p-lupa-q']
      ]),
      sol: lines(`${pr(XV + ' = <i>r</i>')} = <sup><i>n</i></sup><i>C</i><sub><i>r</i></sub> ${P}<sup><i>r</i></sup> ${Q}<sup><i>n</i> − <i>r</i></sup>, &nbsp;${Q} = 1 − ${P}`,
        `${N} = ${n}, ${P} = ${p}, ${Q} = ${q}, <i>r</i> = ${r}`,
        `${pr(XV + ' = ' + r)} = <b>${ncrH(n, r)}${term(p, r)}${term(q, n - r)}</b>`)
    };
  }

  function A4() {
    const mu = pick([50, 60, 70]);
    const sd = pick([4, 5, 8, 10]);
    const k = pick([-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2]);
    const x = mu + k * sd;
    return {
      id: 'P-A4', sub: 'p-normal', type: 'num', ans: k, tol: 0.001,
      q: L(`Diberi ${normal(mu, sd)}. Cari skor-<i>z</i> bagi ${XV} = ${nf(x)}.`,
        `Given ${normal(mu, sd)}. Find the <i>z</i>-score of ${XV} = ${nf(x)}.`),
      sol: lines(`${Z} = ${fr(XV + ' − ' + MU, SG)}`, `= ${fr(nf(x) + ' − ' + mu, sd)} = <b>${nf(k)}</b>`)
    };
  }

  function A5() {
    const pool = [
      [L('Min taburan binomial', 'Mean of a binomial distribution'), `${N}${P}`],
      [L('Varians taburan binomial', 'Variance of a binomial distribution'), `${N}${P}${Q}`],
      [L('Sisihan piawai taburan binomial', 'Standard deviation of a binomial distribution'), sqrtH(N + P + Q)],
      [L('Skor-<i>z</i>', '<i>z</i>-score'), fr(XV + ' − ' + MU, SG)],
      [pr(XV + ' = <i>r</i>'), `<sup><i>n</i></sup><i>C</i><sub><i>r</i></sub> ${P}<sup><i>r</i></sup> ${Q}<sup><i>n</i> − <i>r</i></sup>`],
      [L('Jumlah semua kebarangkalian', 'Sum of all probabilities'), '1']
    ];
    return {
      id: 'P-A5', sub: 'p-min', type: 'match',
      q: L('Padankan setiap kuantiti dengan rumus atau nilainya.', 'Match each quantity with its formula or value.'),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    const n = pick([10, 20, 50, 100]);
    const p = pick([0.1, 0.2, 0.4, 0.5]);
    const q = qOf(p);
    const ans = r4(n * p * q);
    return {
      id: 'P-A6', sub: 'p-min', type: 'num', ans: ans, tol: 0.001,
      q: L(`Diberi ${binom(n, p)}. Cari varians bagi ${XV}.`, `Given ${binom(n, p)}. Find the variance of ${XV}.`),
      sol: lines(L(`Varians = ${N}${P}${Q}`, `Variance = ${N}${P}${Q}`), `${Q} = 1 − ${p} = ${q}`, `= ${n} × ${p} × ${q} = <b>${nf(ans)}</b>`)
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    const n = pick([4, 5, 6]);
    const p = pick([0.2, 0.3, 0.4, 0.5, 0.6]);
    const r = ri(1, n - 1);
    const q = qOf(p);
    const ans = r4(pmf(n, p, r));
    return {
      id: 'P-S1', sub: 'p-binomial', type: 'num', ans: ans, tol: TOL4,
      q: L(`Diberi ${binom(n, p)}. Cari ${pr(XV + ' = ' + r)}, betul kepada 4 tempat perpuluhan.`,
        `Given ${binom(n, p)}. Find ${pr(XV + ' = ' + r)}, correct to 4 decimal places.`),
      sol: lines(`${pr(XV + ' = ' + r)} = ${ncrH(n, r)}(${p})<sup>${r}</sup>(${q})<sup>${n - r}</sup>`,
        `= ${ncr(n, r)} × ${nf(r4(Math.pow(p, r)))} × ${nf(r4(Math.pow(q, n - r)))}`, `= <b>${d4(ans)}</b>`)
    };
  }

  function S2() {
    let n;
    let p;
    let vals;
    do {
      n = ri(4, 8);
      p = pick([0.1, 0.2, 0.25, 0.3, 0.4]);
      const q = 1 - p;
      vals = [1 - Math.pow(q, n), Math.pow(q, n), n * p * Math.pow(q, n - 1), 1 - Math.pow(q, n - 1)].map(d4);
    } while (new Set(vals).size < 4);
    const q = qOf(p);
    return {
      id: 'P-S2', sub: 'p-binomial', type: 'mcq',
      q: L(`Kebarangkalian seorang pemanah mengenai sasaran bagi setiap panahan ialah ${p}. Dia memanah sebanyak ${n} kali.<br>Cari kebarangkalian bahawa dia mengenai sasaran sekurang-kurangnya sekali.`,
        `The probability that an archer hits the target on each shot is ${p}. He shoots ${n} times.<br>Find the probability that he hits the target at least once.`),
      opts: mcq(vals[0], [[vals[1], 'p-pelengkap'], [vals[2], 'p-sekurang'], [vals[3], 'p-kira']]),
      sol: lines(`${binom(n, p)}, ${Q} = ${q}`,
        `${pr(XV + ' ≥ 1')} = 1 − ${pr(XV + ' = 0')}`,
        `= 1 − (${q})<sup>${n}</sup>`, `= 1 − ${d4(Math.pow(q, n))} = <b>${vals[0]}</b>`)
    };
  }

  function S3() {
    const z = pick(ZLIST);
    const v = r4(normQ(z));
    const kind = pick(['lt', 'between', 'half']);
    let ask;
    let ans;
    let work;
    if (kind === 'lt') {
      ask = pr(Z + ' &lt; ' + z);
      ans = r4(1 - v);
      work = [`${ask} = 1 − ${pr(Z + ' > ' + z)}`, `= 1 − ${d4(v)} = <b>${d4(ans)}</b>`];
    } else if (kind === 'between') {
      ask = pr('−' + z + ' &lt; ' + Z + ' &lt; ' + z);
      ans = r4(1 - 2 * v);
      work = [`${ask} = 1 − 2${pr(Z + ' > ' + z)}`, `= 1 − 2(${d4(v)}) = <b>${d4(ans)}</b>`];
    } else {
      ask = pr('0 &lt; ' + Z + ' &lt; ' + z);
      ans = r4(0.5 - v);
      work = [`${ask} = 0.5 − ${pr(Z + ' > ' + z)}`, `= 0.5 − ${d4(v)} = <b>${d4(ans)}</b>`];
    }
    return {
      id: 'P-S3', sub: 'p-normal', type: 'num', ans: ans, tol: TOL4,
      q: L(`${Z} ialah pemboleh ubah rawak normal piawai. Diberi ${pr(Z + ' > ' + z)} = ${d4(v)}. Cari ${ask}.`,
        `${Z} is a standard normal random variable. Given ${pr(Z + ' > ' + z)} = ${d4(v)}. Find ${ask}.`),
      sol: lines.apply(null, [L('Graf taburan normal piawai adalah simetri pada <i>Z</i> = 0 dan jumlah luas di bawahnya ialah 1.',
        'The standard normal curve is symmetrical about <i>Z</i> = 0 and the total area under it is 1.')].concat(work))
    };
  }

  function S4() {
    const v = pick([[10, 0.2], [10, 0.4], [20, 0.2], [20, 0.5], [25, 0.2], [25, 0.4], [25, 0.6], [50, 0.2], [50, 0.4], [50, 0.8]]);
    const n = v[0];
    const p = v[1];
    const q = qOf(p);
    const mean = r4(n * p);
    const vari = r4(n * p * q);
    return {
      id: 'P-S4', sub: 'p-min', type: 'num', ans: n,
      q: L(`Pemboleh ubah rawak ${XV} ~ <i>B</i>(${N}, ${P}) mempunyai min ${nf(mean)} dan varians ${nf(vari)}. Cari nilai ${N}.`,
        `The random variable ${XV} ~ <i>B</i>(${N}, ${P}) has a mean of ${nf(mean)} and a variance of ${nf(vari)}. Find the value of ${N}.`),
      sol: lines(`${N}${P} = ${nf(mean)}, &nbsp;${N}${P}${Q} = ${nf(vari)}`,
        `${Q} = ${fr(nf(vari), nf(mean))} = ${q} &nbsp;⟹&nbsp; ${P} = ${p}`,
        `${N} = ${fr(nf(mean), p)} = <b>${n}</b>`)
    };
  }

  function S5() {
    const mu = pick([50, 60, 70, 100]);
    const sd = pick([4, 5, 8, 10]);
    const z = pick([0.5, 1, 1.5, 2]);
    const x = mu + z * sd;
    const v = r4(normQ(z));
    return {
      id: 'P-S5', sub: 'p-normal', type: 'order',
      q: L(`Diberi ${normal(mu, sd)} dan ${pr(Z + ' > ' + z)} = ${d4(v)}.<br>Susun langkah untuk mencari ${pr(XV + ' > ' + nf(x))}.`,
        `Given ${normal(mu, sd)} and ${pr(Z + ' > ' + z)} = ${d4(v)}.<br>Arrange the steps to find ${pr(XV + ' > ' + nf(x))}.`),
      steps: [
        `${MU} = ${mu}, &nbsp;${SG} = ${sd}`,
        `${Z} = ${fr(XV + ' − ' + MU, SG)}`,
        `${pr(XV + ' > ' + nf(x))} = ${pr(Z + ' > ' + fr(nf(x) + ' − ' + mu, sd))}`,
        `= ${pr(Z + ' > ' + z)}`,
        `= ${d4(v)}`
      ]
    };
  }

  function S6() {
    const n = pick([4, 5]);
    const p = pick([0.1, 0.2, 0.3, 0.4]);
    const q = qOf(p);
    const p0 = pmf(n, p, 0);
    const p1 = pmf(n, p, 1);
    const ans = r4(p0 + p1);
    return {
      id: 'P-S6', sub: 'p-binomial', type: 'num', ans: ans, tol: TOL4,
      q: L(`Diberi ${binom(n, p)}. Cari ${pr(XV + ' ≤ 1')}, betul kepada 4 tempat perpuluhan.`,
        `Given ${binom(n, p)}. Find ${pr(XV + ' ≤ 1')}, correct to 4 decimal places.`),
      sol: lines(`${pr(XV + ' ≤ 1')} = ${pr(XV + ' = 0')} + ${pr(XV + ' = 1')}`,
        `= (${q})<sup>${n}</sup> + ${ncrH(n, 1)}(${p})(${q})<sup>${n - 1}</sup>`,
        `= ${d4(p0)} + ${d4(p1)} = <b>${d4(ans)}</b>`)
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function K1() {
    const mu = pick([50, 60, 100]);
    const sd = pick([5, 10]);
    let z1;
    let z2;
    do {
      z1 = pick([0.5, 1, 1.5, 2]);
      z2 = pick([0.5, 1, 1.5, 2]);
    } while (z1 === z2);
    const q1 = r4(normQ(z1));
    const q2 = r4(normQ(z2));
    const a = mu - z1 * sd;
    const b = mu + z2 * sd;
    const ans = r4(1 - q1 - q2);
    const ask = pr(nf(a) + ' &lt; ' + XV + ' &lt; ' + nf(b));
    return {
      id: 'P-K1', sub: 'p-normal', type: 'num', ans: ans, tol: TOL4,
      q: L(`Diberi ${normal(mu, sd)}, ${pr(Z + ' > ' + z1)} = ${d4(q1)} dan ${pr(Z + ' > ' + z2)} = ${d4(q2)}.<br>Cari ${ask}.`,
        `Given ${normal(mu, sd)}, ${pr(Z + ' > ' + z1)} = ${d4(q1)} and ${pr(Z + ' > ' + z2)} = ${d4(q2)}.<br>Find ${ask}.`),
      sol: lines(`${ask} = ${pr(fr(nf(a) + ' − ' + mu, sd) + ' &lt; ' + Z + ' &lt; ' + fr(nf(b) + ' − ' + mu, sd))}`,
        `= ${pr('−' + z1 + ' &lt; ' + Z + ' &lt; ' + z2)}`,
        `= 1 − ${pr(Z + ' > ' + z1)} − ${pr(Z + ' > ' + z2)}`,
        `= 1 − ${d4(q1)} − ${d4(q2)} = <b>${d4(ans)}</b>`)
    };
  }

  function K2() {
    const mu = pick([50, 60, 70, 100]);
    const sd = pick([4, 5, 8, 10]);
    const z = pick(ZLIST);
    const v = r4(normQ(z));
    const upper = Math.random() < 0.5;
    const ans = r4(upper ? mu + z * sd : mu - z * sd);
    const cond = upper ? pr(XV + ' > <i>t</i>') : pr(XV + ' &lt; <i>t</i>');
    return {
      id: 'P-K2', sub: 'p-normal', type: 'num', ans: ans, tol: 0.01,
      q: L(`Diberi ${normal(mu, sd)} dan ${pr(Z + ' > ' + z)} = ${d4(v)}.<br>Cari nilai <i>t</i> jika ${cond} = ${d4(v)}.`,
        `Given ${normal(mu, sd)} and ${pr(Z + ' > ' + z)} = ${d4(v)}.<br>Find the value of <i>t</i> if ${cond} = ${d4(v)}.`),
      sol: upper
        ? lines(`${pr(XV + ' > <i>t</i>')} = ${pr(Z + ' > ' + z)}`, `${fr('<i>t</i> − ' + mu, sd)} = ${z}`,
          `<i>t</i> = ${mu} + ${z}(${sd}) = <b>${nf(ans)}</b>`)
        : lines(L(`Secara simetri, ${pr(Z + ' &lt; −' + z)} = ${pr(Z + ' > ' + z)} = ${d4(v)}`,
          `By symmetry, ${pr(Z + ' &lt; −' + z)} = ${pr(Z + ' > ' + z)} = ${d4(v)}`),
          `${fr('<i>t</i> − ' + mu, sd)} = −${z}`, `<i>t</i> = ${mu} − ${z}(${sd}) = <b>${nf(ans)}</b>`)
    };
  }

  function K3() {
    let n;
    let p;
    let vals;
    let p0;
    let p1;
    do {
      n = ri(5, 8);
      p = pick([0.1, 0.2, 0.25, 0.3]);
      p0 = pmf(n, p, 0);
      p1 = pmf(n, p, 1);
      vals = [1 - p0 - p1, 1 - p0, p0 + p1, 1 - p0 - p1 - pmf(n, p, 2)].map(d4);
    } while (new Set(vals).size < 4);
    const q = qOf(p);
    return {
      id: 'P-K3', sub: 'p-app', type: 'mcq',
      q: L(`Kebarangkalian sebiji mentol yang dihasilkan oleh sebuah kilang rosak ialah ${p}. Sebanyak ${n} biji mentol dipilih secara rawak.<br>Cari kebarangkalian bahawa sekurang-kurangnya 2 biji mentol rosak.`,
        `The probability that a bulb produced by a factory is defective is ${p}. A total of ${n} bulbs are chosen at random.<br>Find the probability that at least 2 bulbs are defective.`),
      opts: mcq(vals[0], [[vals[1], 'p-sekurang'], [vals[2], 'p-pelengkap'], [vals[3], 'p-sekurang']]),
      sol: lines(`${binom(n, p)}, ${Q} = ${q}`,
        `${pr(XV + ' ≥ 2')} = 1 − ${pr(XV + ' = 0')} − ${pr(XV + ' = 1')}`,
        `= 1 − (${q})<sup>${n}</sup> − ${ncrH(n, 1)}(${p})(${q})<sup>${n - 1}</sup>`,
        `= 1 − ${d4(p0)} − ${d4(p1)} = <b>${vals[0]}</b>`)
    };
  }

  function K4() {
    let mu;
    let sd;
    let z;
    let v;
    let total;
    let expected;
    do {
      mu = pick([50, 60, 250]);
      sd = pick([4, 5, 10]);
      z = pick(ZLIST);
      v = r4(normQ(z));
      total = pick([200, 500, 1000]);
      expected = total * v;
    } while (Math.abs(expected - Math.floor(expected) - 0.5) < 0.06);
    const x = r4(mu + z * sd);
    const ans = Math.round(expected);
    return {
      id: 'P-K4', sub: 'p-app', type: 'num', ans: ans, tol: 0.5,
      q: L(`Jisim sebiji mangga dari sebuah dusun bertaburan normal dengan min ${mu} g dan sisihan piawai ${sd} g. Diberi ${pr(Z + ' > ' + z)} = ${d4(v)}.<br>Daripada ${total} biji mangga, anggarkan bilangan mangga yang jisimnya melebihi ${nf(x)} g. (Bundarkan kepada integer terdekat.)`,
        `The mass of a mango from an orchard is normally distributed with a mean of ${mu} g and a standard deviation of ${sd} g. Given ${pr(Z + ' > ' + z)} = ${d4(v)}.<br>Out of ${total} mangoes, estimate the number of mangoes with a mass of more than ${nf(x)} g. (Round off to the nearest integer.)`),
      sol: lines(`${pr(XV + ' > ' + nf(x))} = ${pr(Z + ' > ' + fr(nf(x) + ' − ' + mu, sd))} = ${pr(Z + ' > ' + z)} = ${d4(v)}`,
        L(`Bilangan mangga = ${total} × ${d4(v)} = ${nf(r4(expected))}`, `Number of mangoes = ${total} × ${d4(v)} = ${nf(r4(expected))}`),
        `≈ <b>${ans}</b>`)
    };
  }

  function K5() {
    const p = pick([0.1, 0.2, 0.3, 0.4]);
    const target = pick([0.9, 0.95, 0.99]);
    const q = qOf(p);
    const bound = r4(1 - target);
    const exact = Math.log(bound) / Math.log(q);
    const n = Math.ceil(exact);
    return {
      id: 'P-K5', sub: 'p-app', type: 'order',
      q: L(`Kebarangkalian satu percubaan berjaya ialah ${p}. Susun langkah untuk mencari bilangan percubaan minimum, ${N}, supaya kebarangkalian mendapat sekurang-kurangnya satu kejayaan melebihi ${target}.`,
        `The probability that a trial is successful is ${p}. Arrange the steps to find the minimum number of trials, ${N}, such that the probability of getting at least one success is more than ${target}.`),
      steps: [
        `1 − ${pr(XV + ' = 0')} > ${target}`,
        `1 − (${q})<sup>${N}</sup> > ${target}`,
        `(${q})<sup>${N}</sup> &lt; ${bound}`,
        `${N} > ${fr(lg(10, bound), lg(10, q))} = ${exact.toFixed(2)}`,
        `${N} = ${n}`
      ]
    };
  }

  function K6() {
    const v = pick([[25, 0.2, 2], [100, 0.5, 5], [100, 0.2, 4], [100, 0.1, 3], [64, 0.5, 4], [36, 0.5, 3], [16, 0.5, 2],
      [100, 0.8, 4], [100, 0.9, 3], [25, 0.8, 2]]);
    const n = v[0];
    const p = v[1];
    const sd = v[2];
    const mean = r4(n * p);
    const q = qOf(p);
    return {
      id: 'P-K6', sub: 'p-min', type: 'num', ans: p, tol: 0.001,
      q: L(`Pemboleh ubah rawak ${XV} ~ <i>B</i>(${N}, ${P}) mempunyai min ${nf(mean)} dan sisihan piawai ${sd}. Cari nilai ${P}.`,
        `The random variable ${XV} ~ <i>B</i>(${N}, ${P}) has a mean of ${nf(mean)} and a standard deviation of ${sd}. Find the value of ${P}.`),
      sol: lines(L(`Varians = ${sd}<sup>2</sup> = ${sd * sd}`, `Variance = ${sd}<sup>2</sup> = ${sd * sd}`),
        `${N}${P} = ${nf(mean)}, &nbsp;${N}${P}${Q} = ${sd * sd}`,
        `${Q} = ${fr(sd * sd, nf(mean))} = ${q}`, `${P} = 1 − ${q} = <b>${p}</b>`)
    };
  }

  registerTopic('T5B5', {
    subs: {
      'p-rawak': L('Pemboleh ubah rawak diskret', 'Discrete random variables'),
      'p-binomial': L('Taburan binomial', 'Binomial distribution'),
      'p-min': L('Min, varians dan sisihan piawai taburan binomial', 'Mean, variance and standard deviation of a binomial distribution'),
      'p-normal': L('Taburan normal dan skor-z', 'Normal distribution and z-scores'),
      'p-app': L('Penyelesaian masalah taburan kebarangkalian', 'Problem solving with probability distributions')
    },
    errs: {
      'p-tukar-pq': L('Kebarangkalian berjaya (p) dan gagal (q) tertukar', 'Probabilities of success (p) and failure (q) swapped'),
      'p-lupa-ncr': L('Lupa pekali gabungan ⁿCᵣ', 'Forgot the combination coefficient ⁿCᵣ'),
      'p-lupa-q': L('Lupa faktor kebarangkalian gagal q', 'Forgot the failure probability factor q'),
      'p-pelengkap': L('Peristiwa pelengkap dikira, bukan peristiwa yang diminta', 'Found the complement instead of the required event'),
      'p-sekurang': L('Tafsiran "sekurang-kurangnya" salah', 'Misinterpreted "at least"'),
      'p-kira': L('Kesilapan pengiraan (kuasa atau bilangan percubaan)', 'Calculation slip (power or number of trials)')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();

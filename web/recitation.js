// Comparaison d'une récitation avec le texte du Coran, et repérage des règles de tajwid.
// Aucune IA ici : seulement des règles fixes sur les lettres, toujours le même résultat pour la même entrée.
const RECIT = (() => {
  const SIGNES = /[ؐ-ؚـً-ٰٟۖ-ۭ࣐-ࣿ]/g;
  // consonnes seules : l'écriture du Coran et l'écriture courante notent différemment les alifs et les hamzas
  const os = t => t.replace(/[وى]ٰ/g, '').replace(SIGNES, '').replace(/ة/g, 'ه').replace(/[ء-اىٱ-ٳٵ]/g, '').replace(/ی/g, 'ي').replace(/ک/g, 'ك').replace(/[^ب-ي]/g, '');
  const mots = t => t.split(/\s+/).filter(m => /[ء-يٱ]/.test(m));
  // lettres isolées du début de certaines sourates : on prononce le nom de chaque lettre
  const NOMS = { الم: 'الف لام ميم', المص: 'الف لام ميم صاد', الر: 'الف لام را', المر: 'الف لام ميم را', كهيعص: 'كاف ها يا عين صاد', طه: 'طا ها', طسم: 'طا سين ميم', طس: 'طا سين', يس: 'يا سين', ص: 'صاد', حم: 'حا ميم', عسق: 'عين سين قاف', ق: 'قاف', ن: 'نون' };
  const OUVRE = new Set([2, 3, 7, 10, 11, 12, 13, 14, 15, 19, 20, 26, 27, 28, 29, 30, 31, 32, 36, 38, 40, 41, 42, 43, 44, 45, 46, 50, 68]);
  const suite = (liste) => { const r = []; liste.forEach((m, i) => { for (const c of m) if (!r.length || r[r.length - 1].c !== c) r.push({ c, i }); }); return r; };

  function compare(texte, entendu, s = 0, v = 0) {
    const M = mots(texte), E = M.map((m, i) => { const nu = m.replace(SIGNES, '').replace(/ٱ/g, 'ا'); return i === 0 && ((v === 1 && OUVRE.has(s)) || (s === 42 && v === 2)) && NOMS[nu] ? os(NOMS[nu]) : os(m); });
    const A = suite(E), B = suite([os(entendu)]), n = A.length, k = B.length;
    const D = Array.from({ length: n + 1 }, (_, i) => Array(k + 1).fill(0).map((_, j) => i ? (j ? 0 : i) : j));
    for (let i = 1; i <= n; i++) for (let j = 1; j <= k; j++) D[i][j] = Math.min(D[i - 1][j - 1] + (A[i - 1].c === B[j - 1].c ? 0 : 1.1), D[i - 1][j] + 1, D[i][j - 1] + 1);
    const bon = M.map(() => 0), tot = M.map(() => 0), change = {}; A.forEach(a => tot[a.i]++);
    let i = n, j = k, plus = 0, ajouts = 0;
    const clot = () => { if (plus >= 3) ajouts++; plus = 0; };
    while (i || j) {
      if (i && j && Math.abs(D[i][j] - D[i - 1][j - 1] - (A[i - 1].c === B[j - 1].c ? 0 : 1.1)) < 1e-9) { clot(); if (A[i - 1].c === B[j - 1].c) bon[A[i - 1].i]++; else { const z = A[i - 1].c + B[j - 1].c; (change[z] ||= new Set()).add(A[i - 1].i); } i--; j--; }
      else if (j && Math.abs(D[i][j] - D[i][j - 1] - 1) < 1e-9) { plus++; j--; } else { clot(); i--; }
    }
    clot();
    const etats = M.map((_, x) => !tot[x] ? 'neutre' : bon[x] / tot[x] >= .75 ? 'bien' : bon[x] / tot[x] >= .5 ? 'presque' : 'rate');
    const lettres = Object.entries(change).filter(([z]) => VOISINES.some(g => g.includes(z[0]) && g.includes(z[1])));
    lettres.forEach(([, w]) => w.forEach(x => { if (etats[x] === 'bien') etats[x] = 'presque'; }));
    const compte = etats.filter(e => e !== 'neutre'), pts = compte.reduce((a, e) => a + (e === 'bien' ? 1 : e === 'presque' ? .5 : 0), 0);
    const note = k && compte.length ? Math.max(0, Math.round(100 * pts / compte.length) - Math.min(20, 5 * ajouts)) : 0;
    return { note, ajouts, mots: M.map((m, x) => ({ m, e: etats[x] })), lettres: lettres.map(([z, w]) => ({ attendu: z[0], entendu: z[1], mots: [...w].map(x => M[x]) })) };
  }
  // lettres proches que l'on confond souvent
  const VOISINES = ['حهخ', 'سصثز', 'تطد', 'ذزظض', 'قكغ', 'دض', 'ذث', 'عحغ', 'ظضد'];

  const VOY = /[ًَُِّ-ࣰٍٖٗٞ-ࣲ]/, TAN = /[ً-ࣰٍٖٗٞ-ࣲ]/;
  const REGLES = {
    madd: ['Allongement marqué (madd)', 'Le petit trait ondulé au-dessus de la lettre demande d\'allonger plus que 2 temps, en général 4 ou 5, et 6 dans certains cas.'],
    ghunna: ['Nasalisation (ghounna)', 'Sur un noun ou un mim avec chadda, garde le son dans le nez environ 2 temps.'],
    qalqala: ['Rebond (qalqala)', 'Les lettres ق ط ب ج د sans voyelle, ou quand on s\'arrête dessus, ont un petit rebond.'],
    ikhfa: ['Noun caché (ikhfa)', 'Le noun sans voyelle ou le tanwin se prononce à moitié, dans le nez, avant de passer à la lettre suivante.'],
    idgham: ['Fusion (idgham)', 'Le noun sans voyelle ou le tanwin se fond dans la lettre suivante : ي ر م ل و ن.'],
    iqlab: ['Noun changé en mim (iqlab)', 'Devant un ب, le noun sans voyelle ou le tanwin se prononce comme un mim léger.'],
    izhar: ['Noun clair (idhhar)', 'Devant ء ه ع ح غ خ, le noun sans voyelle ou le tanwin se prononce clairement.'],
    chafawi: ['Mim sans voyelle', 'Devant un ب, le mim est léger avec un son dans le nez ; devant un autre م, les deux se fondent.']
  };
  function regles(texte) {
    const L = []; mots(texte).forEach((m, w) => { for (const c of m) { if (SIGNES.test(c)) { SIGNES.lastIndex = 0; if (L.length) L[L.length - 1].s += c; } else if (/[ء-يٱ]/.test(c)) L.push({ c, s: '', w, m }); SIGNES.lastIndex = 0; } });
    const R = {}; const note = (k, x) => { (R[k] ||= []).includes(x.m) || R[k].push(x.m); };
    L.forEach((x, i) => {
      let y = L[i + 1]; const tan = TAN.test(x.s), petitMim = /[ۭۢ]/.test(x.s);
      if (tan && y && y.w === x.w && /[اىٱ]/.test(y.c)) y = L[i + 2];
      if (x.s.includes('ٓ')) note('madd', x);
      if ((x.c === 'ن' || x.c === 'م') && x.s.includes('ّ')) note('ghunna', x);
      if ('قطبجد'.includes(x.c) && (/[ْۡ]/.test(x.s) || i === L.length - 1)) note('qalqala', x);
      if (!y) return;
      if (petitMim && x.c !== 'م') return note('iqlab', x);
      if ((x.c === 'ن' && !VOY.test(x.s) && !x.s.includes('ٓ')) || tan) {
        const z = y.c; if (z === 'ب') note('iqlab', x); else if ('يرملون'.includes(z) && y.w !== x.w) note('idgham', x); else if ('ءأإآؤئهعحغخٱ'.includes(z) || 'يرملون'.includes(z)) { if (!(z === 'ٱ')) note('izhar', x); } else note('ikhfa', x);
      }
      if (x.c === 'م' && !VOY.test(x.s) && !x.s.includes('ٓ') && (y.c === 'ب' || y.c === 'م')) note('chafawi', x);
    });
    return Object.keys(REGLES).filter(k => R[k]).map(k => ({ k, nom: REGLES[k][0], quoi: REGLES[k][1], mots: R[k] }));
  }
  return { compare, regles, os, mots };
})();
if (typeof module !== 'undefined') module.exports = RECIT;

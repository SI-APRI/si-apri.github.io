import {creer} from './resultats/commun_scores/grille.js';

const DOSSIER = 'data/resultats/scores/';

export async function donneesPortrait(apri) {
 const meta = await apri.donnees(DOSSIER + 'meta.json');
 const dimensions = await Promise.all(meta.dims.map(async dimension => {
  if (!dimension.n_ind) return {dimension, scores: null};
  const cible = await apri.donneesBrutes(DOSSIER + 'cibles/d_' + dimension.code + '.json');
  return {dimension, scores: cible.s};
 }));
 return {meta, dimensions};
}

export function projection({meta, dimensions}, section) {
 const grille = creer(meta);
 const filtre = grille.filtre({section});
 const position = grille.position(filtre);
 return {
  effectif: grille.nMenages(filtre),
  scores: dimensions.map(({scores}) => position < 0 ? null : scores?.[position] ?? null),
 };
}

export function dessinerPortrait(el, apri, t, donnees, filtres) {
 const {meta, dimensions} = donnees;
 const sections = meta.registres.section;
 const principale = sections.includes(filtres.get('section')) ? filtres.get('section') : sections[0];
 const souhaitee = filtres.get('comparer');
 const comparaison = sections.includes(souhaitee) && souhaitee !== principale ? souhaitee : '';
 const e = apri.esc;
 const option = (nom, valeur, choix) => `<option value="${e(valeur)}"${valeur === choix ? ' selected' : ''}>${e(nom)}</option>`;
 const optionsSection = sections.map(nom => option(nom, nom, principale)).join('');
 const optionsComparer = option(t('aucun'), '', comparaison) +
  sections.filter(nom => nom !== principale).map(nom => option(nom, nom, comparaison)).join('');

 el.innerHTML = `<div class="portrait-filtres">
  <label>${e(t('section'))}<select class="champ" name="section">${optionsSection}</select></label>
  <label>${e(t('comparer'))}<select class="champ" name="comparer">${optionsComparer}</select></label>
 </div>
 <div class="portrait-sortie" aria-live="polite"></div>
 <div class="actions">
  <a class="action" href="#cadre/indicateurs">${e(t('methode'))}</a>
  <a class="action" href="#fiches">${e(t('leviers'))}</a>
 </div>`;

 const section = el.querySelector('[name="section"]');
 const comparer = el.querySelector('[name="comparer"]');
 const sortie = el.querySelector('.portrait-sortie');

 function afficher(actualiserLien) {
  const nom = section.value;
  const ref = comparer.value === nom ? '' : comparer.value;
  comparer.innerHTML = option(t('aucun'), '', ref) +
   sections.filter(v => v !== nom).map(v => option(v, v, ref)).join('');
  const a = projection(donnees, nom);
  const b = ref ? projection(donnees, ref) : null;
  const effectif = (v) => v < 0 ? '< ' + apri.nombre(meta.seuil) : apri.nombre(v);
  const mesure = (libelle, score, classe = '') => {
   const valeur = Number.isFinite(score) ? apri.nombre(score, 2) + '/10' : t('absent');
   return `<div class="portrait-mesure ${classe}"><span>${e(libelle)}</span><b>${e(valeur)}</b>
    ${Number.isFinite(score) ? `<meter min="0" max="10" value="${score}" aria-label="${e(libelle)}"></meter>` : ''}</div>`;
  };
  sortie.innerHTML = `<h2>${e(t('dimensions'))}</h2>
   <p class="portrait-note">${e(t('menages'))} · ${e(nom)} ${e(effectif(a.effectif))}${b ? ` · ${e(ref)} ${e(effectif(b.effectif))}` : ''}</p>
   <p class="portrait-note">${e(t('bareme'))}</p>
   <div class="portrait-dimensions">${dimensions.map(({dimension}, i) =>
    `<div class="portrait-ligne"><h3>${e(apri.tt(dimension.nom).replace(/^[IVX]+\.\s*/, ''))}</h3>
     <div>${mesure(nom, a.scores[i])}${b ? mesure(ref, b.scores[i], 'reference') : ''}</div></div>`).join('')}</div>`;
  if (actualiserLien) {
   const params = new URLSearchParams({section: nom});
   if (ref) params.set('comparer', ref);
   history.replaceState(history.state, '', '#resultats?' + params);
  }
 }
 section.addEventListener('change', () => afficher(true));
 comparer.addEventListener('change', () => afficher(true));
 afficher(false);
}

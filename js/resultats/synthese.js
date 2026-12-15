import {creer} from './commun_scores/grille.js';

const chemin = 'data/resultats/scores/';

export default async function render(el, apri){
 const meta = await apri.donnees(chemin + 'meta.json');
 const indicateur = meta.inds.find(i=>i.nom.fr.includes('7.1.2') || i.nom.en.includes('7.1.2'));
 const cuisson = await apri.donnees(chemin + 'cibles/i_' + indicateur.id + '.json');
 const g = creer(meta), tout = g.tout();
 const sections = meta.registres.section.map(nom=>{
  const index = g.position(g.et(tout, 'section', nom));
  return {nom, valeur:cuisson.n[index] >= meta.seuil ? cuisson.r[index] : null};
 }).filter(s=>Number.isFinite(s.valeur)).sort((a,b)=>a.valeur-b.valeur);
 const i = g.position(tout), n = g.nMenages(tout), v = cuisson.r[i];
 const t = apri.t, esc = apri.esc;
 const pct = valeur=>apri.nombre(valeur, 1) + ' %';
 const min = sections[0], max = sections.at(-1);
 el.append(apri.h(`<div class="synthese-apri">
  <h2>${esc(t('Ce que montrent les données', 'What the data show'))}</h2>
  <p><strong>${apri.nombre(n)} ${esc(t('ménages enquêtés', 'households surveyed'))}</strong> · ${meta.registres.section.length} ${esc(t('sections communales', 'communal sections'))}</p>
  <h3>${esc(t('Accès aux combustibles propres pour la cuisson', 'Access to clean cooking fuels'))}</h3>
  <p><strong>${esc(pct(v))}</strong> ${esc(t('des ménages ayant répondu à cet indicateur dans l’échantillon', 'of households with a response for this indicator in the sample'))} (${esc(t('n = ', 'n = '))}${apri.nombre(cuisson.n[i])}).</p>
  ${min && max ? `<p>${esc(t('Par section communale, la part observée va de', 'Across communal sections, the observed share ranges from'))} <strong>${esc(pct(min.valeur))}</strong> (${esc(min.nom)}) ${esc(t('à', 'to'))} <strong>${esc(pct(max.valeur))}</strong> (${esc(max.nom)}).</p>` : ''}
  <p><a class="bouton primaire" href="#boucles/foret">${esc(t('Explorer le lien entre cuisson et forêt', 'Explore the link between cooking and forest cover'))}</a>
   <a class="bouton" href="#resultats/scores/cuisson">${esc(t('Voir cet indicateur par section', 'View this indicator by section'))}</a></p>
 </div>`));
}

import {rendreFeuillet} from './feuillet.js';

const contenu = `
<section id="mesure-capacites" data-page="capacites" data-ouverture class="spread"><div class="copy"><div><h2>Mesure de la résilience</h2><p>Comment un paysage fait-il face aux chocs&nbsp;? L’APRI part des ressources des habitants et du territoire.</p><p><strong>Anticiper</strong> un choc, <strong>absorber</strong> ses effets et <strong>s’adapter</strong> dans la durée sont les trois capacités évaluées.</p></div></div><figure class="capacites-schema" aria-label="Les trois capacités de résilience"><ol>
<li><span class="capacites-moment">Avant le choc</span><strong>Anticiper</strong><span>Organiser l’alerte et préparer la réponse.</span></li>
<li><span class="capacites-moment">Pendant le choc</span><strong>Absorber</strong><span>Maintenir les services essentiels.</span></li>
<li><span class="capacites-moment">Dans la durée</span><strong>S’adapter</strong><span>Adapter les pratiques et les aménagements.</span></li>
</ol></figure></section>

<section id="mesure-dimensions" data-page="dimensions" class="spread flip"><div class="copy"><div><h2>Les ressources du paysage</h2><p>Les sept dimensions décrivent les ressources que le territoire peut mobiliser. Un logement solide, un réseau d’entraide et des savoirs locaux contribuent chacun à la résilience par des mécanismes différents.</p></div></div><figure class="dimensions-ressources" aria-label="Les sept dimensions du référentiel APRI"><ul role="list">
 <li>Infrastructures</li>
 <li>Institutions</li>
 <li>Écosystèmes</li>
 <li>Moyens d’existence</li>
 <li>Relations sociales</li>
 <li>Ressources humaines</li>
 <li>Ressources culturelles</li>
</ul></figure></section>

<section id="mesure-indicateurs" data-page="indicateurs" class="spread"><div class="copy"><div><h2>De l’observation à la résilience</h2><p>Un indicateur observable sert de <strong>proxy</strong>, c’est-à-dire de mesure indirecte. Le référentiel APRI en rassemble 128.</p><details><summary>Voir les exemples dans les sept dimensions</summary><p><strong>Infrastructures.</strong> Qualité structurelle du logement face à un cyclone.</p><p><strong>Institutions.</strong> Accès des ménages aux messages d’alerte.</p><p><strong>Écosystèmes.</strong> Superficie de mangrove pour absorber la submersion côtière.</p><p><strong>Moyens d’existence.</strong> Réserve de revenu en cas de perte d’une activité.</p><p><strong>Relations sociales.</strong> Entraide des proches après un choc.</p><p><strong>Ressources humaines.</strong> Achèvement de l’éducation primaire chez les adultes comme repère de capacité d’adaptation.</p><p><strong>Ressources culturelles.</strong> Savoirs et pratiques traditionnels pour anticiper les aléas.</p></details></div></div><figure class="diagram"><svg viewBox="0 0 590 360" role="img" aria-label="La qualité du logement renseigne la capacité à absorber les effets d’un cyclone" xmlns="http://www.w3.org/2000/svg"><title>La qualité du logement renseigne la capacité à absorber les effets d’un cyclone</title>
<g fill="none" stroke="var(--bleu)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M71 161 145 102l75 59m-135-11v66h120v-66m-73 66v-35h28v35m116-47h54m-10-9 10 9-10 9"/><path d="M369 193c10-11 20-11 30 0s20 11 30 0 20-11 30 0 20 11 30 0m-120 18c10-11 20-11 30 0s20 11 30 0 20-11 30 0 20 11 30 0m-93-57c9-23 28-33 50-24 14 6 20 19 15 28-5 11-16 13-26 8-6-3-7-11-2-15 5-4 10-3 12 1"/></g>
<g font-family="system-ui,sans-serif" font-size="12" letter-spacing="2" fill="var(--texte-doux)"><text x="69" y="63">OBSERVATION</text><text x="370" y="63">CAPACITÉ</text></g>
<g font-family="Georgia,serif" font-size="25" fill="var(--texte)"><text x="69" y="264">Qualité du</text><text x="69" y="294">logement</text><text x="370" y="264">Absorber les effets</text><text x="370" y="294">d’un cyclone</text></g></svg><figcaption>Exemple du référentiel APRI · Infrastructures</figcaption></figure></section>

<section id="mesure-donnees" data-page="donnees" class="spread flip"><div class="copy"><div><h2>Quatre sources de données</h2><p>L’APRI croise les réponses aux enquêtes avec des données spatiales et des observations de terrain pour renseigner les indicateurs de résilience.</p></div></div><figure class="diagram"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 698 404" role="img" aria-labelledby="sources-apri-titre" aria-describedby="sources-apri-detail"><title id="sources-apri-titre">Quatre sources alimentent les indicateurs APRI</title><desc id="sources-apri-detail">Les enquêtes auprès des ménages, les enquêtes institutionnelles, les données géospatiales et les relevés de biodiversité convergent vers les indicateurs APRI.</desc><rect width="698" height="404" fill="var(--bleu-pale)"/><rect x="14" y="54" width="400" height="68" rx="5" fill="#ffffff" stroke="var(--filet)"/><path transform="translate(31 74)" d="M 3 13 L 13 4 L 23 13 M 6 11 L 6 23 L 20 23 L 20 11 M 11 23 L 11 16 L 15 16 L 15 23" fill="none" stroke="var(--bleu)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><text x="76" y="82" fill="var(--texte)" font-family="Georgia,serif" font-size="21">Enquêtes ménages</text><text x="77" y="103" fill="var(--texte-doux)" font-family="Segoe UI,sans-serif" font-size="13">Conditions de vie et moyens d’existence</text><path d="M 414 88 H 445" stroke="var(--bleu)" stroke-width="1.4" fill="none"/><rect x="14" y="136" width="400" height="68" rx="5" fill="#ffffff" stroke="var(--filet)"/><path transform="translate(31 156)" d="M 3 9 L 13 4 L 23 9 Z M 5 11 L 5 21 M 10 11 L 10 21 M 16 11 L 16 21 M 21 11 L 21 21 M 3 23 L 23 23" fill="none" stroke="var(--bleu)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><text x="76" y="164" fill="var(--texte)" font-family="Georgia,serif" font-size="21">Enquêtes institutionnelles</text><text x="77" y="185" fill="var(--texte-doux)" font-family="Segoe UI,sans-serif" font-size="13">Services, coordination et gouvernance</text><path d="M 414 170 H 445" stroke="var(--bleu)" stroke-width="1.4" fill="none"/><rect x="14" y="218" width="400" height="68" rx="5" fill="#ffffff" stroke="var(--filet)"/><path transform="translate(31 238)" d="M 3 7 L 9 4 L 17 7 L 23 4 L 23 20 L 17 23 L 9 20 L 3 23 Z M 9 4 L 9 20 M 17 7 L 17 23" fill="none" stroke="var(--bleu)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><text x="76" y="246" fill="var(--texte)" font-family="Georgia,serif" font-size="21">Données géospatiales</text><text x="77" y="267" fill="var(--texte-doux)" font-family="Segoe UI,sans-serif" font-size="13">Occupation du sol et caractéristiques du territoire</text><path d="M 414 252 H 445" stroke="var(--bleu)" stroke-width="1.4" fill="none"/><rect x="14" y="300" width="400" height="68" rx="5" fill="#ffffff" stroke="var(--filet)"/><path transform="translate(31 320)" d="M 5 21 C 4 11 11 6 22 4 C 22 15 18 23 6 21 M 3 24 L 16 12" fill="none" stroke="var(--bleu)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><text x="76" y="328" fill="var(--texte)" font-family="Georgia,serif" font-size="21">Relevés de biodiversité</text><text x="77" y="349" fill="var(--texte-doux)" font-family="Segoe UI,sans-serif" font-size="13">Espèces et habitats observés sur le terrain</text><path d="M 414 334 H 445" stroke="var(--bleu)" stroke-width="1.4" fill="none"/><path d="M 445 88 V 334 M 445 211 H 480 M 472 204 L 480 211 L 472 218" stroke="var(--bleu)" stroke-width="1.4" fill="none"/><rect x="495" y="165" width="184" height="92" rx="5" fill="var(--nuit)"/><text x="587" y="205" text-anchor="middle" fill="#ffffff" font-family="Georgia,serif" font-size="23">Indicateurs</text><text x="587" y="233" text-anchor="middle" fill="#ffffff" font-family="Georgia,serif" font-size="23">APRI</text></svg></figure></section>


`;

export default async function render(el, apri){
 rendreFeuillet(el, apri, 'Mesure de la résilience', contenu);
 await ajouterCatalogue(el, apri);
}

export async function ajouterCatalogue(el, apri){
 const titre = apri.esc(apri.t('Indicateurs et échelles de résilience','Indicators and resilience scales'));
 const chargement = apri.esc(apri.t('Chargement…','Loading…'));
 const section = apri.h(`<section id="mesure-indicateurs-echelles" aria-labelledby="mesure-indicateurs-echelles-titre" style="padding:clamp(14px,3vw,36px);scroll-margin-top:calc(var(--barre) + 12px)">
  <h2 id="mesure-indicateurs-echelles-titre">${titre}</h2>
  <div aria-busy="true">${chargement}</div>
 </section>`);
 el.append(section);
 const catalogue = section.querySelector('[aria-busy]');
 try {
  const {default: afficherIndicateurs} = await import('./indicateurs.js?v=20261014b');
  if (!catalogue.isConnected) return;
  await afficherIndicateurs(catalogue, apri);
 } catch (erreur) {
  console.error(erreur);
  catalogue.textContent = apri.t('Impossible de charger les indicateurs.','Unable to load the indicators.');
 } finally {
  catalogue.removeAttribute('aria-busy');
 }
}

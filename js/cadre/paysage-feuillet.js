import {rendreFeuillet} from './feuillet.js';

const contenu = `
<section class="spread" data-ouverture data-page="paysage">
 <div class="copy"><h2>Résilience des paysages</h2><p>Un paysage est à la fois un territoire et un lieu vécu. Les milieux naturels, les activités humaines, l’histoire et les savoirs locaux le façonnent ensemble.</p><p>Les communautés, les institutions, les économies et les écosystèmes interagissent. C’est ce qui fait du paysage un <strong>système socioécologique</strong>.</p></div>
 <figure><img src="img/fond-territoire.jpg" alt="Vallée cultivée entre des mornes dénudés"><figcaption>Vallée cultivée à Camp-Perrin, Sud · SI‑APRI</figcaption></figure>
</section>
<section class="spread flip" data-page="perturbations">
 <div class="copy"><h2>Résilient face à quoi&nbsp;?</h2><p>La résilience <strong>spécifique</strong> étudie une composante face à une perturbation définie. Elle cherche les variables qui gouvernent sa réponse et les risques de basculement.</p><p>L’APRI privilégie la résilience <strong>générale</strong>. Elle dépend des ressources d’un paysage et des relations qui permettent de les mobiliser face à plusieurs perturbations.</p></div>
 <figure><dl class="paysage-cas"><div><dt>Résilience spécifique</dt><dd>Comment une forêt réagit-elle à une sécheresse&nbsp;?</dd></div><div><dt>Résilience générale</dt><dd>Comment le paysage fait-il face à des chocs multiples, combinés ou nouveaux&nbsp;?</dd></div></dl></figure>
</section>
<section class="spread" data-page="territoire">
 <div class="copy"><h2>À quelle échelle&nbsp;?</h2><p>Les limites du paysage suivent les continuités écologiques, les activités et les liens sociaux. Elles peuvent différer des frontières administratives.</p><p>La diversité, la répartition et l’accessibilité des ressources comptent autant que leur quantité. Les relations entre acteurs déterminent aussi qui peut les mobiliser, et quand.</p></div>
 <figure><img loading="lazy" src="img/fond-resultats.jpg" alt="Canal d’irrigation entre une parcelle et un chemin"><figcaption>Canal d’irrigation à Camp-Perrin, Sud · SI‑APRI</figcaption></figure>
</section>
<section class="spread flip" data-page="retroactions">
 <div class="copy"><h2>Un système qui s’adapte</h2><p>Les acteurs et les écosystèmes réagissent aux changements. Leurs réponses modifient à leur tour le paysage, parfois avec un délai. Ces <strong>rétroactions</strong> peuvent amplifier une difficulté ou amorcer une amélioration.</p><p>Dans l’exemple ci-contre, restaurer les sols suppose aussi de comprendre ce qui limite l’investissement des ménages.</p><a href="#cadre/boucles">Voir les boucles de rétroaction</a></div>
 <figure class="diagram paysage-schema">
 <svg viewBox="0 0 540 280" role="img" aria-label="Des sols dégradés réduisent les récoltes et les revenus. La baisse des investissements peut accentuer la dégradation des sols.">
  <defs><marker id="paysage-pointe" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7z" fill="var(--bleu)"/></marker></defs>
  <g class="fleche-schema" marker-end="url(#paysage-pointe)">
   <path d="M228 63H302"/><path d="M414 93V185"/><path d="M302 216H226"/><path d="M126 185V93"/>
  </g>
  <rect class="noeud-schema" x="26" y="39" width="200" height="48" rx="3"/><text x="126" y="69" text-anchor="middle">Sols dégradés</text>
  <rect class="noeud-schema" x="312" y="39" width="200" height="48" rx="3"/><text x="412" y="69" text-anchor="middle">Récoltes en baisse</text>
  <rect class="noeud-schema" x="312" y="192" width="200" height="48" rx="3"/><text x="412" y="222" text-anchor="middle">Revenus en baisse</text>
  <rect class="noeud-schema" x="26" y="192" width="200" height="48" rx="3"/><text x="126" y="222" text-anchor="middle">Moins d’investissements</text>
 </svg><figcaption>Exemple de boucle qui peut entretenir une trappe à pauvreté et à dégradation.</figcaption>
</figure>
</section>
<section class="spread" data-page="seuils">
 <div class="copy"><h2>Quand le paysage bascule</h2><p>L’érosion progressive des sols, des revenus ou de l’entraide peut rapprocher le paysage d’un <strong>seuil critique</strong>. Au-delà, son fonctionnement peut changer fortement.</p><p>Des rétroactions peuvent stabiliser durablement un état dégradé. L’identification d’un seuil dépend des trajectoires observées et des mécanismes locaux.</p></div>
 <figure class="diagram paysage-schema">
 <svg viewBox="0 0 540 260" role="img" aria-label="Schéma conceptuel. Une pression croissante peut conduire à un changement rapide de l’état du paysage au-delà d’un seuil.">
  <path d="M67 33V203H490" fill="none" stroke="var(--texte-doux)" stroke-width="1.4"/>
  <path d="M80 65C150 66 208 70 246 80S294 108 311 137 354 177 470 182" class="fleche-schema" style="stroke-width:3"/>
  <path d="M298 35V202" stroke="var(--texte-doux)" stroke-dasharray="5 4" stroke-width="1.4"/>
  <circle cx="298" cy="117" r="5" fill="var(--bleu)"/>
  <text x="68" y="25">État du paysage</text><text x="310" y="57">Seuil possible</text>
  <text x="489" y="233" text-anchor="end">Pression croissante</text>
 </svg><figcaption>Trajectoire illustrative. Un seuil réel doit être établi à partir d’observations locales.</figcaption>
</figure>
</section>
<section class="spread flip" data-page="adaptation">
 <div class="copy"><h2>Retrouver des marges d’adaptation</h2><p>Une intervention peut modifier plusieurs relations à la fois. Reboiser sans tenir compte des usages agricoles ou du foncier peut réduire des revenus et déplacer les prélèvements.</p><p>Une action sur les pressions, les ressources et les règles peut aider à enclencher une dynamique de restauration. L’APRI suit les attributs de résilience pour documenter cette évolution.</p></div>
 <figure><dl class="paysage-cas"><div><dt>Pressions</dt><dd>Réduire les causes de dégradation.</dd></div><div><dt>Ressources</dt><dd>Restaurer les sols et préserver les moyens d’existence.</dd></div><div><dt>Règles</dt><dd>Tenir compte des droits d’usage et coordonner les acteurs.</dd></div></dl></figure>
</section>
`;

export default function render(el, apri){
 rendreFeuillet(el, apri, 'Résilience des paysages', contenu);
}

import {rendreFeuillet} from './feuillet.js';

const contenu = `
<section class="spread" data-ouverture data-page="paysage">
 <div class="copy">
  <h2>À l’échelle du paysage</h2>
  <p>Le <strong>paysage physique</strong> se lit dans le relief, les sols et l’eau. Ici, l’amont et l’aval forment un bassin versant.</p>
  <p>Le <strong>paysage administratif</strong> suit les limites officielles. Ici, deux communes se partagent le bassin.</p>
  <p>L’APRI étudie le <strong>paysage fonctionnel</strong>, le système socioécologique formé par les liens entre les milieux, les activités et les acteurs. Il peut inclure un marché au-delà du bassin versant.</p>
 </div>
 <figure class="diagram paysage-schema">
  <svg viewBox="0 0 610 292" role="img" aria-labelledby="paysage-echelle-titre paysage-echelle-description">
   <title id="paysage-echelle-titre">Trois périmètres pour un même paysage</title>
   <desc id="paysage-echelle-description">Le bassin versant est le paysage physique. Une ligne pointillée sépare les deux communes du paysage administratif. Le périmètre fonctionnel étudié par l’APRI relie l’amont et l’aval par l’eau, puis l’aval et un marché hors bassin par les échanges.</desc>
   <defs>
    <marker id="paysage-fonction-pointe" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7z" fill="var(--bleu)"/></marker>
   </defs>
   <path d="M38 99C57 56 126 42 196 56S303 55 350 57 437 71 457 111 463 175 432 204 361 235 284 222 172 229 115 226 38 203 28 171 26 118 38 99Z" fill="#eaf3fa" stroke="#7496b3" stroke-width="1.6"/>
   <path d="M92 107C115 84 176 76 231 96S324 117 387 95 472 60 519 64 582 91 586 129 562 181 520 195 446 208 407 218 320 248 267 224 208 186 158 190 91 173 83 146 84 117 92 107Z" fill="none" stroke="var(--bleu)" stroke-width="3"/>
   <path d="M311 12 301 72 314 126 294 193 306 246" fill="none" stroke="var(--texte-doux)" stroke-width="1.7" stroke-dasharray="5 5"/>
   <g text-anchor="middle">
    <text x="178" y="30" font-size="15">Commune A</text>
    <text x="426" y="30" font-size="15">Commune B</text>
    <rect class="noeud-schema" x="103" y="108" width="131" height="33" rx="4"/>
    <text x="168" y="130">Parcelles amont</text>
    <rect class="noeud-schema" x="318" y="167" width="131" height="33" rx="4"/>
    <text x="383" y="189">Parcelles aval</text>
    <rect class="noeud-schema" x="472" y="94" width="94" height="33" rx="4"/>
    <text x="519" y="116">Marché</text>
   </g>
   <path d="M234 126C269 126 272 183 313 183" class="fleche-schema" marker-end="url(#paysage-fonction-pointe)"/>
   <path d="M449 173Q473 165 506 132" class="fleche-schema" marker-end="url(#paysage-fonction-pointe)"/>
   <text x="246" y="118" font-size="14">Eau</text>
   <text x="516" y="160" font-size="14">Échanges</text>
   <g font-size="14">
    <rect x="17" y="266" width="20" height="12" rx="2" fill="#eaf3fa" stroke="#7496b3"/>
    <text x="44" y="277">Paysage physique</text>
    <path d="M181 272H201" stroke="var(--texte-doux)" stroke-width="1.7" stroke-dasharray="5 5"/>
    <text x="209" y="277">Paysage administratif</text>
    <path d="M379 272H400" stroke="var(--bleu)" stroke-width="3"/>
    <text x="409" y="277" font-weight="600">Paysage fonctionnel · APRI</text>
   </g>
  </svg>
 </figure>
</section>
<section class="spread flip" data-page="perturbations">
 <div class="copy"><h2>Résilient face à quoi&nbsp;?</h2><p>La résilience <strong>spécifique</strong> étudie une composante face à une perturbation définie. Elle cherche les variables qui gouvernent sa réponse et les risques de basculement.</p><p>L’APRI privilégie la résilience <strong>générale</strong>. Elle dépend des ressources d’un paysage et des relations qui permettent de les mobiliser face à plusieurs perturbations.</p></div>
 <figure><dl class="paysage-cas"><div><dt>Résilience spécifique</dt><dd>Comment une forêt réagit-elle à une sécheresse&nbsp;?</dd></div><div><dt>Résilience générale</dt><dd>Comment le paysage fait-il face à des chocs multiples, combinés ou nouveaux&nbsp;?</dd></div></dl></figure>
</section>
`;

export default function render(el, apri){
 rendreFeuillet(el, apri, 'Résilience des paysages', contenu);
}

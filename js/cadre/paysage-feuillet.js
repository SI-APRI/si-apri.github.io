import {rendreFeuillet} from './feuillet.js';

const contenu = `
<section class="spread" data-ouverture data-page="paysage">
 <div class="copy">
  <h2>À l’échelle du paysage</h2>
  <p>Un paysage est un <strong>système socioécologique</strong>. Les milieux naturels, les activités et les règles d’usage s’y influencent.</p>
  <p>Dans un bassin versant, l’eau relie l’amont à l’aval, même entre deux communes. L’APRI étudie le paysage à l’échelle de ces relations.</p>
 </div>
 <figure class="diagram paysage-schema">
  <svg viewBox="0 0 540 290" role="img" aria-labelledby="paysage-echelle-titre paysage-echelle-description">
   <title id="paysage-echelle-titre">Un paysage fonctionnel traverse des limites administratives</title>
   <desc id="paysage-echelle-description">Dans cet exemple, les flux d’eau relient des parcelles en amont à des parcelles en aval de part et d’autre d’une limite administrative.</desc>
   <defs><marker id="paysage-eau-pointe" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7z" fill="var(--bleu)"/></marker></defs>
   <path d="M42 73C101 19 167 35 225 52S355 28 435 48 506 114 474 174 412 224 346 224 237 201 166 211 82 210 47 159 24 101 42 73Z" fill="#fff" stroke="var(--bleu)" stroke-width="1.7"/>
   <path d="M275 10 257 77 281 134 263 194 277 250" fill="none" stroke="var(--texte-doux)" stroke-width="1.5" stroke-dasharray="5 5"/>
   <rect class="noeud-schema" x="61" y="78" width="132" height="48" rx="4"/>
   <rect class="noeud-schema" x="345" y="135" width="132" height="48" rx="4"/>
   <path d="M199 108C235 107 241 161 337 160" class="fleche-schema" marker-end="url(#paysage-eau-pointe)"/>
   <rect x="249" y="98" width="104" height="26" rx="3" fill="#fff"/>
   <text x="301" y="117" font-size="15" text-anchor="middle">Flux d’eau</text>
   <text x="127" y="108" text-anchor="middle">Parcelles amont</text>
   <text x="411" y="165" text-anchor="middle">Parcelles aval</text>
   <path d="M36 270H61" class="fleche-schema"/>
   <text x="69" y="275" font-size="14">Paysage fonctionnel</text>
   <path d="M285 270H310" stroke="var(--texte-doux)" stroke-width="1.5" stroke-dasharray="5 4"/>
   <text x="320" y="275" font-size="14">Limite administrative</text>
  </svg>
  <figcaption>Exemple schématique de continuité entre l’amont et l’aval.</figcaption>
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

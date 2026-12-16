import {rendreFeuillet} from './feuillet.js';

const contenu = `
<section class="spread" data-ouverture data-page="paysage">
 <div class="copy">
  <h2>À l’échelle du paysage</h2>
  <p><strong>Paysage physique.</strong> De part et d’autre de la rivière, versants boisés, terrasses cultivées et plaines inondables se répètent. Le relief, les sols et l’eau relient ces unités agroécologiques dans un même bassin versant.</p>
  <p><strong>Paysage administratif.</strong> La limite entre les deux communes traverse le bassin.</p>
  <p><strong>Paysage fonctionnel.</strong> Les communautés cultivent les terrasses, puisent dans la même rivière et organisent l’accès à l’eau. Leurs liens entre elles et avec le bassin forment le <strong>système socioécologique</strong> étudié par l’APRI.</p>
 </div>
 <figure class="diagram paysage-schema">
  <svg viewBox="0 0 660 332" role="img" aria-labelledby="paysage-echelle-titre paysage-echelle-description">
   <title id="paysage-echelle-titre">Le paysage fonctionnel d’un bassin versant</title>
   <desc id="paysage-echelle-description">Le relief montre des versants boisés, des terrasses cultivées et des plaines inondables qui se répètent de part et d’autre de la rivière. Une limite communale traverse le bassin. Une flèche à deux sens représente les usages de l’eau et leur coordination entre les deux communautés.</desc>
   <defs>
    <pattern id="bassin-bois" width="30" height="25" patternUnits="userSpaceOnUse">
     <path d="M9 19V17M5 17l4-8 4 8M23 10V8m-3 0 3-6 3 6" fill="none" stroke="#518374" stroke-width="1.1"/>
    </pattern>
    <pattern id="bassin-cultures" width="16" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
     <path d="M1 4H11" stroke="#ac8e56" stroke-width="1.1" stroke-linecap="round"/>
    </pattern>
    <pattern id="bassin-plaine" width="15" height="12" patternUnits="userSpaceOnUse">
     <path d="M3 6h4m4 5h3" stroke="#7da8a6" stroke-width="1" stroke-linecap="round"/>
    </pattern>
    <marker id="bassin-pointe" markerWidth="7" markerHeight="7" refX="5.6" refY="3.5" orient="auto-start-reverse">
     <path d="M0 0 7 3.5 0 7z" fill="var(--bleu)"/>
    </marker>
    <g id="bassin-maisons" fill="#fff" stroke="var(--texte)" stroke-width="1.5" stroke-linejoin="round">
     <path d="M-18 5v-12l8-7 8 7V5zM1 5v-16l10-8 10 8V5z"/>
     <path d="M-13 5v-5h5v5M8 5v-7h6v7" fill="var(--texte)"/>
    </g>
    <path id="bassin-versant-gauche" d="M46 159 97 126 140 76 182 45 223 57 177 91 138 135 116 156 101 167 68 165Z"/>
    <path id="bassin-terrasse-gauche" d="M101 167 116 156 138 135 177 91 223 57 271 92 253 122 210 158 188 191 155 189Z"/>
    <path id="bassin-plaine-gauche" d="M188 191 210 158 253 122 271 92 318 106C319 135 354 147 335 171S289 197 306 227L252 212Z"/>
    <path id="bassin-plaine-droite" d="M348 237C330 208 354 193 369 177S369 139 343 108L388 96 408 119 451 167 426 203Z"/>
    <path id="bassin-terrasse-droite" d="M426 203 451 167 408 119 388 96 427 64 454 60 469 88 507 108 550 161 505 181Z"/>
    <path id="bassin-versant-droit" d="M550 161 507 108 469 88 454 60 477 39 520 49 558 68 597 117 620 143Z"/>
   </defs>
   <path d="M46 159 97 157 188 191 252 212 306 227 348 237 426 203 550 161 620 143V184L551 202 428 239 348 267 253 235 182 220 97 189 46 186Z" fill="#cbbba5" stroke="#8c8276" stroke-width="1.1"/>
   <path d="M46 177 97 176 185 209 255 226 348 255 428 226 550 189 620 172" fill="none" stroke="#a89781" stroke-width="1.2"/>
   <g stroke="#78918c" stroke-width="1.1" stroke-linejoin="round">
    <use href="#bassin-versant-gauche" fill="#dce9de"/><use href="#bassin-versant-droit" fill="#dce9de"/>
    <use href="#bassin-terrasse-gauche" fill="#f4e9c9"/><use href="#bassin-terrasse-droite" fill="#f4e9c9"/>
    <use href="#bassin-plaine-gauche" fill="#e1efeb"/><use href="#bassin-plaine-droite" fill="#e1efeb"/>
   </g>
   <g>
    <use href="#bassin-versant-gauche" fill="url(#bassin-bois)"/><use href="#bassin-versant-droit" fill="url(#bassin-bois)"/>
    <use href="#bassin-terrasse-gauche" fill="url(#bassin-cultures)"/><use href="#bassin-terrasse-droite" fill="url(#bassin-cultures)"/>
    <use href="#bassin-plaine-gauche" fill="url(#bassin-plaine)"/><use href="#bassin-plaine-droite" fill="url(#bassin-plaine)"/>
   </g>
   <path d="M318 106 343 108C369 139 384 158 369 177S330 208 348 237L306 227C289 197 316 195 335 171S319 135 318 106Z" fill="#7fb6d3" stroke="#508caa" stroke-width="1.4"/>
   <g fill="none" stroke="#508caa" stroke-width="2.2" stroke-linecap="round">
    <path d="M193 68Q221 84 228 112T332 148"/>
    <path d="M514 72Q485 80 464 109T360 139"/>
   </g>
   <path d="M329 16 338 55 315 106 343 153 327 203 340 244" fill="none" stroke="white" stroke-width="3.8"/>
   <path d="M329 16 338 55 315 106 343 153 327 203 340 244" fill="none" stroke="#53616f" stroke-width="1.7" stroke-dasharray="5 5"/>
   <use href="#bassin-maisons" x="202" y="160"/><use href="#bassin-maisons" x="472" y="154"/>
   <path d="M228 164C286 182 365 192 444 161" fill="none" stroke="white" stroke-width="5"/>
   <path d="M228 164C286 182 365 192 444 161" fill="none" stroke="var(--bleu)" stroke-width="2.3" marker-start="url(#bassin-pointe)" marker-end="url(#bassin-pointe)"/>
   <g text-anchor="middle">
    <text x="207" y="24" font-size="16" font-weight="600">Commune A</text>
    <text x="464" y="24" font-size="16" font-weight="600">Commune B</text>
    <text x="183" y="207" font-size="14" style="paint-order:stroke;stroke:#fff;stroke-width:3px">Communauté A</text>
    <text x="496" y="199" font-size="14" style="paint-order:stroke;stroke:#fff;stroke-width:3px">Communauté B</text>
    <text x="320" y="219" font-size="13" style="paint-order:stroke;stroke:#fff;stroke-width:3px">Rivière</text>
   </g>
   <g font-size="14">
    <rect x="35" y="281" width="16" height="11" rx="1" fill="#dce9de" stroke="#518374"/><text x="59" y="291">Versants boisés</text>
    <rect x="224" y="281" width="16" height="11" rx="1" fill="#f4e9c9" stroke="#ac8e56"/><text x="248" y="291">Terrasses cultivées</text>
    <rect x="447" y="281" width="16" height="11" rx="1" fill="#e1efeb" stroke="#7da8a6"/><text x="471" y="291">Plaines inondables</text>
    <path d="M35 317H56" stroke="#53616f" stroke-width="1.7" stroke-dasharray="4 4"/><text x="65" y="322">Limite communale</text>
    <path d="M270 317H301" stroke="var(--bleu)" stroke-width="1.6" marker-start="url(#bassin-pointe)" marker-end="url(#bassin-pointe)"/>
    <text x="314" y="322" font-weight="600">Usages de l’eau et règles partagées</text>
   </g>
  </svg>
  <figcaption>Bloc-diagramme d’un bassin versant type.</figcaption>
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

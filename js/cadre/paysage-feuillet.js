import {rendreFeuillet} from './feuillet.js';
import {blocBassin} from './paysage-relief.js?v=versants-habites';

const contenu = `
<section class="spread" data-ouverture data-page="paysage">
 <div class="copy">
  <h2>À l’échelle du paysage</h2>
  <p><strong>Paysage physique.</strong> Les petits vallons alimentent la rivière principale. Des parcelles semées occupent aussi certains hauts versants. Plus bas, on trouve quelques terrasses et des cultures sur les alluvions exposées aux crues.</p>
  <p><strong>Paysage administratif.</strong> La limite entre les deux communes traverse le bassin.</p>
  <p><strong>Paysage fonctionnel.</strong> Les communautés habitent des replats proches des terres qu’elles cultivent. Ils partagent le bassin et organisent l’accès à l’eau. L’APRI étudie ces liens entre le milieu et les communautés.</p>
 </div>
 ${blocBassin()}
</section>
<section class="spread flip" data-page="perturbations">
 <div class="copy"><h2>Résilient face à quoi&nbsp;?</h2><p>La résilience <strong>spécifique</strong> étudie une composante face à une perturbation définie. Elle cherche les variables qui gouvernent sa réponse et les risques de basculement.</p><p>L’APRI privilégie la résilience <strong>générale</strong>. Elle dépend des ressources d’un paysage et des relations qui permettent de les mobiliser face à plusieurs perturbations.</p></div>
 <figure><dl class="paysage-cas"><div><dt>Résilience spécifique</dt><dd>Comment une forêt réagit-elle à une sécheresse&nbsp;?</dd></div><div><dt>Résilience générale</dt><dd>Comment le paysage fait-il face à des chocs multiples, combinés ou nouveaux&nbsp;?</dd></div></dl></figure>
</section>
`;

export default function render(el, apri){
 rendreFeuillet(el, apri, 'Résilience des paysages', contenu);
}

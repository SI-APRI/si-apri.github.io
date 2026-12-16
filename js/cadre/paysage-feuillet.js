import {rendreFeuillet} from './feuillet.js';
import {blocBassin} from './paysage-relief.js?v=relief-et-terrasses';

const contenu = `
<section class="spread" data-ouverture data-page="paysage">
 <div class="copy">
  <h2>À l’échelle du paysage</h2>
  <p><strong>Paysage physique.</strong> Les ruisseaux convergent vers l’exutoire. Des versants cultivés ou boisés et des terres alluviales se retrouvent sur les deux rives.</p>
  <p><strong>Paysage administratif.</strong> Dans cet exemple, la rivière principale sert de limite entre les deux communes.</p>
  <p><strong>Paysage fonctionnel.</strong> Les communautés habitent des replats, cultivent les versants et les fonds de vallée, et partagent l’eau du même bassin.</p>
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

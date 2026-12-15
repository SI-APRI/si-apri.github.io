import {rendreFeuillet} from './feuillet.js';

function croquis(id, description, tracé, légende = ''){
 return `<figure class="diagram paysage-schema" style="width:min(100%,510px);justify-self:center">
  <svg viewBox="0 0 510 246" role="img" aria-label="${description}">
   <defs><marker id="pointe-${id}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7z" fill="var(--bleu)"/></marker></defs>
   ${tracé}
  </svg>
  ${légende ? `<figcaption>${légende}</figcaption>` : ''}
 </figure>`;
}

function noeud(x, y, largeur, texte){
 const lignes = texte.split('|');
 return `<rect class="noeud-schema" x="${x}" y="${y}" width="${largeur}" height="54" rx="4"/><text x="${x+largeur/2}" y="${y+(lignes.length===1 ? 33 : 22)}" text-anchor="middle">${lignes.map((ligne,i)=>`<tspan x="${x+largeur/2}" dy="${i ? 20 : 0}">${ligne}</tspan>`).join('')}</text>`;
}

function circuit(id, description, [hautGauche, hautDroite, basDroite, basGauche], légende){
 return croquis(id, description, `
  <g class="fleche-schema" marker-end="url(#pointe-${id})">
   <path d="M216 63H286"/><path d="M399 95V152"/>
   <path d="M294 183H224"/><path d="M111 152V95"/>
  </g>
  ${noeud(12,36,198,hautGauche)}${noeud(300,36,198,hautDroite)}
  ${noeud(300,156,198,basDroite)}${noeud(12,156,198,basGauche)}
 `, légende);
}

const principe = circuit('principe','Les revenus influencent les prélèvements de bois, qui influencent les arbres et les sols. L’état des sols agit à son tour sur les revenus.',['Revenus','Prélèvements de bois','Couvert boisé','État des sols'],'Le dernier effet revient agir sur le premier facteur.');
const degradation = circuit('degradation','Moins d’arbres fragilisent les sols, ce qui peut faire baisser les revenus et accroître la pression sur les arbres.',['Moins d’arbres','Sols plus fragiles','Revenus en baisse','Pression accrue|sur les arbres'],'Exemple de boucle qui renforce une dynamique de dégradation.');
const leviers = croquis('leviers','Des revenus alternatifs, des solutions de cuisson et la gestion des animaux peuvent réduire les pressions et favoriser la repousse.',`
 <g class="fleche-schema" marker-end="url(#pointe-leviers)">
  <path d="M228 48H264V117H289"/><path d="M228 123H289"/><path d="M228 198H264V129H289"/>
 </g>
 ${noeud(12,21,210,'Revenus alternatifs')}
 ${noeud(12,96,210,'Solutions au|bois-énergie')}
 ${noeud(12,171,210,'Gestion des animaux')}
 ${noeud(296,96,202,'Pressions réduites')}
 <path d="M397 155V179" class="fleche-schema" marker-end="url(#pointe-leviers)"/>
 <text x="397" y="208" text-anchor="middle">Repousse favorisée</text>
`);
const restauration = circuit('restauration','La repousse protège les sols. Les revenus peuvent se renforcer et les prélèvements diminuer, ce qui favorise la repousse.',['Plus de repousse','Sols mieux protégés','Revenus renforcés','Moins de prélèvements'],'La restauration peut se renforcer quand la repousse dépasse durablement les pertes.');

const contenu = `
<section class="spread" data-page="principe" data-ouverture>
 <div class="copy"><h2>Boucles de rétroaction</h2><p>Une boucle se forme quand les effets d’un changement reviennent agir sur sa cause initiale.</p><p>Dans l’exemple du reboisement, les revenus, les prélèvements de bois, les arbres et les sols s’influencent au fil du temps.</p></div>
 ${principe}
</section>
<section class="spread flip" data-page="pressions">
 <div class="copy"><h2>Quand la dégradation s’entretient</h2><p>Les prélèvements pour le bois-énergie et les dégâts des animaux peuvent dépasser la repousse. La perte d’arbres fragilise les sols et les revenus, ce qui peut accroître la pression sur le bois.</p><p>La boucle peut ainsi se renforcer même après une plantation.</p></div>
 ${degradation}
</section>
<section class="spread" data-page="leviers">
 <div class="copy"><h2>Où intervenir&nbsp;?</h2><p>On peut associer la plantation à des revenus alternatifs, à des solutions de cuisson et à la gestion des animaux. En réduisant les pressions, on donne aux arbres le temps de se maintenir et de protéger les sols.</p></div>
 ${leviers}
</section>
<section class="spread flip" data-page="basculement">
 <div class="copy"><h2>Quand la restauration s’entretient</h2><p>Si la repousse dépasse durablement les pertes, les arbres peuvent mieux protéger les sols. Des revenus renforcés peuvent à leur tour diminuer le recours au bois.</p><p>Le point de bascule dépend des conditions locales. Une boucle renforçante peut entretenir la dégradation aussi bien que la restauration.</p><a href="#cadre/tester">Explorer l’exemple dans « Tester le concept »</a></div>
 ${restauration}
</section>
`;

export default function render(el, apri){
 rendreFeuillet(el, apri, 'Boucles de rétroaction', contenu);
}

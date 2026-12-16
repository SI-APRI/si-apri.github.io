import {rendreFeuillet} from './feuillet.js';

function boucle(id, description, libelles, signes = []){
 const points = [[260,28],[445,149],[260,278],[75,149]];
 const pointArc = angle=>{
  const radians = angle*Math.PI/180;
  return [260+101*Math.cos(radians),151+101*Math.sin(radians)];
 };
 return `<figure class="diagram paysage-schema">
  <svg viewBox="0 0 520 302" role="img" aria-label="${description}">
   <defs><marker id="pointe-${id}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7z" fill="var(--bleu)"/></marker></defs>
   <g class="fleche-schema" marker-end="url(#pointe-${id})">
    ${points.map((_,i)=>{
     const angle = -90 + 90*i;
     return `<path d="M${pointArc(angle+13).join(' ')} A101 101 0 0 1 ${pointArc(angle+75).join(' ')}"/>`;
    }).join('')}
   </g>
   <g text-anchor="middle">
    <text x="260" y="147" style="font:23px Georgia,serif">Boucle</text>
    <text x="260" y="171">renforçante</text>
    ${libelles.map((libelle,i)=>{
     const [x,y] = points[i];
     const lignes = libelle.split('|');
     return `<text x="${x}" y="${y-(lignes.length-1)*8}">${lignes.map((ligne,j)=>`<tspan x="${x}" dy="${j ? 20 : 0}">${ligne}</tspan>`).join('')}</text>`;
    }).join('')}
    ${signes.map((signe,i)=>{
     const [x,y] = pointArc(-45+90*i);
     return `<circle cx="${x}" cy="${y}" r="10" fill="white"/><text x="${x}" y="${y+5}" style="fill:var(--bleu);font-weight:600">${signe}</text>`;
    }).join('')}
   </g>
  </svg>
 </figure>`;
}

const principe = boucle('principe','Une hausse des revenus peut réduire les prélèvements de bois. Une réduction des prélèvements aide le couvert boisé, qui protège les sols. Des sols mieux protégés peuvent soutenir les revenus.',['Revenus','Prélèvements|de bois','Couvert boisé','Protection|des sols'],['−','−','+','+']);
const degradation = boucle('degradation','Moins d’arbres fragilisent les sols. Les revenus peuvent baisser, ce qui accroît la pression sur les arbres.',['Moins d’arbres','Sols plus|fragiles','Revenus en baisse','Prélèvements|en hausse']);
const restauration = boucle('restauration','La repousse protège les sols. Les revenus peuvent se renforcer et les prélèvements diminuer, ce qui favorise la repousse.',['Plus d’arbres','Sols mieux|protégés','Revenus renforcés','Prélèvements|en baisse']);

const contenu = `
<section class="spread" data-page="principe" data-ouverture>
 <div class="copy"><h2>Boucles de rétroaction</h2><p>Une boucle se forme quand les effets d’un changement reviennent agir sur sa cause initiale.</p><p>Dans ce schéma, <strong>+</strong> indique que deux facteurs évoluent dans le même sens, et <strong>−</strong> dans des sens opposés.</p></div>
 ${principe}
</section>
<section class="spread flip" data-page="pressions">
 <div class="copy"><h2>Comment la dégradation s’entretient</h2><p>Moins d’arbres, ce sont des sols plus exposés à l’érosion. Si les récoltes et les revenus baissent, certains ménages peuvent prélever davantage de bois, ce qui réduit encore le couvert.</p><p>Cette boucle peut affaiblir le paysage progressivement et le rapprocher d’un seuil.</p></div>
 ${degradation}
</section>
<section class="spread" data-page="seuils">
 <div class="copy"><h2>Quand le paysage bascule</h2><p>La bille représente l’état du paysage. Un choc modéré la déplace dans son bol. Si elle franchit le rebord, elle peut retomber dans un autre bol et s’y stabiliser.</p><p>Une forêt très éclaircie peut ainsi passer à un état durablement dégradé si un choc compromet la repousse. Le retour de conditions favorables peut alors ne plus suffire à rétablir le couvert.</p></div>
 <figure class="diagram paysage-schema">
  <svg viewBox="0 0 560 262" role="img" aria-labelledby="bascule-titre bascule-description">
   <title id="bascule-titre">Une bille franchit le seuil entre deux bols</title>
   <desc id="bascule-description">La bille quitte le bassin du paysage boisé après un choc et se stabilise dans le bassin du paysage dégradé.</desc>
   <defs><marker id="pointe-bascule" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8z" fill="var(--bleu)"/></marker></defs>
   <path d="M22 65 C63 65 67 174 148 174 S227 90 280 90 S342 174 418 174 S498 67 538 67 V205 H22Z" fill="#eef5fa"/>
   <path d="M22 65 C63 65 67 174 148 174 S227 90 280 90 S342 174 418 174 S498 67 538 67" fill="none" stroke="var(--bleu)" stroke-width="2.5"/>
   <path d="M280 89V62" stroke="var(--texte-doux)" stroke-dasharray="4 4"/>
   <path d="M160 149 C212 71 243 60 280 69 S360 150 402 157" fill="none" stroke="var(--bleu)" stroke-width="2" stroke-dasharray="5 5" marker-end="url(#pointe-bascule)"/>
   <circle cx="148" cy="163" r="10" fill="#fff" stroke="var(--bleu)" stroke-width="2"/>
   <circle cx="418" cy="163" r="10" fill="var(--bleu)"/>
   <g text-anchor="middle">
    <text x="280" y="52">Seuil de basculement</text>
    <text x="190" y="96">Choc</text>
    <text x="148" y="229">Paysage boisé</text>
    <text x="418" y="229">Paysage dégradé</text>
   </g>
  </svg>
  <figcaption>Schéma conceptuel d’après <a href="https://ecologyandsociety.org/vol9/iss2/art5/" target="_blank" rel="noopener noreferrer">Walker, Holling, Carpenter et Kinzig (2004)</a>.</figcaption>
 </figure>
</section>
<section class="spread flip" data-page="leviers">
 <div class="copy"><h2>Quels leviers pour restaurer le paysage&nbsp;?</h2><p>Planter peut aider si les jeunes arbres ont le temps de pousser. Des solutions de cuisson, des revenus alternatifs ou la gestion du bétail peuvent réduire les pressions sur la repousse.</p><p>Le choix des interventions dépend des usages du sol, des droits d’accès et des moyens d’existence.</p></div>
 <figure><dl class="paysage-cas"><div><dt>Bois-énergie</dt><dd>Réduire les prélèvements avec d’autres solutions de cuisson.</dd></div><div><dt>Revenus</dt><dd>Diversifier les activités pour réduire la dépendance à la coupe.</dd></div><div><dt>Bétail</dt><dd>Protéger les jeunes arbres dans les zones de pâturage.</dd></div></dl></figure>
</section>
<section class="spread" data-page="restauration">
 <div class="copy"><h2>Quand la restauration s’entretient</h2><p>Si les arbres repoussent, ils protègent mieux les sols. De meilleures récoltes peuvent soutenir les revenus et réduire le besoin de couper du bois. La repousse est alors mieux préservée.</p></div>
 ${restauration}
</section>
`;

export default function render(el, apri){
 rendreFeuillet(el, apri, 'Boucles de rétroaction', contenu);
}

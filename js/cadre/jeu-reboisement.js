const facteurs = [
 {nom:'Couvert forestier', x:113, y:80, position:20, signe:'+'},
 {nom:'Protection des sols', x:337, y:80, position:20, signe:'+'},
 {nom:'Revenus des ménages', x:337, y:222, position:286, signe:'−'},
 {nom:'Prélèvements de bois', x:113, y:222, position:286, signe:'−'}
];

const leviers = [
 {nom:'Plantation', initial:45},
 {nom:'Revenus alternatifs', initial:0},
 {nom:'Alternatives au bois-énergie', initial:0},
 {nom:'Protection contre le bétail', initial:0}
];

const depart = [30,30,30,60];

export function afficherJeu(el, apri){
 const jeu = apri.h(`<div class="cad-jeu">
  <div class="cad-jeu-reglages">
   <h2>Tester le concept</h2>
   <small>Simulation exploratoire · Reboisement</small>
   <div class="cad-jeu-leviers" role="group" aria-label="Leviers pour le prochain tour">
    ${leviers.map(({nom,initial})=>`<div><label>${nom}<span aria-hidden="true">${initial}</span><input type="range" min="0" max="100" step="5" value="${initial}"></label></div>`).join('')}
   </div>
   <div class="cad-jeu-actions">
    <button type="button" data-avancer>Faire un tour <span aria-hidden="true">↻</span></button>
    <button type="button" data-reset aria-label="Recommencer" title="Recommencer">↶</button>
   </div>
  </div>
  <svg class="cad-jeu-schema" viewBox="0 0 450 305" role="img" aria-label="Boucle causale du reboisement">
   <defs><marker id="pointe-jeu-boucle" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8z" fill="var(--bleu)"/></marker></defs>
   <g class="cad-jeu-liens">
    ${facteurs.map(({signe,x,y},i)=>{
     const suivant = facteurs[(i+1)%facteurs.length];
     const mx = (x+suivant.x)/2;
     const my = (y+suivant.y)/2;
     return `<line marker-end="url(#pointe-jeu-boucle)"/><text x="${mx}" y="${my}" dominant-baseline="central">${signe}</text>`;
    }).join('')}
   </g>
   <g class="cad-jeu-facteurs">
    ${facteurs.map(({nom,x,y,position})=>`<g><circle cx="${x}" cy="${y}" r="26"/><text class="cad-jeu-valeur" x="${x}" y="${y}" dominant-baseline="central"></text><text x="${x}" y="${position}">${nom}</text></g>`).join('')}
   </g>
  </svg>
  <span class="cad-jeu-annonce" role="status"></span>
 </div>`);
 el.replaceChildren(jeu);

 const curseurs = [...jeu.querySelectorAll('input')];
 const cercles = [...jeu.querySelectorAll('.cad-jeu-facteurs circle')];
 const nombres = [...jeu.querySelectorAll('.cad-jeu-valeur')];
 const liens = [...jeu.querySelectorAll('.cad-jeu-liens line')];
 const schema = jeu.querySelector('svg');
 const annonce = jeu.querySelector('.cad-jeu-annonce');
 let etat = depart;
 let tour = 0;

 function afficher(){
  const valeurs = etat.map(Math.round);
  const rayons = valeurs.map(valeur=>26+.23*valeur);
  facteurs.forEach(({x,y},i)=>{
   const suivant = (i+1)%facteurs.length;
   const dx = facteurs[suivant].x-x;
   const dy = facteurs[suivant].y-y;
   const distance = Math.hypot(dx,dy);
   const debut = (rayons[i]+5)/distance;
   const fin = 1-(rayons[suivant]+6)/distance;
   cercles[i].style.setProperty('r',rayons[i]+'px');
   nombres[i].textContent = valeurs[i];
   for(const [attribut,valeur] of Object.entries({x1:x+dx*debut,y1:y+dy*debut,x2:x+dx*fin,y2:y+dy*fin})){
    liens[i].setAttribute(attribut,valeur);
   }
  });
  const resume = facteurs.map(({nom},i)=>nom+' '+valeurs[i]+' sur 100').join(', ');
  schema.setAttribute('aria-label','Boucle causale du reboisement. '+resume+'.');
  annonce.textContent = (tour ? 'Tour '+tour : 'État initial')+'. '+resume+'.';
 }

 function afficherReglage(curseur){
  curseur.previousElementSibling.textContent = curseur.value;
 }
 curseurs.forEach(curseur=>curseur.addEventListener('input',()=>afficherReglage(curseur)));
 jeu.querySelector('[data-avancer]').onclick = ()=>{
  etat = avancer(etat,curseurs.map(curseur=>Number(curseur.value)));
  tour++;
  afficher();
 };
 jeu.querySelector('[data-reset]').onclick = ()=>{
  etat = depart;
  tour = 0;
  curseurs.forEach((curseur,i)=>{
   curseur.value = leviers[i].initial;
   afficherReglage(curseur);
  });
  afficher();
 };
 afficher();
}

function avancer(etat, actions){
 const [foret,sols,revenus,bois] = etat;
 const [plantation,alternatives,energie,protection] = actions;
 const borner = valeur=>Math.max(0,Math.min(100,valeur));
 // Indices pédagogiques sur 100. Un tour propage les effets autour de la boucle.
 const revenuSuivant = borner(revenus+.5*(15+.6*sols+.55*alternatives-revenus));
 const boisSuivant = borner(bois+.6*((85-.7*revenuSuivant)*(1-.009*energie)-bois));
 const repousse = (4+.20*plantation)*(1-foret/100);
 const foretSuivante = borner(foret+repousse-.22*boisSuivant-4*(1-protection/100));
 const solsSuivants = sols+.45*(foretSuivante-sols);
 return [foretSuivante,solsSuivants,revenuSuivant,boisSuivant];
}

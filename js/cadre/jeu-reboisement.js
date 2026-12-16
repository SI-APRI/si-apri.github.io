const facteurs = {
 foret:{nom:'Couvert forestier',x:245,y:72,etiquette:18},
 sols:{nom:'Protection des sols',x:100,y:179,etiquette:116,etiquetteX:82},
 revenus:{nom:'Revenus des ménages',x:139,y:310,etiquette:365},
 bois:{nom:'Prélèvements de bois',x:368,y:310,etiquette:365},
 regeneration:{nom:'Régénération',x:394,y:179,etiquette:116,etiquetteX:421}
};

const relations = [
 ['foret','sols','+'],
 ['sols','revenus','+'],
 ['revenus','bois','−'],
 ['bois','regeneration','−'],
 ['sols','regeneration','+'],
 ['bois','foret','−',-20],
 ['regeneration','foret','+',-27],
 ['foret','regeneration','+',-27]
];

const leviers = [
 {nom:'Plantation',unite:'de la surface ciblée plantée',initial:45},
 {nom:'Revenus alternatifs',unite:'des ménages ciblés accompagnés',initial:0},
 {nom:'Alternatives au bois-énergie',unite:'des ménages ciblés équipés',initial:0},
 {nom:'Protection contre le bétail',unite:'des parcelles plantées protégées',initial:0}
];
const depart = {foret:30,sols:30,revenus:30,bois:60,regeneration:22};
const seuil = .02;

export function afficherJeu(el, apri){
 const jeu = apri.h(`<div class="cad-jeu">
  <h2 class="lecture-titre">Tester le concept</h2>
  <div class="cad-jeu-reglages">
   <small>Simulation exploratoire · Reboisement</small>
   <div class="cad-jeu-initial">
    <h3>Situation initiale</h3>
    <p>Dans ce paysage fictif, la forêt couvre ${depart.foret}&nbsp;% du territoire. Les indices sur 100 sont de ${depart.sols} pour les sols, ${depart.revenus} pour les revenus, ${depart.bois} pour les prélèvements de bois et ${depart.regeneration} pour la régénération.</p>
   </div>
   <div class="cad-jeu-leviers" role="group" aria-label="Leviers du système">
    ${leviers.map(({nom,unite,initial},i)=>`<div class="cad-jeu-levier">
     <div><label for="cad-jeu-levier-${i}">${nom}</label><small id="cad-jeu-unite-${i}">% ${unite}</small></div>
     <div class="cad-jeu-dose">
      <button type="button" data-pas="-5" aria-label="Diminuer de 5 points · ${nom}">−</button>
      <span><input id="cad-jeu-levier-${i}" type="number" min="0" max="100" step="1" inputmode="numeric" value="${initial}" aria-describedby="cad-jeu-unite-${i}"><span aria-hidden="true">%</span></span>
      <button type="button" data-pas="5" aria-label="Augmenter de 5 points · ${nom}">+</button>
     </div>
    </div>`).join('')}
   </div>
   <div class="cad-jeu-actions">
    <button type="button" data-avancer>Lancer la simulation</button>
    <button type="button" data-reset aria-label="Recommencer" title="Recommencer">↶</button>
   </div>
   <p class="cad-jeu-statut" role="status"></p>
  </div>
  <svg class="cad-jeu-schema" viewBox="0 0 490 375" role="img" aria-label="Réseau causal du reboisement">
   <defs><marker id="pointe-jeu-boucle" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7z" fill="var(--bleu)"/></marker></defs>
   <g class="cad-jeu-liens">
    ${relations.map(([, ,signe])=>`<g><path fill="none" marker-end="url(#pointe-jeu-boucle)"/><text dominant-baseline="central">${signe}</text></g>`).join('')}
   </g>
   <g class="cad-jeu-facteurs">
    ${Object.entries(facteurs).map(([id,{nom,x,y,etiquette,etiquetteX=x}])=>`<g data-facteur="${id}"><circle cx="${x}" cy="${y}" r="23"/><text class="cad-jeu-valeur" x="${x}" y="${y-5}" dominant-baseline="central"></text><text class="cad-jeu-unite" x="${x}" y="${y+14}">${id==='foret' ? '%' : '/ 100'}</text><text x="${etiquetteX}" y="${etiquette}">${nom}</text></g>`).join('')}
   </g>
  </svg>
 </div>`);
 el.replaceChildren(jeu);

 const reglages = [...jeu.querySelectorAll('input')];
 let actions = leviers.map(({initial})=>initial);
 const noeuds = [...jeu.querySelectorAll('[data-facteur]')];
 const liens = [...jeu.querySelector('.cad-jeu-liens').children];
 const schema = jeu.querySelector('svg');
 const statut = jeu.querySelector('.cad-jeu-statut');
 const lancer = jeu.querySelector('[data-avancer]');
 let etat = depart;
 let animation = null;

 function afficher(){
  const valeurs = Object.fromEntries(Object.entries(etat).map(([id,valeur])=>[id,Math.round(valeur)]));
  const rayons = Object.fromEntries(Object.entries(valeurs).map(([id,valeur])=>[id,23+.18*valeur]));
  noeuds.forEach(noeud=>{
   const id = noeud.dataset.facteur;
   noeud.querySelector('circle').style.setProperty('r',rayons[id]+'px');
   noeud.querySelector('.cad-jeu-valeur').textContent = valeurs[id];
  });
  relations.forEach(([source,cible,,courbure=0],i)=>{
   const a = facteurs[source], b = facteurs[cible];
   const dx = b.x-a.x, dy = b.y-a.y;
   const longueur = Math.hypot(dx,dy);
   const milieu = {x:(a.x+b.x)/2-courbure*dy/longueur,y:(a.y+b.y)/2+courbure*dx/longueur};
   const debut = raccourcir(a,milieu,rayons[source]+4);
   const fin = raccourcir(b,milieu,rayons[cible]+5);
   const [trace,signe] = liens[i].children;
   trace.setAttribute('d',`M${debut.x},${debut.y} Q${milieu.x},${milieu.y} ${fin.x},${fin.y}`);
   signe.setAttribute('x',(debut.x+2*milieu.x+fin.x)/4);
   signe.setAttribute('y',(debut.y+2*milieu.y+fin.y)/4);
  });
  const resume = Object.entries(facteurs).map(([id,{nom}])=>nom+' '+valeurs[id]+(id==='foret' ? ' % du territoire' : ' sur 100')).join(', ');
  schema.setAttribute('aria-label','Réseau causal du reboisement. '+resume+'.');
 }

 function arreter(){
  clearInterval(animation);
  animation = null;
  lancer.removeAttribute('aria-disabled');
 }
 function appliquerReglage(i,valeur){
  const niveau = Math.max(0,Math.min(100,Math.round(valeur)));
  if(actions[i]!==niveau && animation===null) statut.textContent = 'Réglages modifiés';
  actions[i] = niveau;
 }
 reglages.forEach((champ,i)=>{
  champ.addEventListener('input',()=>{
   if(Number.isFinite(champ.valueAsNumber)) appliquerReglage(i,champ.valueAsNumber);
  });
  champ.addEventListener('change',()=>{champ.value = actions[i];});
  champ.closest('.cad-jeu-dose').querySelectorAll('[data-pas]').forEach(bouton=>{
   bouton.onclick = ()=>{
    appliquerReglage(i,actions[i]+Number(bouton.dataset.pas));
    champ.value = actions[i];
   };
  });
 });

 function calculer(pas){
  let stable = false;
  for(let i=0;i<pas && !stable;i++){
   const suivant = avancer(etat,actions);
   stable = Object.keys(etat).every(id=>Math.abs(suivant[id]-etat[id])<seuil);
   etat = suivant;
  }
  afficher();
  if(stable){
   arreter();
   statut.textContent = 'Équilibre atteint';
  }
 }

 lancer.onclick = ()=>{
  if(animation!==null) return;
  statut.textContent = 'Le système évolue…';
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
   calculer(500);
   return;
  }
  lancer.setAttribute('aria-disabled','true');
  animation = setInterval(()=>{
   if(el.isConnected) calculer(2);
   else arreter();
  },85);
  calculer(1);
 };

 jeu.querySelector('[data-reset]').onclick = ()=>{
  arreter();
  etat = depart;
  actions = leviers.map(({initial})=>initial);
  reglages.forEach((champ,i)=>{champ.value = actions[i];});
  statut.textContent = 'Situation initiale rétablie';
  afficher();
 };
 afficher();
}

function raccourcir(a,b,distance){
 const dx = b.x-a.x, dy = b.y-a.y;
 const part = distance/Math.hypot(dx,dy);
 return {x:a.x+dx*part,y:a.y+dy*part};
}

function avancer(etat,actions){
 const {foret,sols,revenus,bois,regeneration} = etat;
 const [plantation,alternatives,energie,protection] = actions;
 // Le couvert est exprimé en pourcentage. Les autres facteurs sont des indices.
 // Chaque facteur lit le même état précédent. Les cibles sont bornées et
 // leur sensibilité totale aux autres facteurs est inférieure à 1.
 const cibles = {
  foret:8+.79*regeneration-.18*bois,
  sols:12+.82*foret,
  revenus:12+.56*sols+.57*alternatives,
  bois:(87-.74*revenus)*(1-.009*energie),
  regeneration:6+.46*plantation+.22*protection+.20*foret+.24*sols-.38*bois
 };
 return Object.fromEntries(Object.entries(cibles).map(([id,cible])=>{
  const cibleBornee = Math.max(0,Math.min(100,cible));
  return [id,etat[id]+.35*(cibleBornee-etat[id])];
 }));
}

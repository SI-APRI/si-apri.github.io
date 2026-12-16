export function afficherJeu(el, apri){
 const jeu = apri.h(`<div class="cad-jeu">
  <h2>Tester le concept</h2>
  <p>Quel choix aide la forêt à se régénérer&nbsp;?</p>
  <div class="cad-jeu-actions" role="group" aria-label="Scénarios">
   <button type="button" data-scenario="seul" aria-pressed="false">Planter seul</button>
   <button type="button" data-scenario="ensemble" aria-pressed="false">Agir ensemble</button>
  </div>
  <div class="cad-jeu-resultats" aria-label="État du paysage">
   ${['Couvert forestier','Survie des jeunes arbres','Protection des sols'].map(label=>`<div><span>${label}</span><strong></strong><progress max="100" aria-label="${label}"></progress></div>`).join('')}
  </div>
  <fieldset class="cad-jeu-leviers"><legend>Essayer d’autres leviers</legend>
   <label><input type="checkbox" value="revenus"> Revenus alternatifs</label>
   <label><input type="checkbox" value="energie"> Alternatives au bois-énergie</label>
   <label><input type="checkbox" value="elevage"> Gestion des animaux</label>
  </fieldset>
  <div class="cad-jeu-bas">
   <p class="cad-jeu-bilan" aria-live="polite"></p>
   <button type="button" class="cad-jeu-reset" aria-label="Recommencer" title="Recommencer">↻</button>
  </div>
 </div>`);
 el.replaceChildren(jeu);

 const scenarios = [...jeu.querySelectorAll('[data-scenario]')];
 const leviers = [...jeu.querySelectorAll('input')];
 const mesures = [...jeu.querySelectorAll('progress')];
 const bilan = jeu.querySelector('.cad-jeu-bilan');
 const depart = [30,60,75,10,30,30];
 let animation = 0;

 function afficher(etat){
  [etat[4],etat[3],etat[5]].forEach((niveau,i)=>{
   const valeur = Math.round(niveau);
   mesures[i].value = valeur;
   mesures[i].previousElementSibling.textContent = valeur+' / 100';
  });
 }
 function afficherScenario(id){
  scenarios.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.scenario===id)));
 }
 function simuler(){
  cancelAnimationFrame(animation);
  const actions = [85,...leviers.map(c=>c.checked ? 80 : 0)];
  const trajectoire = [depart];
  for(let i=0;i<40;i++) trajectoire.push(avancer(trajectoire[i],actions));
  bilan.textContent = '';
  afficher(depart);
  const terminer = ()=>{
   const fin = trajectoire.at(-1);
   afficher(fin);
   const variation = Math.round(fin[4])-depart[4];
   bilan.textContent = variation>0 ? 'Couvert forestier en hausse de '+variation+' points.' :
    variation<0 ? 'Couvert forestier en baisse de '+Math.abs(variation)+' points.' : 'Couvert forestier stable.';
  };
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){terminer();return;}
  const debut = performance.now();
  function image(instant){
   if(!el.isConnected || jeu.closest('[hidden]'))return;
   const pas = Math.floor((instant-debut)/65);
   if(pas>=40){terminer();return;}
   afficher(trajectoire[Math.max(0,pas)]);
   animation = requestAnimationFrame(image);
  }
  animation = requestAnimationFrame(image);
 }

 scenarios.forEach(b=>b.onclick=()=>{
  leviers.forEach(c=>{c.checked=b.dataset.scenario==='ensemble';});
  afficherScenario(b.dataset.scenario);
  simuler();
 });
 leviers.forEach(c=>c.onchange=()=>{
  afficherScenario(leviers.every(c=>c.checked) ? 'ensemble' : leviers.every(c=>!c.checked) ? 'seul' : '');
  simuler();
 });
 jeu.querySelector('.cad-jeu-reset').onclick=()=>{
  cancelAnimationFrame(animation);
  leviers.forEach(c=>{c.checked=false;});
  afficherScenario('');
  bilan.textContent='';
  afficher(depart);
 };
 afficher(depart);
}

function avancer(etat, actions){
 const [revenus,bois,animaux,survie,foret,sols] = etat;
 const [plantation,emplois,energie,elevage] = actions;
 // Modèle pédagogique de reboisement du Cadre. Le pas lit les états précédents.
 return [
  revenus+.23*(15+.52*emplois+.30*sols-revenus),
  bois+.32*((70-.55*revenus+.22*foret)*(1-.009*energie)-bois),
  animaux+.4*(75*(1-.009*elevage)-animaux),
  survie+.38*(Math.max(0,25+.6*plantation-.65*bois-.65*animaux)-survie),
  foret+.09*survie*(1-foret/100)-.035*bois-.025*animaux,
  sols+.12*(foret-sols)
 ].map(niveau=>Math.max(0,Math.min(100,niveau)));
}

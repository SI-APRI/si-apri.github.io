import afficherMesure from './mesure-feuillet.js?v=catalogue-diapositive';
import afficherPaysages from './paysage-feuillet.js?v=schemas';
import afficherBoucles from './boucles-feuillet.js';

export default async function render(el, apri){
 const styles = document.createElement('style');
 styles.textContent = `
  #cadre .zone-onglet:has(.lecture-cadre){overflow:hidden!important;overscroll-behavior:auto}
  #cadre .zone-onglet .lecture-cadre{display:flex;flex-direction:column;min-height:0;height:100%}
  #cadre .lecture-ecran{overflow-y:auto;min-height:0;flex:1 1 auto;scrollbar-width:thin;background:white}
  #cadre .lecture-diapo{min-width:0}
  #cadre .lecture-diapo section{min-height:0}
  #cadre .lecture-diapo .cadre-feuillet{padding:clamp(12px,1.7vw,22px)}
  #cadre .lecture-diapo .spread{border:0;margin:0;padding:0;align-items:center;gap:clamp(18px,4vw,52px)}
  #cadre .lecture-diapo [data-ouverture] .copy{min-height:0;margin:0;padding:clamp(18px,3vw,36px)}
  #cadre .lecture-diapo [data-ouverture] .copy h2{font-size:clamp(30px,4vw,56px);margin-bottom:16px}
  #cadre .lecture-diapo .capacites-schema{padding-block:4px}
  #cadre .lecture-diapo .capacites-schema li{padding-block:7px}
  #cadre .lecture-diapo .capacites-schema li:not(:last-child)::after{top:30px;bottom:-30px}
  #cadre .lecture-diapo:has([data-ouverture]) .spread{grid-template-columns:minmax(0,40fr) minmax(0,60fr)}
  #cadre .lecture-commandes{
   display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0 0;
   border-top:1px solid var(--filet);flex-shrink:0
  }
  #cadre .lecture-commandes button{
   min-height:40px;padding:6px 12px;border:1px solid var(--filet);border-radius:6px;
   color:var(--texte);background:white;font:inherit;font-size:14px;cursor:pointer
  }
  #cadre .lecture-commandes button:disabled{opacity:.5;cursor:default}
  #cadre .lecture-commandes button:focus-visible,#cadre .lecture-ecran:focus-visible{outline:2px solid var(--bleu);outline-offset:-2px}
  #cadre .lecture-position{color:var(--texte-doux);margin:0;font-size:13px;text-align:center}
  #cadre .lecture-position strong{display:block;color:var(--texte);font-weight:650}
  #cadre .lecture-diapo.est-animee{animation:cadre-entree-diapo 260ms ease-out}
  @keyframes cadre-entree-diapo{from{opacity:.25;transform:translateY(var(--sens,12px))}to{opacity:1;transform:translateY(0)}}
  @media(max-width:1100px){#cadre .lecture-ecran{max-height:70dvh}}
  @media(prefers-reduced-motion:reduce){#cadre .lecture-diapo.est-animee{animation:none}}
 `;
 const lecture = apri.h(`<div class="lecture-cadre" role="region" aria-label="Présentation du cadre de résilience">
  <div class="lecture-ecran" tabindex="0" aria-label="Diapositive en cours"></div>
  <nav class="lecture-commandes" aria-label="Navigation de la présentation">
   <button type="button" data-direction="-1">Précédent</button>
   <p class="lecture-position" aria-live="polite"><strong></strong><span></span></p>
   <button type="button" data-direction="1">Suivant</button>
  </nav>
 </div>`);
 const ecran = lecture.querySelector('.lecture-ecran');
 const sources = ['modele','paysage','boucles'].map(id=>({id,conteneur:document.createElement('div')}));
 const attente = afficherMesure(sources[0].conteneur,apri);
 afficherPaysages(sources[1].conteneur,apri);
 afficherBoucles(sources[2].conteneur,apri);

 const styleFeuillet = sources[0].conteneur.querySelector('style');
 const diapositives = [];
 for(const {id,conteneur} of sources){
  const article = conteneur.querySelector('.cadre-feuillet');
  const sections = [...article.children];
  for(const [indice, section] of sections.entries()){
   const habillage = document.createElement('div');
   habillage.className = article.className;
   habillage.append(section);
   ajouterDiapo(ecran, diapositives, habillage, indice===0 ? 'cadre-lecture-'+id : section.id);
  }
  const catalogue = conteneur.querySelector('#mesure-indicateurs-echelles');
  if(catalogue) ajouterDiapo(ecran, diapositives, catalogue);
 }
 el.replaceChildren(styleFeuillet, styles, lecture);
 piloter(lecture, ecran, diapositives);
 await attente;
}

function ajouterDiapo(ecran, diapositives, contenu, id){
 const diapo = document.createElement('div');
 diapo.className = 'lecture-diapo';
 if(id) diapo.id = id;
 diapo.hidden = true;
 diapo.append(contenu);
 diapositives.push(diapo);
 ecran.append(diapo);
}

function piloter(lecture, ecran, diapositives){
 const precedent = lecture.querySelector('[data-direction="-1"]');
 const suivant = lecture.querySelector('[data-direction="1"]');
 const titre = lecture.querySelector('.lecture-position strong');
 const position = lecture.querySelector('.lecture-position span');
 let enCours = -1;
 function ouvrir(index, animer = true){
  if(index<0 || index>=diapositives.length || index===enCours) return;
  const ancienne = diapositives[enCours];
  if(ancienne?.contains(document.activeElement)) ecran.focus({preventScroll:true});
  if(ancienne) ancienne.hidden = true;
  const nouvelle = diapositives[index];
  nouvelle.style.setProperty('--sens',index>enCours ? '12px' : '-12px');
  nouvelle.classList.toggle('est-animee',animer);
  nouvelle.hidden = false;
  ecran.scrollTop = 0;
  enCours = index;
  titre.textContent = nouvelle.querySelector('h2').textContent;
  position.textContent = (index+1)+' / '+diapositives.length;
  precedent.disabled = index===0;
  suivant.disabled = index===diapositives.length-1;
 }

 precedent.onclick = ()=>ouvrir(enCours-1);
 suivant.onclick = ()=>ouvrir(enCours+1);
 lecture.addEventListener('cadre:ouvrir',event=>{
  const index = diapositives.findIndex(diapo=>diapo.id===event.detail || diapo.firstElementChild.id===event.detail);
  ouvrir(index,false);
 });

 let dernierMouvement = -Infinity;
 let verrou = false;
 let somme = 0;
 lecture.addEventListener('wheel',event=>{
  if(event.ctrlKey || !event.deltaY || Math.abs(event.deltaX)>Math.abs(event.deltaY)) return;
  const sens = Math.sign(event.deltaY);
  const maintenant = performance.now();
  if(maintenant-dernierMouvement>180){verrou=false;somme=0;}
  dernierMouvement = maintenant;
  if(verrou){event.preventDefault();return;}
  if(peutDefiler(event.target,ecran,sens)){somme=0;return;}
  if(enCours+sens<0 || enCours+sens>=diapositives.length) return;
  event.preventDefault();
  const delta = event.deltaY * (event.deltaMode===1 ? 16 : event.deltaMode===2 ? ecran.clientHeight : 1);
  somme = Math.sign(somme)===sens ? somme+delta : delta;
  if(Math.abs(somme)>=24){ouvrir(enCours+sens);verrou=true;}
 },{passive:false});

 lecture.addEventListener('keydown',event=>{
  if(event.target.closest('input,select,textarea,summary,[contenteditable],dialog,[role="tab"]'))return;
  const sens = {ArrowDown:1,ArrowUp:-1,PageDown:1,PageUp:-1}[event.key];
  if(!sens || peutDefiler(event.target,ecran,sens) || enCours+sens<0 || enCours+sens>=diapositives.length)return;
  event.preventDefault();
  ouvrir(enCours+sens);
 });
 ouvrir(0,false);
}

function peutDefiler(element, ecran, sens){
 // Une liste ou un barème trop haut garde son propre défilement.
 for(let bloc=element; bloc && ecran.contains(bloc); bloc=bloc.parentElement){
  if(!(bloc instanceof HTMLElement) || !/^(auto|scroll)$/.test(getComputedStyle(bloc).overflowY)) continue;
  const limite = bloc.scrollHeight-bloc.clientHeight;
  if((sens>0 && bloc.scrollTop<limite-2) || (sens<0 && bloc.scrollTop>2)) return true;
 }
 return (sens>0 && ecran.scrollTop<ecran.scrollHeight-ecran.clientHeight-2) ||
        (sens<0 && ecran.scrollTop>2);
}

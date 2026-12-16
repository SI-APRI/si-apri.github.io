import {afficherJeu} from './jeu-reboisement.js?v=equilibre-reseau';
import afficherReference from './document.js?v=janvier-2026';
import afficherMesure from './mesure-feuillet.js?v=capacites';
import afficherPaysages from './paysage-feuillet.js?v=schemas';
import afficherBoucles from './boucles-feuillet.js';

export default async function render(el, apri){
 const styles = document.createElement('style');
 styles.textContent = `
  #cadre .zone-onglet:has(.lecture-cadre){overflow:hidden!important;overscroll-behavior:auto}
  #cadre#cadre#cadre:has(.lecture-cadre .lecture-ecran),
  #cadre#cadre #contenu-cadre#contenu-cadre:has(.lecture-ecran),
  #cadre#cadre#cadre .zone-onglet:has(.lecture-ecran){background:#fff!important}
  section.page#cadre:has(.lecture-ecran){padding-block:calc(var(--barre) + 12px) 12px}
  #cadre#cadre #contenu-cadre#contenu-cadre:has(.lecture-ecran){
   display:flex;flex-direction:column;height:calc(100dvh - var(--barre) - 24px);
   min-height:0;overflow:hidden;padding-block:0
  }
  #cadre #contenu-cadre .zone-onglet:has(.lecture-ecran){display:flex;flex:1 1 auto;min-height:0;padding-top:0!important}
  #cadre .zone-onglet .lecture-cadre{display:grid;grid-template-rows:minmax(0,1fr) auto;width:100%;min-height:0;background:#fff}
  #cadre .lecture-cadre .cadre-feuillet{--wash:#fff}
  #cadre .lecture-cadre :is(.indicator-browser,.ib-workspace,.ib-sidebar,.ib-detail,.cad-doc,.cad-pdf,.cad-pdf-pages){background:#fff!important}
  #cadre .lecture-ecran{overflow-y:auto;min-height:0;scrollbar-width:thin;background:white}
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
  #cadre .lecture-commandes{display:flex;align-items:center;justify-content:center;gap:14px;padding:2px 0;background:#fff}
  #cadre .lecture-commandes button{
   width:38px;height:36px;padding:0;border:0;border-radius:6px;
   color:var(--bleu);background:#fff;font:26px/1 system-ui,sans-serif;cursor:pointer
  }
  #cadre .lecture-commandes button:hover{background:#f3f8fc}
  #cadre .lecture-commandes button:disabled{opacity:.33;cursor:default}
  #cadre .lecture-commandes button:focus-visible,#cadre .lecture-ecran:focus-visible{outline:2px solid var(--bleu);outline-offset:-2px}
  #cadre .lecture-progress{width:min(120px,32vw);height:3px;appearance:none;border:0;border-radius:6px;background:#e6f0f8;overflow:hidden}
  #cadre .lecture-progress::-webkit-progress-bar{background:#e6f0f8}
  #cadre .lecture-progress::-webkit-progress-value{background:var(--bleu);border-radius:6px;transition:width 220ms ease}
  #cadre .lecture-progress::-moz-progress-bar{background:var(--bleu);border-radius:6px}
  #cadre .cad-reference-diapo{padding:clamp(12px,2vw,26px);background:#fff}
  #cadre #cadre-lecture-tester:not([hidden]){display:grid;align-content:center;min-height:100%}
  #cadre .cad-jeu{
   display:grid;grid-template-columns:minmax(0,290px) minmax(0,470px);gap:clamp(16px,5vw,72px);
   align-items:center;justify-content:center;max-width:980px;margin:auto;padding:12px clamp(4px,2vw,24px)
  }
  #cadre .cad-jeu h2{font-size:clamp(25px,3vw,34px);font-weight:500;line-height:1.1;margin:0 0 5px}
  #cadre .cad-jeu small{color:var(--texte-doux);font-size:13px}
  #cadre .cad-jeu-leviers{display:grid;gap:7px;margin:14px 0}
  #cadre .cad-jeu-leviers label{display:block;color:var(--texte);font-size:13px;font-weight:500}
  #cadre .cad-jeu-leviers label span{float:right;color:var(--texte-doux);font-variant-numeric:tabular-nums}
  #cadre .cad-jeu-leviers input{display:block;width:100%;margin:1px 0 0;height:20px;accent-color:var(--bleu);cursor:pointer}
  #cadre .cad-jeu-actions{display:flex;gap:9px;align-items:center}
  #cadre .cad-jeu-actions button{
   border:1px solid var(--bleu);border-radius:6px;background:var(--bleu);color:white;
   min-height:36px;padding:5px 12px;font:600 13px Inter,system-ui,sans-serif;cursor:pointer
  }
  #cadre .cad-jeu-actions button:hover{filter:brightness(.88)}
  #cadre .cad-jeu-actions [data-reset]{background:white;color:var(--bleu);border:0;font-size:21px}
  #cadre .cad-jeu :is(button,input):focus-visible{outline:2px solid var(--bleu);outline-offset:3px}
  #cadre .cad-jeu-schema{display:block;width:100%;max-height:100%;height:auto}
  #cadre .cad-jeu-schema text{text-anchor:middle;fill:var(--texte);font-size:16px;font-weight:500}
  #cadre .cad-jeu-liens > g > path{stroke:var(--bleu);stroke-width:1.5}
  #cadre .cad-jeu-liens text{paint-order:stroke;stroke:#fff;stroke-width:9;fill:var(--bleu);font-weight:700}
  #cadre .cad-jeu-facteurs circle{fill:var(--bleu-pale);stroke:var(--bleu);stroke-width:1.4;transition:r 110ms ease-out}
  #cadre .cad-jeu-schema .cad-jeu-valeur{font-size:25px;font-weight:600;font-variant-numeric:tabular-nums}
  #cadre .cad-jeu [aria-disabled=true]{opacity:.72;cursor:default}
  #cadre .cad-jeu .cad-jeu-statut{margin:7px 0 0;min-height:1.5em;font-size:13px;color:var(--texte-doux)}
  @media(max-width:650px){
   #cadre .cad-jeu{grid-template-columns:minmax(0,440px);gap:2px}
   #cadre .cad-jeu-schema{grid-row:1}
   #cadre .cad-jeu-leviers{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:14px}
  }
  #cadre .lecture-diapo.est-animee{animation:cadre-entree-diapo 260ms ease-out}
  @keyframes cadre-entree-diapo{from{opacity:.25;transform:translateY(var(--sens,12px))}to{opacity:1;transform:translateY(0)}}
  @media(prefers-reduced-motion:reduce){#cadre .lecture-diapo.est-animee{animation:none}}
 `;
 const lecture = apri.h(`<div class="lecture-cadre" role="region" aria-label="Présentation du cadre de résilience">
  <div class="lecture-ecran" tabindex="0" aria-label="Diapositive en cours"></div>
  <nav class="lecture-commandes" aria-label="Navigation de la présentation">
   <button type="button" data-direction="-1" aria-label="Diapositive précédente" title="Précédente">‹</button>
   <progress class="lecture-progress" aria-label="Progression de la présentation"></progress>
   <button type="button" data-direction="1" aria-label="Diapositive suivante" title="Suivante">›</button>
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
 const jeu = document.createElement('div');
 afficherJeu(jeu,apri);
 ajouterDiapo(ecran,diapositives,jeu,'cadre-lecture-tester');

 const documentReference = apri.h('<div class="cad-reference-diapo"><p>Chargement…</p></div>');
 ajouterDiapo(ecran,diapositives,documentReference,'cadre-lecture-document');
 let reference;
 el.replaceChildren(styleFeuillet, styles, lecture);
 piloter(lecture, ecran, diapositives, diapo=>{
  if(diapo.id==='cadre-lecture-document' && !reference){
   reference = afficherReference(documentReference,apri).catch(erreur=>{
    console.error(erreur);
    documentReference.textContent = 'Impossible de charger le document de référence.';
   });
  }
 });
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

function piloter(lecture, ecran, diapositives, aLouverture){
 const precedent = lecture.querySelector('[data-direction="-1"]');
 const suivant = lecture.querySelector('[data-direction="1"]');
 const progression = lecture.querySelector('.lecture-progress');
 progression.max = diapositives.length;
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
  progression.value = index+1;
  aLouverture(nouvelle);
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

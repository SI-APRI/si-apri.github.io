import {afficherJeu} from './jeu-reboisement.js?v=reglages-reboisement';
import afficherReference from './document.js?v=janvier-2026';
import afficherMesure from './mesure-feuillet.js?v=mise-en-page';
import afficherPaysages from './paysage-feuillet.js?v=relief-et-terrasses';
import afficherBoucles from './boucles-feuillet.js?v=resilience-bassins';

export default async function render(el, apri){
 const styles = document.createElement('style');
 styles.textContent = `
  #cadre .zone-onglet:has(.lecture-cadre){overflow:hidden!important;overscroll-behavior:auto}
  #cadre#cadre #contenu-cadre#contenu-cadre:has(.lecture-ecran),
  #cadre#cadre#cadre .zone-onglet:has(.lecture-ecran){background:#fff!important}
  section.page#cadre#cadre:has(.lecture-ecran){
   padding-block:calc(var(--barre) + 22px) 16px;
   padding-inline:clamp(24px,5vw,80px)!important
  }
  #cadre .legende-photo:where([data-legende=cadre]){margin-top:clamp(24px,5vh,48px)}
  #cadre#cadre #contenu-cadre#contenu-cadre:has(.lecture-ecran){
   /* La carte du Territoire garde au moins 420 px, plus la bordure du cadre. */
   --hauteur-min-cadre:440px;
   --lecture-hauteur:max(var(--hauteur-min-cadre),calc(100dvh - var(--barre) - 54px));
   display:flex;flex-direction:column;height:var(--lecture-hauteur);
   min-height:0;overflow:hidden;padding:0 clamp(14px,4vw,56px)
  }
  @media(max-width:1100px){
   section.page#cadre#cadre:has(.lecture-ecran){padding-inline:16px!important}
   #cadre#cadre #contenu-cadre#contenu-cadre:has(.lecture-ecran){--hauteur-min-cadre:432px}
  }
  #cadre #contenu-cadre .zone-onglet:has(.lecture-ecran){display:flex;flex:1 1 auto;min-height:0;padding-top:0!important}
  #cadre .zone-onglet .lecture-cadre{display:grid;grid-template-rows:minmax(0,1fr) auto;width:100%;min-height:0;background:#fff}
  #cadre .lecture-cadre .cadre-feuillet{--wash:#fff}
  #cadre .lecture-cadre :is(.indicator-browser,.ib-workspace,.ib-sidebar,.ib-detail,.cad-doc,.cad-pdf,.cad-pdf-pages){background:#fff!important}
  #cadre .lecture-ecran{overflow-y:auto;min-height:0;scrollbar-width:thin;background:white}
  #cadre .lecture-diapo{min-width:0}
  #cadre .lecture-diapo section{min-height:0;scroll-snap-align:none}
  #cadre .lecture-diapo:not([hidden]):has(.cadre-feuillet){display:grid;min-height:100%}
  #cadre .lecture-diapo .cadre-feuillet{display:grid;padding:clamp(14px,2vw,26px) 0 10px}
  #cadre .lecture-diapo .spread{
   display:grid;grid-template-rows:auto minmax(min-content,1fr);row-gap:clamp(16px,3vh,32px);
   align-items:center;column-gap:clamp(22px,4vw,56px);border:0;margin:0;padding:0
  }
  #cadre .lecture-diapo .lecture-titre,
  #cadre :is(#mesure-indicateurs-echelles,.cad-reference-diapo) h2{
   grid-column:1/-1;grid-row:1;margin:0;align-self:start;
   color:var(--texte);font:400 clamp(27px,3.6vw,45px)/1.08 Georgia,'Times New Roman',serif;
   letter-spacing:-.037em
  }
  #cadre :is(#mesure-indicateurs-echelles,.cad-reference-diapo) h2{margin-bottom:12px}
  #cadre .lecture-diapo .cadre-feuillet .spread > :is(.copy,figure){grid-row:2;min-width:0}
  #cadre .lecture-diapo .cadre-feuillet .spread.flip > .copy{grid-column:2}
  #cadre .lecture-diapo .cadre-feuillet .spread.flip > figure{grid-column:1}
  #cadre .lecture-diapo #mesure-dimensions .copy p{
   font-size:clamp(16px,1.45vw,22px);line-height:1.6;max-width:39ch;margin:0
  }
  #cadre .lecture-diapo .dimensions-ressources{
   width:min(100%,470px);justify-self:start
  }
  #cadre .lecture-diapo .dimensions-ressources ul{
   margin:0;padding:0;list-style:none;border-top:1px solid var(--filet)
  }
  #cadre .lecture-diapo .dimensions-ressources li{
   border-bottom:1px solid var(--filet);padding:clamp(5px,1.15vh,12px) 0;
   color:var(--texte);font-size:clamp(15px,1.45vw,21px);line-height:1.35
  }
  #cadre .lecture-diapo [data-ouverture] .copy{min-height:0;margin:0;padding:0}
  #cadre .lecture-diapo .copy p{max-width:48ch}
  #cadre .lecture-diapo #mesure-capacites{grid-template-columns:minmax(0,46fr) minmax(0,54fr)}
  #cadre .lecture-diapo #mesure-capacites .copy p{
   max-width:37ch;font-size:clamp(16px,1.6vw,22px);line-height:1.55
  }
  #cadre .lecture-diapo #mesure-capacites .copy p+p{margin-top:14px}
  #cadre .lecture-diapo #mesure-capacites .capacites-schema{width:min(100%,480px)}
  #cadre .lecture-diapo #mesure-capacites .capacites-schema li span:not(.capacites-moment){
   font-size:clamp(13px,1.25vw,17px)
  }
  #cadre .lecture-diapo .capacites-schema{padding-block:3px}
  #cadre .lecture-diapo .capacites-schema li{padding-block:7px}
  #cadre .lecture-diapo .capacites-schema li:not(:last-child)::after{top:30px;bottom:-30px}
  #cadre .lecture-diapo .diagram svg{
   min-height:0;max-height:min(290px,calc(var(--lecture-hauteur) - 150px))
  }
  #cadre .lecture-diapo .spread[data-page=paysage]{
   grid-template-columns:minmax(0,27fr) minmax(0,73fr);column-gap:clamp(14px,2.3vw,34px);row-gap:14px
  }
  #cadre .lecture-diapo .bassin-relief svg{max-height:min(405px,calc(var(--lecture-hauteur) - 182px))}
  #cadre .legende-vallee{display:flex;justify-content:center;flex-wrap:wrap;gap:5px 14px;font-size:12px;line-height:1.4}
  #cadre .legende-vallee span::before{content:"";display:inline-block;width:12px;height:7px;margin-right:5px;background:var(--repere)}
  #cadre .legende-vallee .limite-riviere-vallee::before{
   width:18px;height:7px;background:repeating-linear-gradient(90deg,#fff 0 2px,transparent 2px 5px) center/100% 1px no-repeat,#568faf
  }
  #cadre .lecture-diapo .diagram figcaption{text-align:center}
  #cadre .lecture-diapo #mesure-indicateurs-echelles{padding:clamp(14px,2vw,26px) 0 10px!important}
  @media(max-width:700px){
   #cadre .lecture-diapo .spread{display:flex;flex-direction:column;align-items:stretch;gap:12px}
   #cadre .lecture-diapo .diagram svg{max-height:230px}
  }
  #cadre .lecture-commandes{display:flex;align-items:center;justify-content:center;gap:14px;padding:0;background:#fff;border-top:1px solid var(--filet)}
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
  #cadre .cad-reference-diapo{padding:clamp(14px,2vw,26px) 0 8px;background:#fff}
  #cadre .cad-reference-diapo .cad-pdf{min-height:100px;height:calc(var(--lecture-hauteur) - 190px)}
  #cadre #cadre-lecture-tester:not([hidden]){display:grid;min-height:100%}
  #cadre #cadre-lecture-tester:not([hidden]) > div{display:grid}
  #cadre .cad-jeu{
   display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);
   grid-template-rows:auto minmax(min-content,1fr);gap:8px clamp(18px,4vw,58px);
   align-items:center;padding:clamp(14px,2vw,26px) 0 10px
  }
  #cadre .cad-jeu small{display:block;color:var(--texte-doux);font-size:12px}
  #cadre .cad-jeu .cad-jeu-initial{margin:12px 0}
  #cadre .cad-jeu .cad-jeu-initial h3{margin:0 0 3px;font-size:15px;color:var(--texte)}
  #cadre .cad-jeu .cad-jeu-initial p{margin:0;color:var(--texte-doux);font-size:13px;line-height:1.5}
  #cadre .cad-jeu-leviers{margin:10px 0 14px;border-top:1px solid var(--filet)}
  #cadre .cad-jeu-levier{
   display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;
   padding:5px 0;border-bottom:1px solid var(--filet)
  }
  #cadre .cad-jeu-levier label{display:block;color:var(--texte);font-size:14px;font-weight:600}
  #cadre .cad-jeu-dose{
   display:flex;align-items:center;color:var(--texte);font:500 13px Inter,system-ui,sans-serif;
   border:1px solid var(--filet);border-radius:6px;background:#fff;font-variant-numeric:tabular-nums
  }
  #cadre .cad-jeu-dose > span{display:flex;align-items:center;padding-inline:1px 4px}
  #cadre .cad-jeu-dose input{
   width:3ch;padding:0;border:0;background:transparent;color:inherit;font:inherit;
   text-align:right;appearance:textfield;font-variant-numeric:tabular-nums
  }
  #cadre .cad-jeu-dose input::-webkit-inner-spin-button,
  #cadre .cad-jeu-dose input::-webkit-outer-spin-button{appearance:none;margin:0}
  #cadre .cad-jeu-dose button{
   width:29px;height:30px;border:0;border-radius:5px;padding:0;background:transparent;
   color:var(--bleu);font:500 18px/1 system-ui,sans-serif;cursor:pointer
  }
  #cadre .cad-jeu-dose button:hover{background:var(--bleu-pale)}
  #cadre .cad-jeu-actions{display:flex;gap:9px;align-items:center}
  #cadre .cad-jeu-actions button{
   border:1px solid var(--bleu);border-radius:6px;background:var(--bleu);color:white;
   min-height:36px;padding:5px 12px;font:600 13px Inter,system-ui,sans-serif;cursor:pointer
  }
  #cadre .cad-jeu-actions button:hover{filter:brightness(.88)}
  #cadre .cad-jeu-actions [data-reset]{background:white;color:var(--bleu);border:0;font-size:21px}
  #cadre .cad-jeu :is(button,input):focus-visible{outline:2px solid var(--bleu);outline-offset:3px}
  #cadre .cad-jeu-schema{display:block;width:100%;max-height:min(320px,calc(var(--lecture-hauteur) - 128px));height:auto}
  #cadre .cad-jeu-schema text{text-anchor:middle;fill:var(--texte);font-size:16px;font-weight:500}
  #cadre .cad-jeu-liens > g > path{stroke:var(--bleu);stroke-width:1.5}
  #cadre .cad-jeu-liens text{paint-order:stroke;stroke:#fff;stroke-width:9;fill:var(--bleu);font-weight:700}
  #cadre .cad-jeu-facteurs circle{fill:var(--bleu-pale);stroke:var(--bleu);stroke-width:1.4;transition:r 110ms ease-out}
  #cadre .cad-jeu-schema .cad-jeu-valeur{font-size:25px;font-weight:600;font-variant-numeric:tabular-nums}
  #cadre .cad-jeu-schema .cad-jeu-unite{font-size:10px;fill:var(--texte-doux)}
  #cadre .cad-jeu [aria-disabled=true]{opacity:.72;cursor:default}
  #cadre .cad-jeu .cad-jeu-statut{margin:7px 0 0;min-height:1.5em;font-size:13px;color:var(--texte-doux)}
  @media(max-width:700px){
   #cadre .cad-jeu{grid-template-columns:minmax(0,1fr);grid-template-rows:auto;gap:12px}
   #cadre .cad-jeu-schema{grid-row:2;max-height:240px}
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
   const titre = section.querySelector('.copy > h2, .copy > div > h2');
   if(titre){
    titre.classList.add('lecture-titre');
    section.prepend(titre);
   }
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

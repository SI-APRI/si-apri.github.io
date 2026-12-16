import {css} from './cadre/commun.js';

export const onglets = [
 {id:'modele',fr:'Mesure de la résilience',en:'Resilience measurement'},
 {id:'tester',fr:'Tester le concept',en:'Test the concept'},
 {id:'document',fr:'Document de référence',en:'Reference document'}
];

export default async function render(el,apri,actif){
 css();
 if(!onglets.some(o=>o.id===actif))actif=onglets[0].id;
 if(actif==='modele' && el.querySelector('.lecture-cadre')?.dataset.langue===apri.lang) return;
 el.innerHTML='';
 const bar=apri.barreOnglets(onglets,actif,id=>apri.aller('cadre',id));
 if(apri.lang!=='fr'){
  bar.classList.add('cadre-primary-tabs');
  bar.style.flexWrap='wrap';
  bar.style.flexShrink='0';
  el.append(bar);
 }
 const zone=document.createElement('div');zone.className='zone-onglet';zone.dataset.onglet=actif;el.append(zone);
 zone.textContent=apri.t('Chargement…','Loading…');
 try{
  if(actif==='modele'){
   if(apri.lang==='fr'){
    const m=await import('./cadre/lecture.js?v=cadre-reseau-hydrographique');if(!zone.isConnected)return;
    await m.default(zone,apri);
   }else{
    await rendreLectureTraduite(zone,apri);
   }
   const lecture = zone.querySelector('.lecture-cadre');
   if(lecture) lecture.dataset.langue = apri.lang;
  }else if(actif==='document'){
   const m=await import('./cadre/document.js?v=janvier-2026');if(!zone.isConnected)return;
   await m.default(zone,apri);
  }else{
   const m=await import('./cadre/'+actif+'.js?v=20261014b');if(!zone.isConnected)return;zone.textContent='';await m.default(zone,apri);
  }
 }catch(error){console.error('cadre',actif,error);zone.textContent=apri.t('Impossible de charger cet onglet. Réessayez.','Unable to load this tab. Please try again.');}
}

async function rendreLectureTraduite(zone, apri){
 const [guide, indicateurs, boucles] = await Promise.all([
  import('./cadre/jeu.js?v=20261014c'),
  import('./cadre/mesure-feuillet.js?v=catalogue-mesure'),
  import('./cadre/boucles.js?v=20261014c')
 ]);
 if(!zone.isConnected) return;
 const lecture = document.createElement('div');
 lecture.className = 'lecture-cadre';
 const mesure = document.createElement('section');
 mesure.id = 'cadre-lecture-modele';
 const paysage = document.createElement('section');
 paysage.id = 'cadre-lecture-paysage';
 paysage.append(apri.h(`<h2>${apri.esc(apri.t('Résilience des paysages','Landscape resilience'))}</h2>`));
 const histoire = document.createElement('div');
 paysage.append(histoire);
 const retroaction = document.createElement('section');
 retroaction.id = 'cadre-lecture-boucles';
 lecture.append(mesure, paysage, retroaction);
 zone.replaceChildren(lecture);

 await guide.default(mesure, apri);
 const navigation = mesure.querySelector('.guide-tabs');
 navigation?.querySelector('[data-cible="guide-modele"]')?.click();
 navigation?.remove();
 mesure.querySelectorAll('.guide-section').forEach(p=>{
  p.removeAttribute('role');
  p.setAttribute('aria-labelledby',p.id+'-title');
 });
 await Promise.all([
  indicateurs.ajouterCatalogue(mesure, apri),
  boucles.renderPaysage(histoire, apri),
  boucles.default(retroaction, apri)
 ]);
}

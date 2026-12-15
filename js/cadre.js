import {css} from './cadre/commun.js';

export const onglets = [
 {id:'modele',fr:'Mesure de la résilience',en:'Resilience measurement'},
 {id:'paysage',fr:'Résilience des paysages',en:'Landscape resilience'},
 {id:'boucles',fr:'Boucles de rétroaction',en:'Feedback loops'},
 {id:'tester',fr:'Tester le concept',en:'Test the concept'},
 {id:'document',fr:'Document de référence',en:'Reference document'}
];
const guide={modele:'modele'};
export default async function render(el,apri,actif){
 css();
 if(!onglets.some(o=>o.id===actif))actif=onglets[0].id;
 el.innerHTML='';
 const bar=apri.barreOnglets(onglets,actif,id=>apri.aller('cadre',id));
 bar.classList.add('cadre-primary-tabs');
 bar.style.flexWrap='wrap';
 bar.style.flexShrink='0';
 el.append(bar);
 const zone=document.createElement('div');zone.className='zone-onglet';zone.dataset.onglet=actif;el.append(zone);
 zone.textContent=apri.t('Chargement…','Loading…');
 try{
  if(actif==='paysage' && apri.lang==='fr'){
   const m=await import('./cadre/paysage-feuillet.js?v=schemas');if(!zone.isConnected)return;
   m.default(zone,apri);
  }else if(actif==='boucles' && apri.lang==='fr'){
   const m=await import('./cadre/boucles-feuillet.js');if(!zone.isConnected)return;
   m.default(zone,apri);
  }else if(actif==='paysage'){const m=await import('./cadre/boucles.js?v=20261014c');if(!zone.isConnected)return;zone.textContent='';await m.renderPaysage(zone,apri);
  }else if(actif==='ponderation'){const m=await import('./cadre/indicateurs.js');if(!zone.isConnected)return;zone.textContent='';await m.renderCatalogue(zone,apri);
  }else if(actif==='modele' && apri.lang==='fr'){
   const m=await import('./cadre/mesure-feuillet.js?v=catalogue-mesure');if(!zone.isConnected)return;
   await m.default(zone,apri);
  }else if(guide[actif]){
   const m=await import('./cadre/jeu.js?v=20261014c');if(!zone.isConnected)return;zone.textContent='';await m.default(zone,apri);
   const inner=zone.querySelector('.guide-tabs');const button=inner?.querySelector('[data-cible="guide-'+guide[actif]+'"]');button?.click();inner?.remove();
   zone.querySelectorAll('.guide-section').forEach(p=>{p.removeAttribute('role');p.setAttribute('aria-labelledby',p.id+'-title');});
   const {ajouterCatalogue} = await import('./cadre/mesure-feuillet.js?v=catalogue-mesure');
   if(zone.isConnected) await ajouterCatalogue(zone,apri);
  }else{
   const m=await import('./cadre/'+actif+'.js?v=20261014b');if(!zone.isConnected)return;zone.textContent='';await m.default(zone,apri);
  }
 }catch(error){console.error('cadre',actif,error);zone.textContent=apri.t('Impossible de charger cet onglet. Réessayez.','Unable to load this tab. Please try again.');}
}

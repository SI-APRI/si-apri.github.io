import {rendreSommaire} from './cadre/sommaire.js';

const chapitres = [
 {id:'modele',fr:'Mesure de la résilience',en:'Resilience measurement'},
 {id:'indicateurs',fr:'Indicateurs et échelles de résilience',en:'Indicators and resilience scales'},
 {id:'paysage',fr:'Résilience des paysages',en:'Landscape resilience'},
 {id:'boucles',fr:'Boucles de rétroaction',en:'Feedback loops'},
 {id:'tester',fr:'Tester le concept',en:'Test the concept'},
 {id:'document',fr:'Document de référence',en:'Reference document'}
];
export const onglets = [{id:'sommaire',fr:'Sommaire',en:'Overview'}, ...chapitres];
const guide={modele:'modele'};
export default async function render(el,apri,actif){
 actif=actif==='jeu'?'modele':actif;
 if(!onglets.some(o=>o.id===actif))actif='sommaire';
 el.classList.toggle('cadre-sommaire', actif==='sommaire');
 el.innerHTML='';
 if(actif==='sommaire'){
  rendreSommaire(el,apri);
  return;
 }
 const bar=apri.barreOnglets(chapitres,actif,id=>apri.aller('cadre',id));
 bar.classList.add('cadre-primary-tabs');el.append(bar);
 const style=document.createElement('style');style.textContent='#cadre #contenu-cadre .cadre-primary-tabs{display:flex!important;flex-wrap:wrap!important;gap:6px!important;grid-template-columns:none!important;margin-bottom:18px!important}#cadre #contenu-cadre .cadre-primary-tabs [role=tab]{flex:1 1 150px!important;min-width:0!important;white-space:normal!important}';el.append(style);
 const zone=document.createElement('div');zone.className='zone-onglet';zone.dataset.onglet=actif;el.append(zone);
 zone.textContent=apri.t('Chargement…','Loading…');
 try{
  if(actif==='paysage'){const m=await import('./cadre/boucles.js?v=20261014c');if(!zone.isConnected)return;zone.textContent='';await m.renderPaysage(zone,apri);
  }else if(actif==='ponderation'){const m=await import('./cadre/indicateurs.js');if(!zone.isConnected)return;zone.textContent='';await m.renderCatalogue(zone,apri);
  }else if(actif==='modele' && apri.lang==='fr'){
   const m=await import('./cadre/mesure-feuillet.js?v=palette-apri');if(!zone.isConnected)return;
   m.default(zone,apri);
  }else if(guide[actif]){
   const m=await import('./cadre/jeu.js?v=20261014c');if(!zone.isConnected)return;zone.textContent='';await m.default(zone,apri);
   const inner=zone.querySelector('.guide-tabs');const button=inner?.querySelector('[data-cible="guide-'+guide[actif]+'"]');button?.click();inner?.remove();
   zone.querySelectorAll('.guide-section').forEach(p=>{p.removeAttribute('role');p.setAttribute('aria-labelledby',p.id+'-title');});
  }else{
   const m=await import('./cadre/'+actif+'.js?v=20261014b');if(!zone.isConnected)return;zone.textContent='';await m.default(zone,apri);
  }
 }catch(error){console.error('cadre',actif,error);zone.textContent=apri.t('Impossible de charger cet onglet. Réessayez.','Unable to load this tab. Please try again.');}
}

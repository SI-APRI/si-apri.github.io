import afficherMesure from './mesure-feuillet.js?v=cadre-continu';
import afficherPaysages from './paysage-feuillet.js?v=schemas';
import afficherBoucles from './boucles-feuillet.js';

export default async function render(el, apri){
 const lecture = document.createElement('div');
 lecture.className = 'lecture-cadre';
 const chapitres = [
  ['modele', 'Mesure de la résilience', afficherMesure],
  ['paysage', 'Résilience des paysages', afficherPaysages],
  ['boucles', 'Boucles de rétroaction', afficherBoucles]
 ];
 const style = document.createElement('style');
 style.textContent = `
  #cadre .lecture-cadre > section{min-width:0;scroll-margin-top:calc(var(--barre) + 12px)}
  #cadre .lecture-cadre > section + section{
   border-top:3px solid var(--bleu);margin-top:clamp(28px,5vw,64px);
   padding-top:clamp(12px,2vw,28px)
  }
  #cadre .lecture-cadre [data-ouverture] .copy h2{
   font-size:clamp(32px,4.5vw,60px);line-height:1.05
  }
 `;
 el.replaceChildren(style, lecture);
 const rendus = chapitres.map(([id, titre, afficher])=>{
  const chapitre = document.createElement('section');
  chapitre.id = 'cadre-lecture-' + id;
  chapitre.setAttribute('aria-label', titre);
  lecture.append(chapitre);
  return afficher(chapitre, apri);
 });
 await Promise.all(rendus);
}

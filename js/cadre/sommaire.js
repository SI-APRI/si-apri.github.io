const TEXTES = {
 "fr": {
  "titre": "Que souhaitez-vous comprendre ?",
  "intro": "Ouvrez une question pour lire l’essentiel, puis approfondissez avec les exemples et les outils APRI.",
  "acces": "Accès directs",
  "indicateurs": "Indicateurs et échelles de résilience",
  "indicateursDesc": "Valeurs, scores, barèmes et sources.",
  "document": "Document de référence",
  "questions": [
   [
    "Qu’est-ce qui rend un territoire plus résilient ?",
    "Les ressources d’un territoire lui permettent d’anticiper un choc, d’en absorber les effets et d’adapter ses pratiques dans la durée.",
    "Approfondir le modèle APRI"
   ],
   [
    "Résilient face à quoi ?",
    "On peut étudier une forêt face à une sécheresse, ou examiner les ressources dont dispose un paysage pour faire face à plusieurs types de chocs.",
    "Comprendre la résilience des paysages"
   ],
   [
    "Comment une difficulté peut-elle s’entretenir ?",
    "Un changement peut produire des effets qui reviennent agir sur sa cause. Le cas du reboisement montre comment les revenus, les prélèvements de bois, les arbres et les sols s’influencent.",
    "Suivre la boucle du reboisement"
   ],
   [
    "Que changerait une autre intervention ?",
    "Dans l’exercice de reboisement, comparez la plantation seule et une intervention qui agit aussi sur le bois-énergie, les revenus et les animaux en divagation.",
    "Ouvrir la simulation"
   ]
  ]
 },
 "en": {
  "titre": "What would you like to understand?",
  "intro": "Open a question for the essentials, then explore the APRI examples and tools.",
  "acces": "Quick links",
  "indicateurs": "Indicators and resilience scales",
  "indicateursDesc": "Values, scores, scales and sources.",
  "document": "Reference document",
  "questions": [
   [
    "What makes a territory more resilient?",
    "The resources of a territory help it anticipate a shock, absorb its effects and adapt its practices over time.",
    "Explore the APRI model"
   ],
   [
    "Resilient to what?",
    "You can study a forest facing drought or look at the resources a landscape can draw on to cope with several kinds of shock.",
    "Understand landscape resilience"
   ],
   [
    "How can a problem reinforce itself?",
    "The effects of a change can feed back into its cause. Reforestation shows how incomes, wood harvesting, trees and soils influence one another.",
    "Follow the reforestation feedback loop"
   ],
   [
    "What would a different intervention change?",
    "In the reforestation exercise, compare planting alone with an intervention that also addresses wood fuel, incomes and free-roaming animals.",
    "Open the simulation"
   ]
  ]
 },
 "es": {
  "titre": "¿Qué le gustaría entender?",
  "intro": "Abra una pregunta para leer lo esencial y profundice con los ejemplos y las herramientas de APRI.",
  "acces": "Accesos directos",
  "indicateurs": "Indicadores y escalas de resiliencia",
  "indicateursDesc": "Valores, puntuaciones, escalas y fuentes.",
  "document": "Documento de referencia",
  "questions": [
   [
    "¿Qué hace que un territorio sea más resiliente?",
    "Los recursos del territorio le permiten anticipar una perturbación, absorber sus efectos y adaptar sus prácticas a lo largo del tiempo.",
    "Conocer el modelo APRI"
   ],
   [
    "¿Resiliente ante qué?",
    "Se puede estudiar un bosque frente a una sequía o examinar los recursos de un paisaje para afrontar varios tipos de perturbaciones.",
    "Entender la resiliencia de los paisajes"
   ],
   [
    "¿Cómo puede agravarse un problema por sus propios efectos?",
    "Los efectos de un cambio pueden volver a influir en su causa. La reforestación muestra cómo se relacionan los ingresos, la extracción de leña, los árboles y el suelo.",
    "Seguir el ciclo de la reforestación"
   ],
   [
    "¿Qué cambiaría con otra intervención?",
    "En el ejercicio de reforestación, compare la plantación por sí sola con una intervención que también actúa sobre la leña, los ingresos y los animales sueltos.",
    "Abrir la simulación"
   ]
  ]
 },
 "ht": {
  "titre": "Kisa ou ta renmen konprann?",
  "intro": "Louvri yon kesyon pou wè sa ki pi enpòtan, epi gade egzanp ak zouti APRI yo pou aprann plis.",
  "acces": "Aksè dirèk",
  "indicateurs": "Endikatè ak echèl rezilyans",
  "indicateursDesc": "Valè, nòt, echèl ak sous.",
  "document": "Dokiman referans",
  "questions": [
   [
    "Kisa ki fè yon teritwa pi rezilyan?",
    "Resous yon teritwa ede l prepare l anvan yon chòk, limite efè chòk la epi adapte pratik li yo ak tan.",
    "Aprann plis sou modèl APRI a"
   ],
   [
    "Rezilyan devan ki kalite chòk?",
    "Nou ka etidye fason yon forè reyaji devan yon sechrès, oswa gade ki resous yon peyizaj genyen pou fè fas ak plizyè kalite chòk.",
    "Konprann rezilyans peyizaj yo"
   ],
   [
    "Kijan yon pwoblèm ka kontinye akòz pwòp efè li?",
    "Efè yon chanjman ka tounen aji sou sa ki te lakòz li. Egzanp rebwazman an montre kijan revni, koupe bwa, pyebwa ak tè a enfliyanse youn lòt.",
    "Swiv bouk rebwazman an"
   ],
   [
    "Kisa ki ta chanje ak yon lòt entèvansyon?",
    "Nan egzèsis rebwazman an, konpare plante pyebwa sèlman ak yon entèvansyon ki konsidere bwa pou fè enèji, revni ak bèt k ap mache lib.",
    "Louvri similasyon an"
   ]
  ]
 }
};
const CHAPITRES = ['modele','paysage','boucles','tester'];
const FEUILLE = 'css/cadre-sommaire.css';

export function rendreSommaire(el, apri){
 if(!document.querySelector('link[data-cadre-sommaire]')){
  const feuille=document.createElement('link');
  feuille.rel='stylesheet';
  feuille.href=FEUILLE;
  feuille.setAttribute('data-cadre-sommaire','');
  document.head.append(feuille);
 }
 const t=TEXTES[apri.lang] || TEXTES.fr;
 const e=apri.esc;
 const modele={
  fr:['Comment fonctionne le paysage ?', 'Explorer la boucle forêt, charbon et cuisson.'],
  en:['How does the landscape work?', 'Explore the forest, charcoal and cooking feedback loop.'],
  es:['¿Cómo funciona el paisaje?', 'Explorar el ciclo entre bosque, carbón y cocción.'],
  ht:['Ki jan peyizaj la fonksyone ?', 'Eksplore bouk ant forè, chabon ak fason moun fè manje.']
 }[apri.lang] || [];
 const mesure={fr:'Comment mesure-t-on la résilience ?', en:'How is resilience measured?', es:'¿Cómo se mide la resiliencia?', ht:'Ki jan yo mezire rezilyans ?'};
 el.innerHTML=`
  <div class="cs-entete">
   <h2>${e(t.titre)}</h2>
   <p>${e(t.intro)}</p>
  </div>
  <div class="cs-disposition">
   <aside class="cs-acces" aria-label="${e(t.acces)}">
    <h3>${e(t.acces)}</h3>
    <a class="cs-lien-indicateurs" href="#cadre/indicateurs">
     <strong>${e(mesure[apri.lang] || mesure.fr)}</strong>
     <small>${e(t.indicateursDesc)}</small>
    </a>
    <a class="cs-lien-indicateurs" href="#boucles/foret">
     <strong>${e(modele[0])}</strong>
     <small>${e(modele[1])}</small>
    </a>
    <a class="cs-lien-document" href="#cadre/document">${e(t.document)} <span aria-hidden="true">→</span></a>
   </aside>
   <div class="cs-questions">
    ${t.questions.map(([question,reponse,libelle], i) => `
     <details name="questions-cadre"${i === 0 ? ' open' : ''}>
      <summary>${e(question)}</summary>
      <div class="cs-reponse">
       <p>${e(reponse)}</p>
       <a href="#cadre/${CHAPITRES[i]}">${e(libelle)} <span aria-hidden="true">→</span></a>
      </div>
     </details>`).join('')}
   </div>
  </div>`;
 const entree=document.querySelector('#navigation-principale [data-sec="cadre"]');
 if(entree?.contains(document.activeElement)){
  const titre=el.querySelector('h2');
  titre.tabIndex=-1;
  titre.focus({preventScroll:true});
 }
 if(entree?.matches(':hover') && !entree.classList.contains('cs-navigation-fermee')){
  entree.classList.add('cs-navigation-fermee');
  const rouvrir=()=>{
   entree.classList.remove('cs-navigation-fermee');
   entree.removeEventListener('pointerleave',rouvrir);
   entree.removeEventListener('focusin',rouvrir);
  };
  entree.addEventListener('pointerleave',rouvrir);
  entree.addEventListener('focusin',rouvrir);
 }
}

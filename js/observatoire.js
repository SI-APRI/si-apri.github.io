import {apri, SECTIONS, changerLangue, choisirOnglet} from './apri.js';

const TEXTES = {
 "fr": {
  "vues": "Vues des résultats",
  "informations": "Informations",
  "navigation": "Navigation principale",
  "langue": "Langue",
  "menu": "Menu",
  "entrees": "Explorer APRI",
  "section": "Section communale",
  "comparer": "Comparer avec (facultatif)",
  "aucun": "Sans comparaison",
  "menages": "Ménages enquêtés",
  "dimensions": "Scores par dimension",
  "bareme": "L’échelle APRI va de 0 à 10. Consultez la méthode pour connaître les repères de chaque score.",
  "absent": "Score indisponible",
  "methode": "Comprendre le calcul des scores",
  "leviers": "Explorer les interventions",
  "erreur": "Cette rubrique n’a pas pu se charger.",
  "reessayer": "Réessayer"
 },
 "en": {
  "saut": "Skip to content",
  "sous": "Information system",
  "lieu": "Haiti · Sud and Grand’Anse",
  "titre": "Landscape resilience in Haiti",
  "accroche": "Explore where the surveyed communities face the greatest challenges and what the assessment suggests doing about them.",
  "voir-resultats": "Explore the results",
  "voir-carte": "View the map",
  "photo": "Port of Corail, Grand’Anse",
  "entree-resultats": "View scores",
  "desc-resultats": "Compare communal sections across seven dimensions of resilience.",
  "entree-fiches": "Find ways to act",
  "desc-fiches": "Start with a practical problem and explore possible responses.",
  "entree-cadre": "Understand the scores",
  "desc-cadre": "See the sources, scoring scales and calculation method.",
  "resultats": "Results",
  "resultats-intro": "View scores by communal section or open the analysis tools.",
  "territoire": "Map",
  "territoire-intro": "Locate the communal sections studied in Sud and Grand’Anse.",
  "fiches": "Interventions",
  "fiches-intro": "Find possible interventions for a need, topic or indicator.",
  "cadre": "Method",
  "cadre-intro": "Understand what APRI measures and how scores are calculated.",
  "boucles": "Simulation model",
  "boucles-intro": "Explore relationships between variables and test scenarios.",
  "ressources": "Resources",
  "ressources-intro": "Find results files and information on accessing the data.",
  "apropos": "About",
  "contact": "Contact",
  "enriquillo": "Enriquillo Project",
  "voir-modele": "Open the simulation model",
  "apercu": "Territorial profile",
  "analyse": "Detailed analysis",
  "charge": "Loading…",
  "pied": "APRI · United Nations Environment Programme, Haiti",
  "vues": "Results views",
  "informations": "Information",
  "navigation": "Main navigation",
  "langue": "Language",
  "menu": "Menu",
  "entrees": "Explore APRI",
  "section": "Communal section",
  "comparer": "Compare with (optional)",
  "aucun": "No comparison",
  "menages": "Surveyed households",
  "dimensions": "Scores by dimension",
  "bareme": "The APRI scale runs from 0 to 10. See the method for each score’s benchmarks.",
  "absent": "Score unavailable",
  "methode": "How scores are calculated",
  "leviers": "Explore interventions",
  "erreur": "This section could not load.",
  "reessayer": "Try again"
 },
 "es": {
  "saut": "Saltar al contenido",
  "sous": "Sistema de información",
  "lieu": "Haití · Sur y Grand’Anse",
  "titre": "Resiliencia de los paisajes en Haití",
  "accroche": "Identifica las dificultades de las secciones comunales estudiadas y explora las posibles respuestas que plantea el diagnóstico.",
  "voir-resultats": "Explorar los resultados",
  "voir-carte": "Ver el mapa",
  "photo": "Puerto de Corail, Grand’Anse",
  "entree-resultats": "Consultar las puntuaciones",
  "desc-resultats": "Compara las secciones comunales en siete dimensiones de la resiliencia.",
  "entree-fiches": "Buscar opciones de intervención",
  "desc-fiches": "Parte de un problema concreto y explora las posibles respuestas.",
  "entree-cadre": "Entender las puntuaciones",
  "desc-cadre": "Consulta las fuentes, las escalas y el método de cálculo.",
  "resultats": "Resultados",
  "resultats-intro": "Consulta las puntuaciones por sección comunal o abre las herramientas de análisis.",
  "territoire": "Mapa",
  "territoire-intro": "Ubica las secciones comunales estudiadas en el Sur y Grand’Anse.",
  "fiches": "Intervenciones",
  "fiches-intro": "Busca posibles intervenciones según una necesidad, un tema o un indicador.",
  "cadre": "Método",
  "cadre-intro": "Descubre qué mide APRI y cómo se calculan las puntuaciones.",
  "boucles": "Modelo de simulación",
  "boucles-intro": "Explora las relaciones entre variables y prueba escenarios.",
  "ressources": "Recursos",
  "ressources-intro": "Consulta los archivos de resultados y las modalidades de acceso a los datos.",
  "apropos": "Acerca de",
  "contact": "Contacto",
  "enriquillo": "Proyecto Enriquillo",
  "voir-modele": "Abrir el modelo de simulación",
  "apercu": "Perfil territorial",
  "analyse": "Análisis detallado",
  "charge": "Cargando…",
  "pied": "APRI · Programa de las Naciones Unidas para el Medio Ambiente, Haití",
  "vues": "Vistas de resultados",
  "informations": "Información",
  "navigation": "Navegación principal",
  "langue": "Idioma",
  "menu": "Menú",
  "entrees": "Explorar APRI",
  "section": "Sección comunal",
  "comparer": "Comparar con (opcional)",
  "aucun": "Sin comparación",
  "menages": "Hogares encuestados",
  "dimensions": "Puntuaciones por dimensión",
  "bareme": "La escala APRI va de 0 a 10. Consulta el método para conocer las referencias de cada puntuación.",
  "absent": "Puntuación no disponible",
  "methode": "Cómo se calculan las puntuaciones",
  "leviers": "Explorar intervenciones",
  "erreur": "No se pudo cargar esta sección.",
  "reessayer": "Reintentar"
 },
 "ht": {
  "saut": "Ale nan kontni an",
  "sous": "Sistèm enfòmasyon",
  "lieu": "Ayiti · Sid ak Grandans",
  "titre": "Rezilyans peyizaj yo ann Ayiti",
  "accroche": "Gade ki difikilte seksyon kominal nou etidye yo ap rankontre ak ki aksyon dyagnostik la sijere.",
  "voir-resultats": "Eksplore rezilta yo",
  "voir-carte": "Gade kat la",
  "photo": "Pò Koray, Grandans",
  "entree-resultats": "Gade nòt yo",
  "desc-resultats": "Konpare seksyon kominal yo sou sèt dimansyon rezilyans lan.",
  "entree-fiches": "Chèche solisyon",
  "desc-fiches": "Chwazi yon pwoblèm konkrè epi gade ki aksyon ki posib.",
  "entree-cadre": "Konprann nòt yo",
  "desc-cadre": "Gade sous yo, echèl nòt yo ak metòd kalkil la.",
  "resultats": "Rezilta",
  "resultats-intro": "Gade nòt yo pou chak seksyon kominal oswa louvri zouti analiz yo.",
  "territoire": "Kat",
  "territoire-intro": "Jwenn seksyon kominal nou etidye yo nan Sid ak Grandans.",
  "fiches": "Entèvansyon",
  "fiches-intro": "Chèche aksyon posib selon yon bezwen, yon tèm oswa yon endikatè.",
  "cadre": "Metòd",
  "cadre-intro": "Konprann sa APRI mezire ak kijan nou kalkile nòt yo.",
  "boucles": "Modèl similasyon",
  "boucles-intro": "Gade relasyon ant varyab yo epi teste senaryo.",
  "ressources": "Resous",
  "ressources-intro": "Gade fichye rezilta yo ak fason pou jwenn aksè ak done yo.",
  "apropos": "Konsènan APRI",
  "contact": "Kontak",
  "enriquillo": "Pwojè Enriquillo",
  "voir-modele": "Louvri modèl similasyon an",
  "apercu": "Pwofil teritwa a",
  "analyse": "Analiz detaye",
  "charge": "Chajman…",
  "pied": "APRI · Pwogram Nasyonzini pou Anviwònman, Ayiti",
  "vues": "Fason pou wè rezilta yo",
  "informations": "Enfòmasyon",
  "navigation": "Navigasyon prensipal",
  "langue": "Lang",
  "menu": "Meni",
  "entrees": "Eksplore APRI",
  "section": "Seksyon kominal",
  "comparer": "Konpare ak (si ou vle)",
  "aucun": "San konparezon",
  "menages": "Kay ki te patisipe nan ankèt la",
  "dimensions": "Nòt pou chak dimansyon",
  "bareme": "Echèl APRI a soti 0 rive 10. Gade metòd la pou konnen referans yo pou chak nòt.",
  "absent": "Nòt la pa disponib",
  "methode": "Kijan nou kalkile nòt yo",
  "leviers": "Eksplore entèvansyon yo",
  "erreur": "Pati sa a pa t ka chaje.",
  "reessayer": "Eseye ankò"
 }
};
for (const element of document.querySelectorAll('[data-t]')) {
 TEXTES.fr[element.dataset.t] = element.textContent;
}

const t = (cle) => TEXTES[apri.lang][cle] ?? TEXTES.fr[cle] ?? cle;
const pages = ['accueil', ...SECTIONS.map(({id}) => id)];
const nav = document.getElementById('navigation-principale');
const menu = document.querySelector('header .menu');
const portrait = document.getElementById('portrait-territorial');
const detail = document.getElementById('contenu-resultats');
const boutonsLangue = [...document.querySelectorAll('.langue button')];
const onglets = new Map();
let version = 0;
let pageActive;
let langueTerminee;

function traduireInterface() {
 for (const element of document.querySelectorAll('header [data-t], main > section > .page-intro [data-t], #accueil [data-t], .navigation-resultats [data-t], footer [data-t], .saut-contenu')) {
  element.textContent = t(element.dataset.t);
 }
 for (const element of document.querySelectorAll('[data-label]')) {
  element.setAttribute('aria-label', t(element.dataset.label));
 }
 menu.setAttribute('aria-label', t('menu'));
 document.querySelector('.langue').setAttribute('aria-label', t('langue'));
 for (const bouton of boutonsLangue) {
  bouton.setAttribute('aria-pressed', String(bouton.dataset.l === apri.lang));
 }
}

function basculerMenu(ouvert) {
 nav.classList.toggle('ouvert', ouvert);
 menu.setAttribute('aria-expanded', String(ouvert));
}

menu.addEventListener('click', () => basculerMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) basculerMenu(false); });
document.addEventListener('keydown', (e) => {
 if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
  basculerMenu(false);
  menu.focus();
 }
});

function afficherAttente(el) {
 el.innerHTML = '<div class="chargement" role="status"></div>';
 el.firstElementChild.textContent = t('charge');
}

function afficherErreur(el) {
 el.innerHTML = '<div class="vide"><p role="status"></p><button class="bouton" type="button"></button></div>';
 el.querySelector('p').textContent = t('erreur');
 const bouton = el.querySelector('button');
 bouton.textContent = t('reessayer');
 bouton.addEventListener('click', () => location.reload());
}

async function ouvrir({navigation = false} = {}) {
 const [chemin, requete] = location.hash.slice(1).split('?');
 const [demandee, onglet] = chemin.split('/');
 if (pageActive && !pages.includes(demandee) && document.getElementById(demandee)) return;
 const id = pages.includes(demandee) ? demandee : 'accueil';
 const precedente = pageActive;
 const vuePortrait = id === 'resultats' && (!onglet || onglet === 'apercu');
 const jeton = ++version;
 pageActive = id;

 for (const page of pages) document.getElementById(page).hidden = id !== page;
 portrait.hidden = !vuePortrait;
 detail.hidden = vuePortrait;
 const suivant = document.getElementById(id);
 document.title = id === 'accueil' ? 'APRI · ' + t('titre') : t(id) + ' · APRI';
 for (const lien of nav.querySelectorAll('a')) {
  const courant = lien.hash === '#' + id || (id === 'boucles' && lien.hash === '#cadre');
  if (courant) lien.setAttribute('aria-current', lien.hash === '#' + id ? 'page' : 'location');
  else lien.removeAttribute('aria-current');
 }
 for (const lien of document.querySelectorAll('.navigation-resultats a')) {
  if (lien.dataset.vue === (vuePortrait ? 'apercu' : 'analyse')) lien.setAttribute('aria-current', 'page');
  else lien.removeAttribute('aria-current');
 }
 if (navigation && id !== precedente) {
  window.scrollTo(0, 0);
  suivant.querySelector('h1').setAttribute('tabindex', '-1');
  suivant.querySelector('h1').focus({preventScroll:true});
 }
 if (id === 'accueil') return;

 const zone = vuePortrait ? portrait : document.getElementById('contenu-' + id);
 const focusOnglet = navigation && id === precedente && document.activeElement?.matches('[role="tab"]');
 try {
  if (vuePortrait) {
   afficherAttente(zone);
   const module = await import('./portrait.js');
   const donnees = await module.donneesPortrait(apri);
   if (jeton === version) module.dessinerPortrait(zone, apri, t, donnees, new URLSearchParams(requete));
  } else {
   const module = await import('./' + id + '.js');
   if (jeton !== version) return;
   const disponibles = module.onglets ?? [];
   const choix = id === 'cadre' && onglet === 'jeu' ? 'modele' : onglet;
   const actif = disponibles.find(o => o.id === choix)?.id ?? disponibles[0]?.id;
   if (!onglets.has(id)) afficherAttente(zone);
   if (!onglets.has(id) || onglets.get(id) !== actif) {
    await choisirOnglet(id, actif);
    onglets.set(id, actif);
   }
   if (jeton === version && focusOnglet && document.activeElement === document.body) {
    zone.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:true});
   }
  }
 } catch (erreur) {
  console.error(id, erreur);
  if (jeton === version) afficherErreur(zone);
 }
}

async function choisirLangue(langue) {
 boutonsLangue.forEach(b => { b.disabled = true; });
 try {
  await changerLangue(langue);
  traduireInterface();
  langueTerminee = true;
  await ouvrir();
 } finally {
  boutonsLangue.forEach(b => { b.disabled = false; });
 }
}

for (const bouton of boutonsLangue) {
 bouton.addEventListener('click', () => choisirLangue(bouton.dataset.l));
}
window.addEventListener('hashchange', () => {
 if (langueTerminee) ouvrir({navigation:true});
});
window.addEventListener('message', (e) => {
 const carte = document.querySelector('#territoire:not([hidden]) iframe');
 if (carte?.contentWindow === e.source && e.origin === location.origin && e.data?.type === 'apri-map-wheel') {
  window.scrollBy({top: e.data.mode === 1 ? e.data.dy * 16 : e.data.dy});
 }
});

let langue = (navigator.language || 'fr').slice(0, 2);
try { langue = localStorage.getItem('apri_lang') || langue; } catch {}
await choisirLangue(Object.hasOwn(TEXTES, langue) ? langue : 'fr');

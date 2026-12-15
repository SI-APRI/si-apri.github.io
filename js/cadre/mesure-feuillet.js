const styles = `
#cadre .mesure-apri{--paper:#ffffff;--ink:var(--texte);--body:var(--texte-doux);--rule:var(--filet);--wash:var(--bleu-pale);box-sizing:border-box;color:var(--body);background:var(--paper);padding:clamp(14px,3vw,36px);font:16px/1.68 system-ui,sans-serif;nav{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:4px 14px;padding:0 0 14px}
 nav button{appearance:none;background:none;border:0;color:var(--ink);cursor:pointer;font:inherit;font-size:14px;padding:6px 4px}
 nav button:hover{text-decoration:underline}
 button:focus-visible{outline:2px solid var(--bleu);outline-offset:4px}
 a{color:var(--ink);text-underline-offset:.23em}
 .spread{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.16fr);align-items:center;column-gap:clamp(28px,6vw,85px);padding:clamp(32px,6vw,72px) 0;border-top:1px solid var(--rule);scroll-margin-top:22px}
.spread.flip{grid-template-columns:minmax(0,1.16fr) minmax(0,1fr)}
.spread.flip .copy{grid-column:2;grid-row:1}
.spread.flip figure{grid-column:1;grid-row:1}
.copy{padding:0}
.copy h2{color:var(--ink);font:400 clamp(30px,3vw,47px)/1.08 Georgia,'Times New Roman',serif;letter-spacing:-.043em;margin:0 0 16px;max-width:17ch}
.copy p{max-width:42ch;margin:0 0 10px}
.copy p:last-child{margin-bottom:0}
.copy strong{color:var(--ink);font-weight:650}

[data-page="capacites"]{grid-template-columns:minmax(0,34fr) minmax(0,66fr);gap:0;border-top:0;align-items:start;padding:0 0 clamp(34px,6vw,74px)}
[data-page="capacites"] .copy{background:var(--wash);margin-top:26px;padding:clamp(23px,3.3vw,47px);min-height:clamp(310px,33vw,420px);display:flex;flex-direction:column;justify-content:center}
[data-page="capacites"] .copy h2{color:var(--ink);font:400 clamp(39px,5.1vw,73px)/.96 Georgia,'Times New Roman',serif;letter-spacing:-.064em;margin:0 0 24px}
[data-page="capacites"] .copy p{font-size:15px}

.capacites-schema{align-self:center;width:min(100%,430px);justify-self:center;margin:0;padding:24px clamp(14px,3vw,36px)}
.capacites-schema figcaption{color:var(--ink);font-weight:650;font-size:14px;margin:0 0 10px}
.capacites-schema ol{list-style:none;padding:0;margin:0;border-top:1px solid var(--rule)}
.capacites-schema li{display:grid;grid-template-columns:11px minmax(0,1fr);column-gap:12px;position:relative;padding:10px 0 10px 1px;line-height:1.45}
.capacites-schema li::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--bleu);grid-column:1;grid-row:2;align-self:center;z-index:1}
.capacites-schema li:not(:last-child)::after{content:"";position:absolute;left:4px;top:34px;bottom:-34px;width:1px;background:var(--rule)}
.capacites-schema li>*{grid-column:2}
.capacites-schema li strong{font:400 clamp(21px,2vw,26px)/1.1 Georgia,serif;color:var(--ink);grid-row:2}
.capacites-schema li span{font-size:13px}
.capacites-schema li .capacites-moment{font-size:11px;color:var(--texte-doux);grid-row:1;margin-bottom:3px}


figure{margin:0;min-width:0}
img{display:block;width:100%;height:clamp(235px,27vw,340px);object-fit:cover}
figcaption{color:var(--texte-doux);font-size:12px;margin:8px 0 0}
.diagram svg{display:block;width:100%;height:auto;min-height:170px}
.diagram{position:relative}
#dimensions .diagram{max-width:520px}
#indicateurs .diagram svg{background:var(--wash)}
#scores .diagram{border-block:1px solid var(--rule)}
details{padding:8px 0 0;border-top:1px solid var(--rule);margin:16px 0 0}
summary{font-size:13px;font-weight:650;color:var(--texte);cursor:pointer}
details p{font-size:14px;margin:8px 0}
.copy>a{font-size:13px;display:inline-block;margin-top:15px}
a:focus-visible,summary:focus-visible{outline:2px solid var(--bleu);outline-offset:4px}
 .mesure-apri-footer{border-top:1px solid var(--rule);padding:19px 0 40px;display:flex;gap:10px 19px;flex-wrap:wrap;font-size:13px}

}
 @media(max-width:800px){#cadre .mesure-apri{nav{justify-content:flex-start}
 .spread,.spread.flip,[data-page="capacites"]{display:flex;flex-direction:column;align-items:stretch;gap:16px;padding:28px 0}
 [data-page="capacites"]{padding-top:0;gap:0}
 [data-page="capacites"] .copy{margin-top:0;min-height:0;padding:20px}
 [data-page="capacites"] .copy h2{margin-bottom:12px}
 .capacites-schema{padding:17px 4px 0; max-width:430px}
 .diagram svg{min-height:0}
 figure img{height:clamp(170px,50vw,285px)}
 }
}

`;

const contenu = `
<nav aria-label="Sommaire"><button type="button" data-chapitre="capacites">Capacités</button><button type="button" data-chapitre="dimensions">Dimensions</button><button type="button" data-chapitre="indicateurs">Indicateurs</button><button type="button" data-chapitre="donnees">Données</button><button type="button" data-chapitre="scores">Scores</button></nav>
<section id="mesure-capacites" data-page="capacites" class="spread"><div class="copy"><div><h2>Cadre de résilience</h2><p>Comment un paysage fait-il face aux chocs&nbsp;? L’APRI part des ressources des habitants et du territoire.</p><p><strong>Anticiper</strong> un choc, <strong>absorber</strong> ses effets et <strong>s’adapter</strong> dans la durée sont les trois capacités évaluées.</p></div></div><figure class="capacites-schema"><figcaption>Face à un cyclone</figcaption><ol>
<li><span class="capacites-moment">Avant le choc</span><strong>Anticiper</strong><span>Diffuser une alerte et préparer un plan communal.</span></li>
<li><span class="capacites-moment">Pendant le choc</span><strong>Absorber</strong><span>Maintenir l’accès à l’eau grâce aux réserves.</span></li>
<li><span class="capacites-moment">Dans la durée</span><strong>S’adapter</strong><span>Repenser l’aménagement des zones inondables.</span></li>
</ol></figure></section>

<section id="mesure-dimensions" data-page="dimensions" class="spread flip"><div class="copy"><div><h2>Les ressources du paysage</h2><p>Les sept dimensions décrivent les ressources que le territoire peut mobiliser. Un logement solide, un réseau d’entraide et des savoirs locaux contribuent chacun à la résilience par des mécanismes différents.</p></div></div><figure class="diagram"><svg viewBox="0 0 590 360" role="img" aria-label="Les sept dimensions du référentiel APRI" xmlns="http://www.w3.org/2000/svg"><title>Les sept dimensions du référentiel APRI</title><path d="M60 63H530" stroke="var(--filet)"/><text x="60" y="47" font-family="Georgia, serif" font-size="22" fill="var(--texte)">Infrastructures</text><circle cx="518" cy="41" r="4" fill="var(--bleu)"/><path d="M60 107H530" stroke="var(--filet)"/><text x="60" y="91" font-family="Georgia, serif" font-size="22" fill="var(--texte)">Institutions</text><circle cx="518" cy="85" r="4" fill="var(--bleu)"/><path d="M60 151H530" stroke="var(--filet)"/><text x="60" y="135" font-family="Georgia, serif" font-size="22" fill="var(--texte)">Écosystèmes</text><circle cx="518" cy="129" r="4" fill="var(--bleu)"/><path d="M60 195H530" stroke="var(--filet)"/><text x="60" y="179" font-family="Georgia, serif" font-size="22" fill="var(--texte)">Moyens d’existence</text><circle cx="518" cy="173" r="4" fill="var(--bleu)"/><path d="M60 239H530" stroke="var(--filet)"/><text x="60" y="223" font-family="Georgia, serif" font-size="22" fill="var(--texte)">Relations sociales</text><circle cx="518" cy="217" r="4" fill="var(--bleu)"/><path d="M60 283H530" stroke="var(--filet)"/><text x="60" y="267" font-family="Georgia, serif" font-size="22" fill="var(--texte)">Ressources humaines</text><circle cx="518" cy="261" r="4" fill="var(--bleu)"/><path d="M60 327H530" stroke="var(--filet)"/><text x="60" y="311" font-family="Georgia, serif" font-size="22" fill="var(--texte)">Ressources culturelles</text><circle cx="518" cy="305" r="4" fill="var(--bleu)"/></svg></figure></section>

<section id="mesure-indicateurs" data-page="indicateurs" class="spread"><div class="copy"><div><h2>De l’observation à la résilience</h2><p>Un indicateur observable sert de <strong>proxy</strong>, c’est-à-dire de mesure indirecte. Le référentiel APRI en rassemble 128.</p><details><summary>Voir les exemples dans les sept dimensions</summary><p><strong>Infrastructures.</strong> Qualité structurelle du logement face à un cyclone.</p><p><strong>Institutions.</strong> Accès des ménages aux messages d’alerte.</p><p><strong>Écosystèmes.</strong> Superficie de mangrove pour absorber la submersion côtière.</p><p><strong>Moyens d’existence.</strong> Réserve de revenu en cas de perte d’une activité.</p><p><strong>Relations sociales.</strong> Entraide des proches après un choc.</p><p><strong>Ressources humaines.</strong> Achèvement de l’éducation primaire chez les adultes comme repère de capacité d’adaptation.</p><p><strong>Ressources culturelles.</strong> Savoirs et pratiques traditionnels pour anticiper les aléas.</p></details></div></div><figure class="diagram"><svg viewBox="0 0 590 360" role="img" aria-label="La qualité du logement renseigne la capacité à absorber les effets d’un cyclone" xmlns="http://www.w3.org/2000/svg"><title>La qualité du logement renseigne la capacité à absorber les effets d’un cyclone</title>
<g fill="none" stroke="var(--bleu)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M71 161 145 102l75 59m-135-11v66h120v-66m-73 66v-35h28v35m116-47h54m-10-9 10 9-10 9"/><path d="M369 193c10-11 20-11 30 0s20 11 30 0 20-11 30 0 20 11 30 0m-120 18c10-11 20-11 30 0s20 11 30 0 20-11 30 0 20 11 30 0m-93-57c9-23 28-33 50-24 14 6 20 19 15 28-5 11-16 13-26 8-6-3-7-11-2-15 5-4 10-3 12 1"/></g>
<g font-family="system-ui,sans-serif" font-size="12" letter-spacing="2" fill="var(--texte-doux)"><text x="69" y="63">OBSERVATION</text><text x="370" y="63">CAPACITÉ</text></g>
<g font-family="Georgia,serif" font-size="25" fill="var(--texte)"><text x="69" y="264">Qualité du</text><text x="69" y="294">logement</text><text x="370" y="264">Absorber les effets</text><text x="370" y="294">d’un cyclone</text></g></svg><figcaption>Exemple du référentiel APRI · Infrastructures</figcaption></figure></section>

<section id="mesure-donnees" data-page="donnees" class="spread flip"><div class="copy"><div><h2>Quatre sources de données</h2><p>L’APRI croise les réponses aux enquêtes avec des données spatiales et des observations de terrain pour renseigner les indicateurs de résilience.</p></div></div><figure class="diagram"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 698 404" role="img" aria-labelledby="sources-apri-titre" aria-describedby="sources-apri-detail"><title id="sources-apri-titre">Quatre sources alimentent les indicateurs APRI</title><desc id="sources-apri-detail">Les enquêtes auprès des ménages, les enquêtes institutionnelles, les données géospatiales et les relevés de biodiversité convergent vers les indicateurs APRI.</desc><rect width="698" height="404" fill="var(--bleu-pale)"/><rect x="14" y="54" width="400" height="68" rx="5" fill="#ffffff" stroke="var(--filet)"/><path transform="translate(31 74)" d="M 3 13 L 13 4 L 23 13 M 6 11 L 6 23 L 20 23 L 20 11 M 11 23 L 11 16 L 15 16 L 15 23" fill="none" stroke="var(--bleu)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><text x="76" y="82" fill="var(--texte)" font-family="Georgia,serif" font-size="21">Enquêtes ménages</text><text x="77" y="103" fill="var(--texte-doux)" font-family="Segoe UI,sans-serif" font-size="13">Conditions de vie et moyens d’existence</text><path d="M 414 88 H 445" stroke="var(--bleu)" stroke-width="1.4" fill="none"/><rect x="14" y="136" width="400" height="68" rx="5" fill="#ffffff" stroke="var(--filet)"/><path transform="translate(31 156)" d="M 3 9 L 13 4 L 23 9 Z M 5 11 L 5 21 M 10 11 L 10 21 M 16 11 L 16 21 M 21 11 L 21 21 M 3 23 L 23 23" fill="none" stroke="var(--bleu)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><text x="76" y="164" fill="var(--texte)" font-family="Georgia,serif" font-size="21">Enquêtes institutionnelles</text><text x="77" y="185" fill="var(--texte-doux)" font-family="Segoe UI,sans-serif" font-size="13">Services, coordination et gouvernance</text><path d="M 414 170 H 445" stroke="var(--bleu)" stroke-width="1.4" fill="none"/><rect x="14" y="218" width="400" height="68" rx="5" fill="#ffffff" stroke="var(--filet)"/><path transform="translate(31 238)" d="M 3 7 L 9 4 L 17 7 L 23 4 L 23 20 L 17 23 L 9 20 L 3 23 Z M 9 4 L 9 20 M 17 7 L 17 23" fill="none" stroke="var(--bleu)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><text x="76" y="246" fill="var(--texte)" font-family="Georgia,serif" font-size="21">Données géospatiales</text><text x="77" y="267" fill="var(--texte-doux)" font-family="Segoe UI,sans-serif" font-size="13">Occupation du sol et caractéristiques du territoire</text><path d="M 414 252 H 445" stroke="var(--bleu)" stroke-width="1.4" fill="none"/><rect x="14" y="300" width="400" height="68" rx="5" fill="#ffffff" stroke="var(--filet)"/><path transform="translate(31 320)" d="M 5 21 C 4 11 11 6 22 4 C 22 15 18 23 6 21 M 3 24 L 16 12" fill="none" stroke="var(--bleu)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><text x="76" y="328" fill="var(--texte)" font-family="Georgia,serif" font-size="21">Relevés de biodiversité</text><text x="77" y="349" fill="var(--texte-doux)" font-family="Segoe UI,sans-serif" font-size="13">Espèces et habitats observés sur le terrain</text><path d="M 414 334 H 445" stroke="var(--bleu)" stroke-width="1.4" fill="none"/><path d="M 445 88 V 334 M 445 211 H 480 M 472 204 L 480 211 L 472 218" stroke="var(--bleu)" stroke-width="1.4" fill="none"/><rect x="495" y="165" width="184" height="92" rx="5" fill="var(--nuit)"/><text x="587" y="205" text-anchor="middle" fill="#ffffff" font-family="Georgia,serif" font-size="23">Indicateurs</text><text x="587" y="233" text-anchor="middle" fill="#ffffff" font-family="Georgia,serif" font-size="23">APRI</text></svg></figure></section>

<section id="mesure-scores" data-page="scores" class="spread"><div class="copy"><div><h2>De la valeur brute au score</h2><p>Chaque valeur brute reçoit un score de <strong>0 à 10</strong> selon le barème de son indicateur. Le score et le poids interviennent dans le calcul de la dimension.</p><details><summary>Voir comment les barèmes sont construits</summary><p>Avec une distribution régionale ou internationale fiable, la valeur observée est située dans cette distribution et reçoit le score de sa classe. En son absence, deux repères locaux, critique et optimal, encadrent les onze niveaux.</p><p>Les poids reflètent l’importance relative des indicateurs sur la base d’une évaluation d’experts.</p></details><a href="#cadre/indicateurs">Ouvrir « Indicateurs et échelles de résilience »</a></div></div><figure class="diagram"><svg viewBox="0 0 590 360" role="img" aria-label="Accès à une eau de boisson améliorée. Valeur brute 72,83 %, score APRI 4 sur 10." xmlns="http://www.w3.org/2000/svg"><title>Accès à une eau de boisson améliorée. Valeur brute 72,83 %, score APRI 4 sur 10.</title>
<g fill="var(--texte-doux)" font-family="system-ui,sans-serif" font-size="12" letter-spacing="2"><text x="54" y="60">EAU DE BOISSON AMÉLIORÉE</text><text x="55" y="123">VALEUR BRUTE</text><text x="355" y="123">SCORE APRI</text></g>
<g fill="var(--texte)" font-family="Georgia,serif"><text x="53" y="190" font-size="52">72,83 %</text><text x="355" y="190" font-size="52">4 / 10</text></g>
<path d="M55 242H535" stroke="var(--bleu)" stroke-width="1"/>
<line x1="55" y1="236" x2="55" y2="249" stroke="var(--bleu)"/><text x="55" y="275" text-anchor="middle" fill="var(--texte)" font-family="system-ui,sans-serif" font-size="14">0</text><line x1="103" y1="236" x2="103" y2="249" stroke="var(--bleu)"/><text x="103" y="275" text-anchor="middle" fill="var(--texte)" font-family="system-ui,sans-serif" font-size="14">1</text><line x1="151" y1="236" x2="151" y2="249" stroke="var(--bleu)"/><text x="151" y="275" text-anchor="middle" fill="var(--texte)" font-family="system-ui,sans-serif" font-size="14">2</text><line x1="199" y1="236" x2="199" y2="249" stroke="var(--bleu)"/><text x="199" y="275" text-anchor="middle" fill="var(--texte)" font-family="system-ui,sans-serif" font-size="14">3</text><line x1="247" y1="236" x2="247" y2="249" stroke="var(--bleu)"/><text x="247" y="275" text-anchor="middle" fill="var(--texte)" font-family="system-ui,sans-serif" font-size="14">4</text><line x1="295" y1="236" x2="295" y2="249" stroke="var(--bleu)"/><text x="295" y="275" text-anchor="middle" fill="var(--texte)" font-family="system-ui,sans-serif" font-size="14">5</text><line x1="343" y1="236" x2="343" y2="249" stroke="var(--bleu)"/><text x="343" y="275" text-anchor="middle" fill="var(--texte)" font-family="system-ui,sans-serif" font-size="14">6</text><line x1="391" y1="236" x2="391" y2="249" stroke="var(--bleu)"/><text x="391" y="275" text-anchor="middle" fill="var(--texte)" font-family="system-ui,sans-serif" font-size="14">7</text><line x1="439" y1="236" x2="439" y2="249" stroke="var(--bleu)"/><text x="439" y="275" text-anchor="middle" fill="var(--texte)" font-family="system-ui,sans-serif" font-size="14">8</text><line x1="487" y1="236" x2="487" y2="249" stroke="var(--bleu)"/><text x="487" y="275" text-anchor="middle" fill="var(--texte)" font-family="system-ui,sans-serif" font-size="14">9</text><line x1="535" y1="236" x2="535" y2="249" stroke="var(--bleu)"/><text x="535" y="275" text-anchor="middle" fill="var(--texte)" font-family="system-ui,sans-serif" font-size="14">10</text><circle cx="247" cy="242" r="8" fill="var(--bleu)"/>
<text x="55" y="317" fill="var(--texte-doux)" font-family="system-ui,sans-serif" font-size="13">Source · Fiche APRI de l’indicateur ODD 6.1.1</text></svg></figure></section>

`;

export default function render(el, apri){
 const style = document.createElement("style");
 style.textContent = styles;
 const feuillet = apri.h(`<article class="mesure-apri" aria-label="Mesure de la résilience">${contenu}</article>`);
 el.replaceChildren(style, feuillet);
 const sections = new Map([...feuillet.querySelectorAll("[data-page]")].map(p => [p.dataset.page, p]));
 feuillet.querySelector("nav").addEventListener("click", event => {
  const lien = event.target.closest("[data-chapitre]");
  const page = sections.get(lien?.dataset.chapitre);
  if(!page) return;
  const mouvementReduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = mouvementReduit ? "instant" : "smooth";
  page.querySelector("h2")?.focus({preventScroll:true});
  if(el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)){
   const mouvement = page.getBoundingClientRect().top - el.getBoundingClientRect().top;
   el.scrollTo({top:el.scrollTop+mouvement,behavior});
  }else page.scrollIntoView({block:"start",behavior});
 });
 feuillet.querySelectorAll("h2").forEach(titre => titre.tabIndex = -1);
}

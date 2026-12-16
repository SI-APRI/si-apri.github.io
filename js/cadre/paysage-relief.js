// Bloc-diagramme conceptuel. Les confluences partagent les mêmes coordonnées.
const surface = 'M73 255C101 232 112 207 135 181L166 140C189 109 217 89 248 81 280 75 308 96 330 124L358 152C386 176 415 180 444 159L487 119C514 92 537 78 561 81 582 82 601 100 620 123L658 157C689 182 719 189 747 213L791 256C810 278 802 296 782 308L507 378C488 383 474 382 453 378L104 305C70 298 52 276 73 255Z';

function maisons(inventaire){
 return inventaire.map(([x,y,taille,couleur])=>
  `<use href="#vallee-maison" transform="translate(${x} ${y}) scale(${taille})" color="${couleur}"/>`).join('');
}

function arbres(inventaire){
 return inventaire.map(([x,y,taille])=>
  `<use href="#vallee-arbre" transform="translate(${x} ${y}) scale(${taille})"/>`).join('');
}

const arbresOuest = [[217,116,.82],[240,107,1],[258,104,.78],[269,113,1],[224,130,1],[252,126,.8],[284,126,.83],[205,143,1.08],[236,147,.9],[295,142,1],[188,167,1],[214,169,.82],[229,172,.9],[170,183,.95],[188,190,.83],[156,206,1],[173,217,.9],[144,225,.8],[149,255,.93],[180,252,.78],[182,270,1],[205,268,.85],[222,283,.9],[239,268,.68]];
const arbresEst = [[531,111,.85],[551,103,.95],[568,105,.88],[583,118,.8],[538,128,.83],[564,132,.87],[599,135,.86],[602,151,.98],[625,158,.83],[639,166,.85],[653,180,.87],[679,187,1],[692,195,.72],[710,203,.86],[738,225,.88],[758,246,1.04],[738,263,.8],[766,269,.91],[724,280,1],[747,289,.84],[714,295,.8]];
const villageOuest = [[257,239,.72,'#a65843'],[275,239,.88,'#8e5a46'],[296,245,.77,'#b36548'],[310,250,.70,'#a05543'],[251,252,.8,'#a9654e'],[273,255,1.03,'#934d3e'],[292,258,.85,'#bc7354'],[311,264,.76,'#8e5747']];
const villageEst = [[621,252,.73,'#9e5a42'],[644,245,.77,'#aa6047'],[662,253,.85,'#8c4d3c'],[681,257,.68,'#b17251'],[618,269,.76,'#ad6d52'],[641,267,1.05,'#97563e'],[659,275,.80,'#a65a43'],[680,273,.73,'#965641']];

export function blocBassin(){
 return `<figure class="diagram paysage-schema bassin-relief">
  <svg viewBox="0 0 860 430" role="img" aria-labelledby="bassin-titre bassin-description">
   <title id="bassin-titre">Un bassin versant habité, de la tête de vallée à l’exutoire</title>
   <desc id="bassin-description">Les deux ruisseaux de tête de bassin forment la rivière. Elle reçoit des affluents puis quitte le bloc à l’exutoire. Sur les pentes, on voit des boisements, des semis et des terrasses. Les maisons des communautés A et B sont regroupées sur deux replats distincts des parcelles. La limite communale traverse la vallée.</desc>
   <defs>
    <clipPath id="vallee-emprise"><path d="${surface}"/></clipPath>
    <linearGradient id="vallee-herbe" x1="0" x2="1" y1="0" y2="1">
     <stop stop-color="#718a63"/><stop offset=".42" stop-color="#b9c28c"/><stop offset="1" stop-color="#809264"/>
    </linearGradient>
    <linearGradient id="vallee-bois" x1="0" x2=".82" y1="0" y2="1">
     <stop stop-color="#9cab79"/><stop offset="1" stop-color="#486749"/>
    </linearGradient>
    <linearGradient id="vallee-coupe" x1="0" x2="0" y1="0" y2="1">
     <stop stop-color="#bca88b"/><stop offset="1" stop-color="#93806a"/>
    </linearGradient>
    <pattern id="vallee-semis" width="10" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(22)">
     <rect width="10" height="9" fill="#cbb77e"/><path d="M3 7V3m0 2-2-2m2 3 2-2" stroke="#627a49" stroke-width=".9" fill="none"/>
    </pattern>
    <pattern id="vallee-cultures" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
     <rect width="9" height="9" fill="#d1b87e"/><path d="M0 2H9M0 6H9" stroke="#927342" opacity=".65" stroke-width=".9"/>
    </pattern>
    <g id="vallee-arbre">
     <ellipse cx="2.3" cy="0" rx="5.5" ry="1.7" fill="#36483b" opacity=".3"/>
     <path d="M0 0v-6" stroke="#725d42" stroke-width="1.1"/>
     <path d="M-5-5c-3-2-1-6 2-7 1-4 6-4 9-1 4 1 5 7 1 9C3-2-3-2-5-5Z" fill="#466c50"/>
     <path d="M-5-8c0-3 4-5 6-5 3 0 5 2 4 4-2 2-6 3-10 1Z" fill="#86a16f"/>
    </g>
    <g id="vallee-maison" stroke="#795f4d" stroke-width=".65" stroke-linejoin="round">
     <path d="m-8-1 9 4 10-4-9-4Z" fill="#534533" opacity=".3" stroke="none"/>
     <path d="M-8-2v-9l9 4v9Z" fill="#f1e5cb"/>
     <path d="m1-7 8-5v9L1 2Z" fill="#c6aa89"/>
     <path d="m-9-11 6-6 13 4-8 7Z" fill="currentColor"/>
     <path d="M-5-1v-5l2 1v5Z" fill="#715240" stroke="none"/>
    </g>
   </defs>
   <ellipse cx="442" cy="365" rx="337" ry="29" fill="#233c38" opacity=".05"/>
   <path d="M68 271c0 20 15 28 40 34l348 75c18 4 34 3 53-2l273-70c12-6 19-17 20-27v25c-2 12-10 21-21 26l-272 71c-23 6-33 6-57 1L107 329c-27-6-40-18-40-31Z" fill="url(#vallee-coupe)" stroke="#8a7660" stroke-width="1"/>
   <path d="M71 292c4 13 16 20 38 25l347 76c20 4 34 3 52-2l274-71c9-4 14-9 17-18" fill="none" stroke="#d8c7ae" stroke-width="1.2"/>
   <path d="${surface}" fill="url(#vallee-herbe)" stroke="#60755e" stroke-width="1.4"/>
   <g clip-path="url(#vallee-emprise)">
    <path d="M59 260 135 180 184 119 248 81 280 83 330 124c-23-4-41 3-53 17-16 20-28 27-50 36-34 14-50 38-57 65-6 22-32 45-60 53Z" fill="url(#vallee-bois)"/>
    <path d="M415 171c37-3 52-30 72-52l74-38 34 19 59 51c-28-8-44-12-66 0-21 12-32 15-54 14-39-1-54 18-76 31Z" fill="#82956a"/>
    <path d="M650 158c32 18 68 29 105 63l55 54-26 43-107 25c19-24 23-42 27-64 3-17 11-35 3-55-10-23-32-37-57-66Z" fill="url(#vallee-bois)"/>
    <path d="M187 290c33-35 78-53 110-65 39-14 50-43 74-44-6 15-13 32-8 47 10 28 42 42 51 59 16 30-13 48-5 85Z" fill="#a6b67d" opacity=".85"/>
    <path d="M369 174c24 15 50 39 81 36 28-2 44-29 81-24 35 5 63 34 48 66-12 25-48 36-49 61-1 12 20 22 19 48l-43 23-60-4c-5-8-4-30 3-46 13-29 6-41-21-54-45-22-65-49-63-77Z" fill="#c3cda0"/>
    <path d="M457 263c23 4 52 9 65 27 13 17 3 40-15 54-12 10-14 22-8 40l-44-2c-3-20 13-29 17-52 3-15-6-27-31-37-16-7-20-20-18-32Z" fill="#d2d6a9" opacity=".75"/>
    <path d="M144 207c44-16 43-51 71-67 14-8 42-12 53-27m-97 125c33-25 43-51 75-63 18-7 39-16 49-31m274-28c-18 14-33 20-49 23-42 9-58 38-77 44m190-27c-13 5-24 13-47 14-22 1-40 5-60 19m201 38c-20-19-48-28-68-32-19-3-32-3-51 4" fill="none" stroke="#edf0d0" stroke-opacity=".32" stroke-width="1.4"/>
    <path d="m206 175 25-18 34 5-14 21-31 8Z M709 294l49-13-13 19-30 8Z M571 151l26-14 30 12-22 22-27-9Z" fill="url(#vallee-semis)" stroke="#85744b" stroke-width=".85"/>
    <path d="m161 285 28-26 26 6-11 23-24 10Z M310 192l27-17 21 10-18 20-27 8Z M371 302l20-14 26 8-4 19-27 4Z M522 337l20-13 23 12-5 20-25 6Z M536 300l26-15 36 1-16 19-29 9Z" fill="url(#vallee-cultures)" stroke="#91794f" stroke-width=".85"/>
    <g fill="#ddc38c" stroke="#977b50" stroke-width=".85">
     <path d="M636 198q14-10 39-13l5 5q-26 5-41 14Z"/><path d="M640 207q18-12 46-14l5 5q-25 4-46 15Z"/>
     <path d="M645 216q23-14 52-15l6 5q-26 1-54 16Z"/><path d="M649 225q25-16 57-17l6 6q-28 3-59 17Z"/>
    </g>
    <path d="M239 235q22-17 56-1l23 14 2 19-25 12-60-17Z M604 252q39-20 78-2l17 18-14 19-72-3-16-14Z" fill="#cfc5a4" stroke="#a99e80" stroke-width=".7"/>
    <path d="M242 247q22-10 41 0l29 14m292 4q35-18 80 4" fill="none" stroke="#f4e7c5" stroke-width="2"/>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
     <path d="M274 130c5 21 24 34 54 46 21 8 27 27 52 41 19 11 41 12 59 19" stroke="#548e9f" stroke-width="4.3"/>
     <path d="M572 120c-12 23-13 44-43 56-44 18-51 41-90 60" stroke="#548e9f" stroke-width="4.7"/>
     <path d="M178 219c25-5 35-26 66-22s39 18 68 25 24 37 52 48 58 3 86 14" stroke="#689da9" stroke-width="3.5"/>
     <path d="M720 233c-38-1-65 2-93-12-31-15-68-2-83 21s-15 37-55 51" stroke="#689da9" stroke-width="3.5"/>
     <path d="M439 236c-22 13-14 33 11 48 13 8 29 8 39 9 35 4 38 28 19 43-12 10-27 19-23 36l3 11" stroke="#397a95" stroke-width="11"/>
     <path d="M439 236c-22 13-14 33 11 48 13 8 29 8 39 9 35 4 38 28 19 43-12 10-27 19-23 36l3 11" stroke="#76b8ca" stroke-width="7"/>
    </g>
    <path d="M116 229c57-12 127-24 169-14 45 11 86 34 134 40 52 7 108-1 168-4 66-3 121 1 179 18" fill="none" stroke="#fffbee" stroke-width="3.8" stroke-dasharray="5 6"/>
    <path d="M116 229c57-12 127-24 169-14 45 11 86 34 134 40 52 7 108-1 168-4 66-3 121 1 179 18" fill="none" stroke="#59645e" stroke-width="1.25" stroke-dasharray="5 6"/>
    ${arbres(arbresOuest)}
    ${arbres(arbresEst)}
    ${maisons(villageOuest)}
    ${maisons(villageEst)}
   </g>
   <g fill="none" stroke="#5d6a69" stroke-width="1">
    <path d="M267 252 151 268H118"/><path d="M649 269 735 284h39"/><path d="M439 236 421 123V103"/><path d="M487 379 538 390h18"/>
   </g>
   <g font-size="15" font-weight="650" style="paint-order:stroke;stroke:white;stroke-width:3px;stroke-linejoin:round">
    <text x="29" y="272">Communauté A</text><text x="828" y="289" text-anchor="end">Communauté B</text>
    <text x="421" y="95" text-anchor="middle">Confluence</text><text x="562" y="395">Exutoire</text>
   </g>
  </svg>
  <div class="legende-vallee" aria-label="Légende">
   <span style="--repere:#547658">Boisements</span><span style="--repere:#c5a66b">Cultures et semis</span>
   <span style="--repere:#c3cda0">Fond de vallée</span><span style="--repere:#43869e">Cours d’eau</span>
   <span class="limite-vallee">Limite communale</span>
  </div>
  <figcaption>Schéma de principe. Usages des sols documentés à <a target="_blank" rel="noopener noreferrer" href="https://www.alimenterre.org/system/files/inline-files/Agrisud_Guide_Agroecologie_2020.pdf#page=49">Limbé</a> et dans le <a target="_blank" rel="noopener noreferrer" href="https://www.haitilibre.com/docs/UNDP-HT-EdudeMycroHydroElectricite_Ravine-du-Sud_Saut-Mathurine-Part_2-20150201.pdf#page=50">bassin de la Ravine du Sud</a>.</figcaption>
 </figure>`;
}

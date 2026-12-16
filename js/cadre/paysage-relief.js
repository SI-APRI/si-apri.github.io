const foret = [104,139,112];
const versantMixte = [157,160,114];
const plaine = [160,188,155];

function terrainSansChenaux(u,t){
 const versant = Math.sign(u);
 const distance = Math.abs(u);
 const crete = .70+.065*Math.sin(7*t+2*versant);
 const coteau = Math.exp(-((distance-crete)**2)/.11)*(1-Math.exp(-(distance**2)/.13));
 const collines = 1+.20*Math.cos(7.5*t+1.4*versant)+.12*Math.sin(16*t-2*versant);
 return .08+.21*(1-t)+.74*coteau*collines;
}

// Chaque affluent secondaire rejoint un affluent principal, puis la rivière.
function chenal(uAmont,tAmont,tAval,creusement,destination){
 const uAval = destination ? positionChenal(destination,tAval) : 0;
 const hauteurAval = destination ? hauteurChenal(destination,tAval) : 0;
 return {uAmont,uAval,tAmont,tAval,creusement,hauteurAval};
}

function positionChenal(c,t){
 const k = (t-c.tAmont)/(c.tAval-c.tAmont);
 const courbe = k+.11*Math.sin(Math.PI*k);
 return c.uAmont+(c.uAval-c.uAmont)*courbe;
}

function hauteurChenal(c,t){
 return c.hauteurAval + c.creusement*((c.tAval-t)/(c.tAval-c.tAmont))**1.25;
}

const amontOuest = chenal(-.76,.092,.42,.40);
const amontEst = chenal(.81,.12,.50,.44);
const milieuOuest = chenal(-.83,.47,.73,.42);
const avalEst = chenal(.76,.61,.86,.36);
const affluents = [amontOuest,amontEst,milieuOuest,avalEst];
const ruisselets = [
 chenal(-.82,.15,.24,.13,amontOuest),
 chenal(.91,.20,.32,.10,amontEst)
];
const reseau = [...affluents,...ruisselets];
const communautes = [
 {u:-.37,t:.475,orientation:-1},
 {u:.46,t:.875,orientation:1}
];
const semis = [
 {u:-.88,t:.23,l:.19,h:.13},
 {u:.68,t:.35,l:.21,h:.13}
];
const champs = [
 {u:-.56,t:.12,l:.18,h:.10},{u:-.53,t:.60,l:.15,h:.12},
 {u:-.59,t:.77,l:.18,h:.13},{u:.34,t:.13,l:.20,h:.12},
 {u:.33,t:.62,l:.16,h:.10},{u:.69,t:.76,l:.13,h:.10}
];
const replatsAlluviaux = [
 {u:-.19,t:.76,l:.10,h:.15},{u:.09,t:.89,l:.12,h:.08}
];

function terrainNaturel(u,t){
 const fond = .08+.21*(1-t);
 const terrain = terrainSansChenaux(u,t);
 let altitude = terrain;
 for(const c of reseau){
  if(t<c.tAmont || t>c.tAval) continue;
  const distance = u-positionChenal(c,t);
  const ouverture = Math.min(1,(t-c.tAmont)/.035);
  const vallee = fond+hauteurChenal(c,t)+24*distance**2;
  altitude = Math.min(altitude,terrain+(Math.min(terrain,vallee)-terrain)*ouverture);
 }
 return altitude;
}

const terrasses = {interieur:.29,exterieur:.57,amont:.39,aval:.56,nombre:4};

function relief(u,t){
 const naturel = terrainNaturel(u,t);
 for(const site of communautes){
  const distance = Math.max(Math.abs(u-site.u)/.12,Math.abs(t-site.t)/.10);
  if(distance<1){
   const raccord = Math.min(1,(1-distance)*3);
   return naturel+(terrainNaturel(site.u,site.t)-naturel)*raccord;
  }
 }
 const {interieur,exterieur,amont,aval,nombre} = terrasses;
 if(u<=interieur || u>=exterieur || t<=amont || t>=aval) return naturel;
 const pas = (exterieur-interieur)/nombre;
 const bord = interieur+Math.floor((u-interieur)/pas)*pas;
 const niveau = (u-bord)/pas;
 // Replat puis talus, avec un raccord progressif au versant hors des parcelles.
 const replat = bord+pas*(.31+.69*Math.max(0,(niveau-.72)/.28));
 const raccord = Math.min(1,(t-amont)/.028,(aval-t)/.028,(u-interieur)/.03,(exterieur-u)/.03);
 return naturel+(terrainNaturel(replat,t)-naturel)*raccord;
}

function projeter(u,t,altitude=relief(u,t)){
 return [345+225*(u+.12*Math.sin(6.4*t+.3))-138*(t-.5),159+42*u+174*t-91*altitude];
}

function chemin(points){
 return points.map(([x,y],i)=>(i ? 'L' : 'M')+x.toFixed(1)+' '+y.toFixed(1)).join(' ');
}

function profil(f,n=40){
 return Array.from({length:n+1},(_,i)=>f(i/n));
}

function teinte(u,t){
 const distance = Math.abs(u);
 const base = distance>.61 ? foret : distance>.21 ? versantMixte : plaine;
 const penteX = (relief(u+.02,t)-relief(u-.02,t))/.04;
 const penteY = (relief(u,t+.02)-relief(u,t-.02))/.04;
 const ombre = 22*Math.tanh(.75*penteX+.25*penteY);
 const variation = 4*Math.sin(29*u+9*t)*Math.cos(31*t);
 return 'rgb('+base.map(c=>Math.round(c+ombre+variation)).join(' ')+')';
}

function maillage(){
 const limites = [-1,-.61,-.21,0,.21,.61,1];
 const resultat = [];
 for(let j=0;j<42;j++){
  const t = j/42, suivant = (j+1)/42;
  limites.slice(0,-1).forEach((gauche,k)=>{
   const droite = limites[k+1];
   for(let i=0;i<7;i++){
    const u = gauche+(droite-gauche)*i/7;
    const v = gauche+(droite-gauche)*(i+1)/7;
    const tracé = chemin([projeter(u,t),projeter(v,t),projeter(v,suivant),projeter(u,suivant)]);
    const couleur = teinte((u+v)/2,(t+suivant)/2);
    resultat.push(`<path d="${tracé}Z" fill="${couleur}" stroke="${couleur}" stroke-width=".55"/>`);
   }
  });
 }
 return resultat.join('');
}

function tranche(f){
 return chemin(profil((i)=>f(i)).concat(profil((i)=>f(1-i,-.22))))+'Z';
}

function rubanEau(trace,largeur){
 const bord = (k,sens)=>{
  const [u,t] = trace(k);
  const surface = relief(u,t)+.003;
  return projeter(u+sens*largeur(k),t,surface);
 };
 const forme = chemin(profil(k=>bord(k,1),54).concat(profil(k=>bord(1-k,-1),54)));
 return `<path d="${forme}Z" fill="#568faf" stroke="#406f8c" stroke-width=".45" stroke-linejoin="round"/>`;
}

function dessinerReseau(){
 const voie = c=>k=>{
  const t = c.tAmont+(c.tAval-c.tAmont)*k;
  return [positionChenal(c,t),t];
 };
 const principale = k=>[0,.17+.83*k];
 return [
  ...ruisselets.map(c=>rubanEau(voie(c),k=>.002+.003*k)),
  ...affluents.map(c=>rubanEau(voie(c),k=>.002+.009*k)),
  rubanEau(principale,k=>.006+.022*k**1.4),
  `<path d="${chemin(profil(k=>{const t=.59+.41*k;return projeter(-.005,t,relief(0,t)+.005);}))}" fill="none" stroke="#97c1d5" stroke-width="1" opacity=".8"/>`
 ].join('');
}

function hameau({u,t,orientation}){
 const maisons = [[-.075,-.055],[-.030,-.068],[.016,-.048],[.045,-.020],[-.059,.010],[-.013,.017],[.041,.039]];
 const voie = chemin(profil(k=>projeter(u+orientation*(.07-.14*k),t-.058+.11*k),14));
 const batiments = maisons.map(([du,dt],i)=>{
  const [x,y] = projeter(u+du*orientation,t+dt);
  return {y,svg:`<use href="#bassin-maison" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${i===2 ? 1.1 : .83})"/>`};
 });
 const replat = formeParcelle(u-.096,t-.081,.181,.15);
 return `<path d="${replat}" fill="#c9bd9f" stroke="#a59b83" stroke-width=".75"/>
  <path d="${voie}" fill="none" stroke="#f1e8d5" stroke-width="3" stroke-linecap="round"/>`+
  batiments.sort((a,b)=>a.y-b.y).map(({svg})=>svg).join('');
}

function vegetation(){
 const arbres = [];
 for(let i=0;i<12;i++){
  for(const cote of [-1,1]){
   for(let j=0;j<4;j++){
    const u = cote*(.66+.076*j+.026*Math.sin(6*i+j));
    const t = .08+i*.073+.017*Math.cos(4*i+6*j);
    if((i*11+j*19)%7===2 || semis.some(p=>u>=p.u-.025 && u<=p.u+p.l+.04 && t>=p.t-.015 && t<=p.t+p.h+.02)) continue;
    const [x,y] = projeter(u,t);
    const taille = .61+.12*Math.cos(i*6+j*3)+.08*j;
    arbres.push({y,svg:`<use href="#bassin-arbre" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${taille.toFixed(2)})"/>`});
   }
  }
 }
 return arbres.sort((a,b)=>a.y-b.y).map(({svg})=>svg).join('');
}

function formeParcelle(u,t,largeur,longueur){
 const sommet = (a,b)=>projeter(u+a*largeur+.12*b*largeur,t+b*longueur);
 return chemin([
  ...profil(i=>sommet(i,0),12),
  ...profil(i=>sommet(1,i),8),
  ...profil(i=>sommet(1-i,1),12),
  ...profil(i=>sommet(0,1-i),8)
 ])+'Z';
}

function parcelles(){
 return [...champs,...replatsAlluviaux,...semis].map(({u,t,l,h},i)=>{
  const estSemis = i>=champs.length+replatsAlluviaux.length;
  const couleur = estSemis ? '#c8ae86' : i<champs.length ? '#c7a76a' : '#d7c388';
  const rangees = profil(k=>chemin(profil(j=>projeter(u+(j*.88+.06)*l+.12*k*l,t+(.10+k*.80)*h),10)),6);
  const pousses = estSemis ? [0.20,.40,.60,.80].flatMap(a=>[0.2,.4,.6,.8].map(b=>{
   const [x,y]=projeter(u+(a+.12*b)*l,t+b*h);
   return `<path d="M${x-2} ${y-2}l2 2 2-3" stroke="#3e6848" fill="none" stroke-width="1" stroke-linecap="round"/>`;
  })).join('') : '';
  return `<path d="${formeParcelle(u,t,l,h)}" fill="${couleur}" stroke="#8b754f" stroke-width=".8"/>
   <path d="${rangees.join(' ')}" fill="none" stroke="#896d45" stroke-opacity=".70" stroke-width=".65"/>
   ${pousses}`;
 }).join('');
}

function dessinerTerrasses(){
 const {interieur,exterieur,amont,aval,nombre} = terrasses;
 const pas = (exterieur-interieur)/nombre;
 return Array.from({length:nombre},(_,i)=>{
  const u = interieur+i*pas+.007;
  const t = amont+.016+i*.006;
  const h = aval-t-.009;
  const trace = formeParcelle(u,t,pas*.59,h);
  const talus = chemin(profil(k=>projeter(u+pas*.56,t+k*h),14));
  return `<path d="${trace}" fill="#e0bd77" stroke="#9f7a43" stroke-width=".75"/>
   <path d="${talus}" stroke="#755d39" stroke-width="2.1" fill="none"/>`;
 }).join('');
}

function nommer([x,y],lx,ly,nom,gauche){
 const bord = gauche ? lx+nom.length*7.2+5 : lx-7;
 const coude = bord+(gauche ? 10 : -10);
 return `<path d="M${x} ${y} L${coude} ${ly-5} H${bord}" stroke="#536572" stroke-width="1.2" fill="none"/>
 <text x="${lx}" y="${ly}" class="bassin-legende-forte">${nom}</text>`;
}

export function blocBassin(){
 const [riveA,riveB] = communautes.map(({u,t})=>projeter(u,t));
 const exutoire = projeter(0,1);
 const limite = chemin(profil(i=>projeter(2*i-1,.56+.10*Math.sin(i*4.7))));
 const devant = (i,z)=>projeter(-1+2*i,1,z);
 const droite = (i,z)=>projeter(1,i,z);
 return `<figure class="diagram paysage-schema bassin-relief">
  <svg viewBox="0 0 690 451" role="img" aria-labelledby="bassin-titre bassin-description">
   <title id="bassin-titre">Le paysage fonctionnel d’un bassin versant en trois dimensions</title>
   <desc id="bassin-description">Les unités de relief se retrouvent sur les deux rives. Des champs suivent la pente, des terrasses aménagées forment quelques replats et des cultures occupent une partie du fond alluvial. Les ruisseaux des vallons convergent vers des affluents puis vers la rivière principale, qui s’élargit jusqu’à l’exutoire. Les communautés sont représentées par des groupes de maisons. Une limite communale traverse le bassin. Des parcelles de semis occupent aussi la partie haute des versants.</desc>
   <defs>
    <linearGradient id="bassin-sol" x2="0" y2="1">
     <stop stop-color="#bdac93"/><stop offset="1" stop-color="#8f806e"/>
    </linearGradient>
    <g id="bassin-maison" stroke-linejoin="round">
     <path d="M-8 0 2 4 10-1 0-4Z" fill="#4b483a" opacity=".32"/>
     <path d="M-7-2V-8L1-5V2Z" fill="#efe2c6" stroke="#745642" stroke-width=".7"/>
     <path d="M1-5 7-9V-2L1 2Z" fill="#c3a188" stroke="#745642" stroke-width=".7"/>
     <path d="M-8-8-2-14 7-10 1-5Z" fill="#945743" stroke="#624533" stroke-width=".8"/>
     <path d="M-3-1v-4l2 .8v4Z" fill="#735745"/>
    </g>
    <g id="bassin-arbre">
     <ellipse cx="2" cy="0" rx="5.6" ry="2.1" fill="#263d32" opacity=".26"/>
     <path d="M0 0V-7" stroke="#5e513e" stroke-width="1"/>
     <path d="M-5-5Q-5-9-2-9Q-3-13 1-14Q4-14 5-10Q8-9 6-5Q4-2 0-3Q-4-2-5-5Z" fill="#557a57"/>
     <path d="M-4-7Q-3-9-1-9Q-2-12 1-13Q2-13 3-10Q2-7-1-6Z" fill="#92ac80"/>
    </g>
    <style>
     .bassin-legende-forte{font-size:15px;font-weight:650;paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round}
    </style>
   </defs>
   <path d="${tranche(droite)}" fill="#91816b" stroke="#796d5c" stroke-width="1"/>
   <path d="${tranche(devant)}" fill="url(#bassin-sol)" stroke="#796d5c" stroke-width="1"/>
   <path d="${chemin(profil(i=>devant(i,-.15)))} ${chemin(profil(i=>droite(i,-.15)))}" fill="none" stroke="#d4c4af" stroke-width="1" opacity=".65"/>
   ${maillage()}
   ${parcelles()}
   ${dessinerTerrasses()}
   ${dessinerReseau()}
   ${vegetation()}
   <path d="${limite}" stroke="#fff" stroke-width="3.7" stroke-dasharray="5 5" fill="none"/>
   <path d="${limite}" stroke="#45424a" stroke-width="1.6" stroke-dasharray="5 5" fill="none"/>
   ${communautes.map(hameau).join('')}
   ${nommer(riveA,24,192,'Communauté A',true)}
   ${nommer(riveB,523,330,'Communauté B',false)}
   ${nommer(projeter(-.78,.28),19,99,'Semis en haut de versant',true)}
   ${nommer(exutoire,182,358,'Exutoire',true)}
   ${nommer(projeter(.55,.45),529,198,'Terrasses aménagées',false)}
   ${nommer(projeter(0,.82),65,307,'Rivière principale',true)}
   ${nommer(projeter(positionChenal(amontEst,.21),.21),528,103,'Affluent',false)}
   <path d="M34 405H654" stroke="#d9e3e9"/>
   <g font-size="15">
    <rect x="35" y="418" width="16" height="10" rx="1" fill="#688b70"/><text x="59" y="428">Versants boisés</text>
    <rect x="218" y="418" width="16" height="10" rx="1" fill="#baa369"/><text x="242" y="428">Cultures sur pente</text>
    <rect x="438" y="418" width="16" height="10" rx="1" fill="#a0bc9b"/><text x="462" y="428">Fond alluvial inondable</text>
    <path d="M35 444H56" stroke="#45424a" stroke-width="1.7" stroke-dasharray="4 4"/><text x="65" y="449">Limite communale</text>
    <path d="M318 444H347" stroke="#568faf" stroke-width="3"/><text x="361" y="449">Réseau hydrographique</text>
   </g>
  </svg>
  <figcaption>Schéma de principe. Usages documentés à <a href="https://www.alimenterre.org/system/files/inline-files/Agrisud_Guide_Agroecologie_2020.pdf#page=49" target="_blank" rel="noopener noreferrer">Limbé</a> et dans le <a href="https://www.haitilibre.com/docs/UNDP-HT-EdudeMycroHydroElectricite_Ravine-du-Sud_Saut-Mathurine-Part_2-20150201.pdf#page=50" target="_blank" rel="noopener noreferrer">bassin de la Ravine du Sud</a>.</figcaption>
 </figure>`;
}


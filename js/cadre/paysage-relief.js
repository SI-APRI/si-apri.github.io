const rive = t => .50 + .065 * Math.sin(5.5*t+.35);
const bandes = [-1,-.59,-.25,-.045,.045,.25,.59,1];
const palette = [
 [119,151,123],[201,178,117],[167,198,179],[84,151,182],
 [167,198,179],[201,178,117],[119,151,123]
];

function projeter(u,t){
 const centre = rive(t);
 const x = centre + u*(u<0 ? centre : 1-centre);
 const altitude = .22*(1-t) + Math.abs(u)**1.47*(.83+.095*Math.sin(5*t+2*u)+.04*Math.cos(9*t+3*u));
 return [90+485*x+94*t,117+133*t+38*x-105*altitude];
}

function chemin(points){
 return points.map(([x,y],i)=>(i ? 'L' : 'M')+x.toFixed(1)+' '+y.toFixed(1)).join(' ');
}

function echantillonner(f,n=24){
 return Array.from({length:n+1},(_,i)=>f(i/n));
}

function surface(){
 const face = [];
 for(let rang=0;rang<26;rang++){
  const t = rang/26, t2 = (rang+1)/26;
  palette.forEach((couleur,i)=>{
   const gauche = bandes[i], droite = bandes[i+1];
   for(let col=0;col<5;col++){
    const u = gauche+(droite-gauche)*col/5;
    const u2 = gauche+(droite-gauche)*(col+1)/5;
    const relief = Math.sin(10*t+5*u)*Math.sin(7*t-6*u);
    const eclat = (u<0 ? 6 : -6) + 10*relief + 4*Math.cos(20*t+5*u);
    const ton = 'rgb('+couleur.map(c=>Math.round(c+eclat)).join(' ')+')';
    const trace = chemin([projeter(u,t),projeter(u2,t),projeter(u2,t2),projeter(u,t2)]);
    face.push(`<path d="${trace}Z" fill="${ton}" stroke="${ton}" stroke-width=".55"/>`);
   }
  });
 }
 return face.join('');
}

function bord(points,profondeur){
 const base = points.map(([x,y])=>[x,y+profondeur]).reverse();
 return chemin(points.concat(base))+'Z';
}

function repere(u,t,x,y,nom,alignement){
 const position = projeter(u,t);
 const trait = chemin([position,[x,y+9],[x,y+4]]);
 return `<path d="${trait}" fill="none" stroke="#264452" stroke-width="1.1"/>
  <circle cx="${position[0]}" cy="${position[1]}" r="4.8" fill="#264452" stroke="white" stroke-width="2"/>
  <text x="${x}" y="${y}" text-anchor="${alignement}" font-size="16" font-weight="650">${nom}</text>`;
}

export function blocBassin(){
 const devant = echantillonner(i=>projeter(2*i-1,1),60);
 const cote = echantillonner(i=>projeter(1,i));
 const limite = chemin(echantillonner(i=>projeter(2*i-1,.50+.13*Math.sin(i*4)+.12*i)));
 const liens = [projeter(-.43,.76),projeter(.46,.33)];
 const echange = `M${liens[0].join(' ')} Q342 241 409 187 T${liens[1].join(' ')}`;
 const affluents = [
  chemin(echantillonner(i=>projeter(-.89*(1-i),.08+.34*i))),
  chemin(echantillonner(i=>projeter(.85*(1-i),.12+.51*i)))
 ];
 return `<figure class="diagram paysage-schema bassin-relief">
  <svg viewBox="0 0 700 350" role="img" aria-labelledby="bassin-titre bassin-description">
   <title id="bassin-titre">Bloc-diagramme du paysage fonctionnel d’un bassin versant</title>
   <desc id="bassin-description">Des versants boisés, des terrasses cultivées et des plaines inondables se répètent sur les deux rives. Une limite communale traverse le bassin. Les deux communautés sont reliées par leurs usages de l’eau et les règles qu’elles partagent.</desc>
   <defs>
    <linearGradient id="bassin-tranche" x2="0" y2="1" gradientUnits="objectBoundingBox">
     <stop stop-color="#bcaa92"/><stop offset="1" stop-color="#958471"/>
    </linearGradient>
    <marker id="bassin-lien" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto-start-reverse">
     <path d="M0 0 7 3.5 0 7Z" fill="#204e74"/>
    </marker>
   </defs>
   <path d="${bord(cote,25)}" fill="#8b8275" stroke="#746b5e" stroke-width="1"/>
   <path d="${bord(devant,25)}" fill="url(#bassin-tranche)" stroke="#746b5e" stroke-width="1"/>
   <path d="${chemin(devant.map(([x,y])=>[x,y+13]))}" fill="none" stroke="#ddd0bd" stroke-width="1.1" opacity=".7"/>
   ${surface()}
   <g fill="none" stroke="#384e44" stroke-opacity=".32" stroke-width=".8">
    ${[-.92,-.80,-.69,-.59,-.25,.25,.59,.69,.80,.92].map(u=>`<path d="${chemin(echantillonner(t=>projeter(u,t)))}"/>`).join('')}
    ${Array.from({length:8},(_,i)=>i/9+.08).map(t=>`<path d="${chemin(echantillonner(i=>projeter(-.59+i*.34,t+i*.018),8))}"/><path d="${chemin(echantillonner(i=>projeter(.25+i*.34,t-i*.018),8))}"/>`).join('')}
   </g>
   <g fill="none" stroke="#437d9c" stroke-width="2" stroke-linecap="round">
    ${affluents.map(trace=>`<path d="${trace}"/>`).join('')}
   </g>
   <path d="${limite}" fill="none" stroke="white" stroke-width="4" stroke-dasharray="5 5"/>
   <path d="${limite}" fill="none" stroke="#37424a" stroke-width="1.7" stroke-dasharray="5 5"/>
   <path d="${echange}" fill="none" stroke="white" stroke-width="5"/>
   <path d="${echange}" fill="none" stroke="#204e74" stroke-width="2.2" marker-start="url(#bassin-lien)" marker-end="url(#bassin-lien)"/>
   ${repere(-.43,.76,128,215,'Communauté A','middle')}
   ${repere(.46,.33,523,24,'Communauté B','middle')}
   <path d="M408 273 437 290H461" fill="none" stroke="#526c7b" stroke-width="1"/>
   <text x="468" y="295" font-size="15">Rivière</text>
   <path d="M30 306H670" stroke="#d9e3e9"/>
   <g font-size="14">
    <rect x="31" y="317" width="15" height="10" fill="#77977b"/><text x="53" y="327">Versants boisés</text>
    <rect x="214" y="317" width="15" height="10" fill="#c9b275"/><text x="236" y="327">Terrasses cultivées</text>
    <rect x="422" y="317" width="15" height="10" fill="#a7c6b3"/><text x="444" y="327">Plaines inondables</text>
    <path d="M31 342H52" stroke="#37424a" stroke-width="1.7" stroke-dasharray="4 4"/><text x="60" y="347">Limite entre les communes</text>
    <path d="M342 342H369" stroke="#204e74" stroke-width="1.6" marker-start="url(#bassin-lien)" marker-end="url(#bassin-lien)"/>
    <text x="380" y="347" font-weight="650">Usages de l’eau et règles partagées</text>
   </g>
  </svg>
 </figure>`;
}

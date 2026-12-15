import {sectionAOnglets} from './apri.js';
export const onglets = [
 {id:'foret', fr:'Forêt, charbon et cuisson', en:'Forest, charcoal and cooking', dfr:'Une boucle qui peut basculer : stocks, délais et seuils', den:'A loop that can tip: stocks, delays and thresholds'},
 {id:'construire', avance:true, fr:'Construire un système causal', en:'Build a Causal System', dfr:"Une variable critique, et le système autour d'elle", den:'A critical variable, and the system around it'},
 {id:'direct', avance:true, fr:'Faire tourner le système en direct', en:'Run the System Live', dfr:'Poussez une variable et regardez le système bouger, en direct', den:'Push a variable and watch the system move, live'},
 {id:'regler', avance:true, fr:'Régler les valeurs et faire tourner', en:'Set the Values and Run', dfr:'Chaque variable à son niveau mesuré, que vous pouvez changer', den:'Every variable at its measured level, yours to change'},
 {id:'relations', avance:true, fr:'Explorer les relations', en:'Explore Relationships', dfr:'Corrélation, mécanisme et preuve, tenus séparés', den:'Correlation, mechanism and evidence, kept apart'},
 {id:'leviers', avance:true, fr:'Identifier les leviers', en:'Identify Key Levers', dfr:'Où une poussée voyage le plus loin, et avec quelle certitude', den:'Where a push travels furthest, and how sure we are'},
 {id:'simuler', avance:true, fr:'Tester des interventions', en:'Test Interventions', dfr:'Pousser plusieurs variables à la fois et lire ce qui bouge', den:'Push several variables at once and see what moves'},
 {id:'atelier', avance:true, fr:'Calibrer ensemble', en:'Calibrate together', dfr:"Un atelier pour fixer la force des liens avec les experts et les communautés", den:'A workshop to set link strengths with experts and communities'},
 {id:'methode', avance:true, fr:'Comment lire ce modèle', en:'How to read this model', dfr:"Ce qu'il dit, ce qu'il ne dit pas, et la suite", den:'What it says, what it does not, and what comes next'},
];
export default sectionAOnglets('boucles', onglets);

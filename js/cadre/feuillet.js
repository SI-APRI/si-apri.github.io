const styles = `
#cadre .cadre-feuillet{--paper:#ffffff;--ink:var(--texte);--body:var(--texte-doux);--rule:var(--filet);--wash:var(--bleu-pale);box-sizing:border-box;color:var(--body);background:var(--paper);padding:clamp(14px,3vw,36px);font:16px/1.68 system-ui,sans-serif;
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

[data-ouverture]{grid-template-columns:minmax(0,34fr) minmax(0,66fr);gap:0;border-top:0;align-items:start;padding:0 0 clamp(34px,6vw,74px)}
[data-ouverture] .copy{background:var(--wash);margin-top:26px;padding:clamp(23px,3.3vw,47px);min-height:clamp(310px,33vw,420px);display:flex;flex-direction:column;justify-content:center}
[data-ouverture] .copy h2{color:var(--ink);font:400 clamp(39px,5.1vw,73px)/.96 Georgia,'Times New Roman',serif;letter-spacing:-.064em;margin:0 0 24px}
[data-ouverture] .copy p{font-size:15px}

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
 .cadre-feuillet-footer{border-top:1px solid var(--rule);padding:19px 0 40px;display:flex;gap:10px 19px;flex-wrap:wrap;font-size:13px}

}
 @media(max-width:800px){#cadre .cadre-feuillet{
 .spread,.spread.flip,[data-ouverture]{display:flex;flex-direction:column;align-items:stretch;gap:16px;padding:28px 0}
 [data-ouverture]{padding-top:0;gap:0}
 [data-ouverture] .copy{margin-top:0;min-height:0;padding:20px}
 [data-ouverture] .copy h2{margin-bottom:12px}
 .capacites-schema{padding:17px 4px 0; max-width:430px}
 .diagram svg{min-height:0}
 figure img{height:clamp(170px,50vw,285px)}
 }
}


#cadre .cadre-feuillet{
 .paysage-cas{margin:0;padding:clamp(16px,3vw,30px);background:var(--wash);display:grid;gap:0}
 .paysage-cas div + div{border-top:1px solid var(--rule);margin-top:12px;padding-top:12px}
 .paysage-cas dt{font:400 clamp(22px,2.7vw,32px)/1.1 Georgia,serif;color:var(--ink);margin:0 0 6px}
 .paysage-cas dd{font-size:14px;margin:0}
 .paysage-schema svg{background:var(--wash);color:var(--texte);font:17px system-ui,sans-serif}
 .paysage-schema .fleche-schema{fill:none;stroke:var(--bleu);stroke-width:2}
 .paysage-schema .noeud-schema{fill:#fff;stroke:var(--filet);stroke-width:1.5}
 .paysage-schema text{fill:currentColor}
}
`;

export function rendreFeuillet(el, apri, titre, contenu){
 const style = document.createElement("style");
 style.textContent = styles;
 const feuillet = apri.h(`<article class="cadre-feuillet mesure-apri" aria-label="${apri.esc(titre)}">${contenu}</article>`);
 el.replaceChildren(style, feuillet);
}

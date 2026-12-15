/* The territory: the full map (Leaflet + 3D relief), built by outils/export_carte.py */
export const onglets = [];
export default async function render(el, apri){
 el.classList.add('sans-marge');
 const src = 'carte_'+(['fr','en','es','ht'].includes(apri.lang) ? apri.lang : 'fr')+'.html';
 let f = el.querySelector('iframe');
 if(f && f.getAttribute('src')===src) return;
 el.innerHTML = '';
 f = document.createElement('iframe');
 f.setAttribute('data-statique',''); f.title = apri.t('Carte du territoire','Map of the territory');
 f.src = src; f.allow = 'fullscreen';
 f.style.cssText = 'display:block;width:100%;border:0;border-radius:10px;height:calc(100dvh - var(--barre) - 76px);min-height:420px;background:#edf4f9';
 const intro = {
  fr: 'Les points indiquent les lieux des entretiens auprès des ménages. Le bleu correspond au paysage littoral et l’orange au paysage de montagne.',
  en: 'The points show where household interviews took place. Blue identifies the coastal landscape and orange the mountain landscape.',
  es: 'Los puntos indican dónde se entrevistó a los hogares. El azul corresponde al paisaje costero y el naranja al paisaje de montaña.',
  ht: 'Pwen yo montre kote entèvyou ak fwaye yo te fèt. Ble a reprezante peyizaj bò lanmè, epi oranj lan reprezante peyizaj mòn.'
 };
 el.append(apri.h(`<p style="padding:12px 16px;margin:0">${apri.esc(intro[apri.lang] || intro.fr)}</p>`), f);
}

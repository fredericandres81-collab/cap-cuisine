// Redessine les schémas PDF (déroulé en étapes) des fiches réécrites.
// Usage : node outils/generer_schemas.js <fiches-data.js> <dossier reecritures> <dossier schemas> [--marquer]
// --marquer : enregistre seulement les empreintes (quand les PDF présents sont déjà ceux publiés).
// Une fiche est traitée si sources/reecritures/<id>.json existe et contient "types" (une couleur par étape).
// Le texte de chaque étape vient de la fiche réécrite (champ "schema" de l'étape, sinon le premier geste).
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { chromium } = require('playwright');

const [, , dataFile, reecDir, outDir] = process.argv;
global.window = {};
require(path.resolve(dataFile));
const FICHES = window.FICHES_DATA.fiches;
const police = fs.readFileSync(path.join(__dirname, 'polices', 'Excalifont-Regular.woff2')).toString('base64');

const TYPES = {
  // Code couleur MFR : vert clair 7746 C, ocre doré 7407 C, ocre brun 7516 C, bleu ardoise 549 C, bleu nuit 533 C
  mise: ['#e6ebc8', '#737B2C', 'Mise en place'],
  prep: ['#fbf0c2', '#CBA052', 'Préparations'],
  cuisson: ['#f3dcc4', '#9C5221', 'Cuissons'],
  sauce: ['#d9e8ee', '#6A9FB5', 'Sauces, appareils, finitions'],
  dressage: ['#d6dae4', '#1F2A44', 'Dressage'],
};
// Couleur devinée d'après le titre, quand le schéma d'origine ne permet pas de la lire.
function typeDevine(titre) {
  const t = String(titre || '').toLowerCase();
  if (/mettre en place|mise en place/.test(t)) return 'mise';
  if (/dresser|dressage|servir|envoyer/.test(t)) return 'dressage';
  if (/sauce|appareil|liaison|roux|velouté|crème|caramel|glaçage|finir|terminer|lier|monter|mayonnaise|vinaigrette|beurre|nappage|coulis|sirop/.test(t)) return 'sauce';
  if (/cuire|cuisson|marquer|rôtir|pocher|frire|griller|sauter|braiser|blanchir|poêler|gratiner|glacer|réduire|confire/.test(t)) return 'cuisson';
  return 'prep';
}
const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function court(t, max) {
  t = String(t || '').trim();
  if (t.length <= max) return t.replace(/\.$/, '');
  for (const sep of [' : ', ' ; ', ' (']) {
    const i = t.indexOf(sep);
    if (i > 25 && i <= max) return t.slice(0, i);
  }
  return t.slice(0, max).replace(/\s\S*$/, '') + '…';
}

function etapeHtml(e, type, texte) {
  const [fond, bord] = TYPES[type] || TYPES.prep;
  return `<div class="etape" style="background:${fond};border-color:${bord}">
    <div class="num" style="border-color:${bord}">${esc(e.n)}</div>
    <div class="txt"><div class="t">${esc(e.titre)}</div>${texte ? `<div class="g">${esc(texte)}</div>` : ''}</div>
    ${e.duree ? `<div class="duree">${esc(e.duree)}</div>` : ''}
  </div>`;
}

function page(f, r) {
  const etapes = f.etapes || [];
  const rEt = Object.fromEntries((r.etapes || []).map(e => [String(e.n), e]));
  const deuxCol = etapes.length > 7;
  const max = deuxCol ? 95 : 130;
  const blocs = etapes.map((e, i) => etapeHtml(e, r.types[i], court((rEt[e.n] && rEt[e.n].schema) || (e.gestes || [])[0], max)));
  const fleche = '<div class="fleche">↓</div>';
  let corps;
  if (deuxCol) {
    const m = Math.ceil(etapes.length / 2);
    corps = `<div class="cols"><div class="col">${blocs.slice(0, m).join(fleche)}</div>
      <div class="col">${blocs.slice(m).join(fleche)}</div></div>`;
  } else corps = `<div class="col seule">${blocs.join(fleche)}</div>`;
  const vig = (r.vigilance || []).map(v => `<li>${esc(v)}</li>`).join('');
  const infos = (f.infos || []).map(i => `<span class="chip">${esc(i.label)} : <b>${esc(i.valeur)}</b></span>`).join('');
  const legende = Object.values(TYPES).map(([fond, bord, nom]) =>
    `<span><i style="background:${fond};border-color:${bord}"></i>${nom}</span>`).join('');
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>
  @font-face{font-family:Excalifont;src:url(data:font/woff2;base64,${police}) format('woff2')}
  @page{size:A4;margin:0}
  *{box-sizing:border-box}
  body{margin:0;font-family:Excalifont,'Comic Sans MS',sans-serif;color:#101820}
  .feuille{width:210mm;height:297mm;padding:9mm 10mm 7mm;display:flex;flex-direction:column}
  .sur{font-size:10pt;color:#555}
  h1{font-size:22pt;margin:1mm 0 0;font-weight:normal;display:inline-block;border-bottom:2.5px solid #F3D03E;padding-bottom:1mm}
  .sous{font-size:10.5pt;margin:1.5mm 0 2.5mm}
  .chips{display:flex;gap:3mm;margin-bottom:4mm}
  .chip{border:1.5px solid #999;background:#f1f3f5;border-radius:3px;padding:1.2mm 3mm;font-size:9.5pt;box-shadow:1.5px 1.5px 0 #ccc}
  .cols{display:flex;gap:7mm}
  .col{flex:1;display:flex;flex-direction:column}
  .seule{width:88%;margin:0 auto;flex:none}
  .etape{display:flex;align-items:center;gap:3mm;border:2px solid;border-radius:4px;padding:2.6mm 3mm;box-shadow:2px 2px 0 rgba(0,0,0,.12)}
  .num{flex:none;width:9mm;height:9mm;border:2px solid;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:12pt}
  .txt{flex:1}
  .t{font-size:${deuxCol ? '11.5' : '13'}pt;line-height:1.15}
  .g{font-size:${deuxCol ? '8.6' : '9.6'}pt;line-height:1.25;margin-top:.8mm;color:#333}
  .duree{flex:none;border:1.5px solid #555;background:#fff;padding:.6mm 2mm;font-size:8.5pt;box-shadow:1px 1px 0 #999}
  .fleche{text-align:center;font-size:14pt;line-height:1;margin:.6mm 0;color:#333}
  .vig{margin-top:5mm;border:2px solid #7C2529;border-radius:3px;padding:2.5mm 4mm;
    background:repeating-linear-gradient(135deg,#fff 0 6px,#f3dedd 6px 7px)}
  .vig h2{margin:0 0 1mm;font-size:12pt;font-weight:normal;color:#7C2529}
  .vig ul{margin:0;padding-left:5mm;font-size:10pt;line-height:1.3}
  .bas{margin-top:auto}
  .legende{display:flex;justify-content:center;gap:5mm;font-size:8.5pt;margin-bottom:2mm}
  .legende i{display:inline-block;width:6mm;height:3.5mm;border:1.5px solid;margin-right:1.5mm;vertical-align:middle}
  .pied{display:flex;justify-content:space-between;font:8pt Helvetica,Arial,sans-serif;color:#555}
  </style></head><body><div class="feuille">
  <div class="sur">${esc(f.theme)} · fiche n° ${esc(String(f.numero || '').padStart(2, '0'))}</div>
  <div><h1>${esc(f.titre)}</h1></div>
  <div class="sous">${esc(f.sousTitre)}${f.poste ? ' · Poste : ' + esc(f.poste) : ''}</div>
  <div class="chips">${infos}</div>
  ${corps}
  ${vig ? `<div class="vig"><h2>Points de vigilance</h2><ul>${vig}</ul></div>` : ''}
  <div class="bas"><div class="legende">${legende}</div>
  <div class="pied"><span>CAP Cuisine</span><span>${esc(f.titre)}</span></div></div>
  </div></body></html>`;
}

(async () => {
  const navigateur = await chromium.launch();
  const p = await navigateur.newPage();
  let n = 0;
  // Empreinte de chaque schéma déjà dessiné : on ne redessine que si la fiche, sa réécriture ou cet outil ont changé
  // (un PDF redessiné n'est jamais identique octet par octet, ce qui gonflerait le dépôt).
  const fEmp = path.join(reecDir, '.empreintes-schemas.json');
  const emp = fs.existsSync(fEmp) ? JSON.parse(fs.readFileSync(fEmp, 'utf8')) : {};
  const outil = fs.readFileSync(__filename, 'utf8');
  for (const nom of fs.readdirSync(reecDir).filter(x => x.endsWith('.json') && !x.startsWith('.')).sort()) {
    const id = nom.slice(0, -5);
    const r = JSON.parse(fs.readFileSync(path.join(reecDir, nom), 'utf8'));
    const f = FICHES.find(x => x.id === id);
    if (!f || !r.types) continue;
    const emp1 = crypto.createHash('sha256').update(outil + JSON.stringify(f) + JSON.stringify(r)).digest('hex');
    const sortie = path.join(outDir, id + '.pdf');
    if (emp[id] === emp1 && fs.existsSync(sortie)) continue;
    if (process.argv[5] === '--marquer') { emp[id] = emp1; continue; }
    if (r.types.length !== (f.etapes || []).length) r.types = (f.etapes || []).map(e => typeDevine(e.titre));
    await p.setContent(page(f, r), { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    const h = await p.evaluate(() => document.querySelector('.feuille').scrollHeight);
    if (h > 1125) console.log('ATTENTION : le schéma de', id, 'déborde de la page');
    emp[id] = emp1;
    await p.pdf({ path: sortie, format: 'A4', printBackground: true, pageRanges: '1' });
    n++;
  }
  fs.writeFileSync(fEmp, JSON.stringify(emp, null, 1));
  await navigateur.close();
  console.log(n, 'schémas redessinés');
})();

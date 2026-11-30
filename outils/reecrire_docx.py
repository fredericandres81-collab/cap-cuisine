"""Applique les réécritures (sources/reecritures/<id>.json) et le code couleur MFR aux fiches Word du livre.

Usage : python3 -I outils/reecrire_docx.py <sources> <fiches-data.js> <schemas> <dossier de sortie>
Produit, pour chaque fiche réécrite, une copie modifiée du .docx et son nouveau schéma PDF,
rangés par thème comme dans <sources>. Les originaux ne sont pas modifiés.
"""
import copy, json, os, re, shutil, sys
import docx
from docx.oxml.ns import qn

SRC, DATA, SCHEMAS, OUT = sys.argv[1:5]
REEC = os.path.join(SRC, "reecritures")

# Couleurs des fiches Word -> code couleur MFR
COULEURS = {
    "1F3864": "1F2A44",  # bleu foncé -> bleu nuit 533 C
    "1F4D78": "1F2A44",
    "2E74B5": "1F2A44",
    "B08D57": "9C5221",  # doré -> ocre brun 7516 C
    "F7F1E3": "F5E6CF",  # fond beige -> ocre très clair
}
BRIQUE = "7C2529"        # rouge brique 1815 C (point de vigilance)


def txt(el):
    return "".join(t.text or "" for t in el.iter(qn("w:t"))).strip()


def set_text(p, texte):
    runs = [r for r in p.findall(qn("w:r")) if r.find(qn("w:t")) is not None]
    if not runs:
        r = p.makeelement(qn("w:r"), {}); p.append(r); runs = [r]
        r.append(r.makeelement(qn("w:t"), {}))
    first = runs[0]
    t = first.find(qn("w:t"))
    for extra in first.findall(qn("w:t"))[1:]:
        first.remove(extra)
    t.text = texte
    t.set("{http://www.w3.org/XML/1998/namespace}space", "preserve")
    for r in runs[1:]:
        p.remove(r)


def remplacer(paras, textes, garder_un=False):
    """Remplace le texte d'une suite de paragraphes ; clone le dernier si besoin, supprime le surplus."""
    if not paras:
        return
    dernier = paras[-1]
    for i, texte in enumerate(textes):
        if i < len(paras):
            set_text(paras[i], texte)
        else:
            nouveau = copy.deepcopy(dernier)
            set_text(nouveau, texte)
            dernier.addnext(nouveau)
            dernier = nouveau
    surplus = paras[len(textes):]
    if garder_un and not textes:
        set_text(surplus[0], ""); surplus = surplus[1:]
    for p in surplus:
        p.getparent().remove(p)


def prefixe(ancien, nouveau):
    m = re.match(r"^(\*?\d+[.)]\s*|\*+\s*)", ancien)
    if m and not re.match(r"^(\*?\d+[.)]|\*)", nouveau):
        return m.group(1) + nouveau
    return nouveau


def recolorer(xml):
    for a, b in COULEURS.items():
        xml = re.sub(a, b, xml, flags=re.I)
    return xml


GABARITS = {}


def gabarits(src):
    """Encadrés « description » et « Remarque » pris dans une fiche qui les a, pour les fiches qui ne les ont pas."""
    for theme in sorted(os.listdir(src)):
        dossier = os.path.join(src, theme)
        if not re.match(r"\d\d - ", theme) or not os.path.isdir(dossier):
            continue
        for name in sorted(os.listdir(dossier)):
            if not name.endswith(".docx"):
                continue
            body = docx.Document(os.path.join(dossier, name)).element.body
            zone = "entete"
            for el in body.iterchildren():
                if el.tag == qn("w:p") and txt(el).upper() == "DENRÉES":
                    zone = "denrees"
                if el.tag != qn("w:tbl"):
                    continue
                trs = el.findall(qn("w:tr")); tcs = trs[0].findall(qn("w:tc")) if trs else []
                if len(trs) == 1 and len(tcs) == 1:
                    ps = [p for p in tcs[0].iter(qn("w:p")) if txt(p)]
                    if zone == "entete" and len(ps) == 1 and "desc" not in GABARITS:
                        GABARITS["desc"] = copy.deepcopy(el)
                    if len(ps) == 2 and txt(ps[0]) == "Remarque" and "rem" not in GABARITS:
                        GABARITS["rem"] = copy.deepcopy(el)
            if len(GABARITS) == 2:
                return


def encadre(etiquette, textes, couleur=None):
    tbl = copy.deepcopy(GABARITS["rem"])
    ps = [p for p in tbl.iter(qn("w:p")) if txt(p)]
    set_text(ps[0], etiquette)
    if couleur:
        for r in ps[0].findall(qn("w:r")):
            rpr = r.find(qn("w:rPr"))
            if rpr is None:
                rpr = r.makeelement(qn("w:rPr"), {}); r.insert(0, rpr)
            c = rpr.find(qn("w:color"))
            if c is None:
                c = rpr.makeelement(qn("w:color"), {}); rpr.append(c)
            c.set(qn("w:val"), couleur)
    remplacer(ps[1:], textes)
    return tbl


def traiter(path, r, dest):
    d = docx.Document(path)
    body = d.element.body
    zone, notes, rem_paras, table_etapes = "entete", [], [], None
    desc_faite = False
    poste = None
    titre_section = None
    for el in list(body.iterchildren()):
        if el.tag == qn("w:p"):
            t = txt(el); up = t.upper()
            if not t:
                continue
            if up in ("DENRÉES", "DENREES"):
                zone = "denrees"; titre_section = el; continue
            if up in ("MATÉRIEL", "MATERIEL"):
                zone = "materiel"; continue
            if up.startswith("TECHNIQUE DE RÉALISATION") or up == "PROGRESSION":
                zone = "etapes"; titre_section = el; continue
            if zone == "entete" and t.lower().startswith("poste"):
                poste = el
            if zone == "denrees" and not t.startswith("PM :"):
                notes.append(el)
            elif zone == "etapes":
                rem_paras.append(el)
        elif el.tag == qn("w:tbl"):
            trs = el.findall(qn("w:tr"))
            cells0 = trs[0].findall(qn("w:tc")) if trs else []
            t0 = txt(cells0[0]) if cells0 else ""
            if zone == "entete":
                if "MFR Peyregoux" in txt(el):
                    continue
                if len(trs) == 1 and len(cells0) == 1 and not desc_faite and "description" in r:
                    paras = [p for p in cells0[0].iter(qn("w:p"))]
                    remplacer([p for p in paras if txt(p)] or paras[:1], [r["description"]], garder_un=True)
                    desc_faite = True
                continue
            if t0 in ("N°", "N° ", "No"):
                zone = "etapes"; table_etapes = el
                nouv = {str(e["n"]): e["gestes"] for e in r.get("etapes", [])}
                gabarit = None   # un paragraphe « geste » existant, pour les étapes qui n'en ont pas
                for tr in trs[1:]:
                    tcs = tr.findall(qn("w:tc"))
                    if len(tcs) == 3:
                        ps = [p for p in tcs[1].iter(qn("w:p")) if txt(p)]
                        if len(ps) > 1:
                            gabarit = ps[1]; break
                for tr in trs[1:]:
                    tcs = tr.findall(qn("w:tc"))
                    if len(tcs) < 2:
                        continue
                    n = txt(tcs[0])
                    if n not in nouv:
                        continue
                    if len(tcs) >= 4:   # modèle « progression » : gestes dans la 3e colonne
                        paras = [p for p in tcs[2].iter(qn("w:p"))]
                        remplacer([p for p in paras if txt(p)] or paras[:1], nouv[n][:1] and [" ".join(nouv[n])], True)
                    else:
                        paras = [p for p in tcs[1].iter(qn("w:p")) if txt(p)]
                        if len(paras) > 1:
                            remplacer(paras[1:], nouv[n])
                        elif paras and nouv[n]:
                            modele = gabarit if gabarit is not None else paras[0]
                            prec = paras[0]
                            for g in nouv[n]:
                                q = copy.deepcopy(modele); set_text(q, g); prec.addnext(q); prec = q
                continue
            if zone == "etapes":   # encadré « Remarque »
                for tc in el.iter(qn("w:tc")):
                    for p in tc.iter(qn("w:p")):
                        t = txt(p)
                        if t and t.rstrip(" :").lower() not in ("remarque", "remarques"):
                            rem_paras.append(p)
    # description absente de la fiche d'origine : ajouter l'encadré sous le « Poste »
    if not desc_faite and r.get("description") and poste is not None and "desc" in GABARITS:
        tbl = copy.deepcopy(GABARITS["desc"])
        set_text([p for p in tbl.iter(qn("w:p")) if txt(p)][0], r["description"])
        poste.addnext(tbl)
    # notes sous les denrées
    if "notes" in r and notes:
        remplacer(notes, [prefixe(txt(notes[min(i, len(notes) - 1)]), n) for i, n in enumerate(r["notes"])])
    # remarques
    apres = table_etapes
    if "remarques" in r and rem_paras:
        textes = [prefixe(txt(rem_paras[0]), x) if i == 0 else x for i, x in enumerate(r["remarques"])]
        remplacer(rem_paras, textes, garder_un=True)
        p = rem_paras[0]
        while p.getparent() is not body:
            p = p.getparent()
        apres = p
    elif r.get("remarques") and table_etapes is not None:
        tbl = encadre("Remarque", r["remarques"])
        table_etapes.addnext(tbl); apres = tbl
    # point de vigilance, en encadré après les remarques
    if r.get("vigilance") and apres is not None:
        sep = body.makeelement(qn("w:p"), {})
        tbl = encadre("Point de vigilance", r["vigilance"], BRIQUE)
        apres.addnext(sep); sep.addnext(tbl)
    d.save(dest)
    # couleurs : réécrire les parties XML
    import zipfile
    tmp = dest + ".tmp"
    with zipfile.ZipFile(dest) as zin, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
        for item in zin.infolist():
            data = zin.read(item.filename)
            if item.filename.endswith(".xml"):
                data = recolorer(data.decode("utf-8")).encode("utf-8")
            zout.writestr(item, data)
    os.replace(tmp, dest)


def main():
    js = open(DATA, encoding="utf-8").read()
    data = json.loads(js[js.index("{"):js.rstrip().rstrip(";").rindex("}") + 1])
    par_fichier = {f["fichier"]: f["id"] for f in data["fiches"]}
    gabarits(SRC)
    n = 0
    for theme in sorted(os.listdir(SRC)):
        dossier = os.path.join(SRC, theme)
        if not re.match(r"\d\d - ", theme) or not os.path.isdir(dossier):
            continue
        for name in sorted(os.listdir(dossier)):
            if not name.endswith(".docx"):
                continue
            base = name[:-5]
            fid = par_fichier.get(base)
            jr = os.path.join(REEC, f"{fid}.json")
            if not fid or not os.path.exists(jr):
                continue
            os.makedirs(os.path.join(OUT, theme), exist_ok=True)
            traiter(os.path.join(dossier, name), json.load(open(jr, encoding="utf-8")), os.path.join(OUT, theme, name))
            pdf = os.path.join(SCHEMAS, fid + ".pdf")
            if os.path.exists(pdf):
                shutil.copy(pdf, os.path.join(OUT, theme, base + " - schéma.pdf"))
            n += 1
    print(n, "fiches Word modifiées")


main()

"""Met en page les fiches Word comme la version imprimée du site : denrées à gauche, technique de réalisation
à droite (face à face), matériel à la fin, texte plus petit. Modifie les .docx du dossier donné (et ses sous-dossiers).

Usage : python3 -I outils/compacter_docx.py <dossier>
À lancer sur une copie (ex. la sortie de outils/reecrire_docx.py), jamais directement sur les originaux.
"""
import os, re, sys
import docx
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

LARGEUR = 9638               # largeur utile de la page (twips)
GAUCHE, DROITE = 4700, 4938  # colonnes denrées / technique
TAILLES = {"18": "14", "19": "15", "20": "15", "21": "16", "22": "17", "24": "18", "26": "20"}


def txt(el):
    return "".join(t.text or "" for t in el.iter(qn("w:t"))).strip()


def sous(parent, tag, **attrs):
    e = OxmlElement(tag)
    for k, v in attrs.items():
        e.set(qn(k), v)
    parent.append(e)
    return e


def redimensionner(tbl, largeur):
    """Réduit un tableau (largeur totale, colonnes, cellules) à la largeur donnée."""
    grid = tbl.find(qn("w:tblGrid"))
    cols = [int(g.get(qn("w:w"))) for g in grid.findall(qn("w:gridCol"))]
    total = sum(cols) or 1
    if len(cols) == 5:   # tableau des denrées : nom, unité, quantité, prix unitaire, prix total
        nouv = [largeur - 4 * 640, 640, 640, 640, 640]
    else:
        nouv = [max(300, round(c * largeur / total)) for c in cols]
    nouv[0] += largeur - sum(nouv)
    for g, w in zip(grid.findall(qn("w:gridCol")), nouv):
        g.set(qn("w:w"), str(w))
    tblpr = tbl.find(qn("w:tblPr"))
    tw = tblpr.find(qn("w:tblW"))
    tw.set(qn("w:type"), "dxa"); tw.set(qn("w:w"), str(largeur))
    for tr in tbl.findall(qn("w:tr")):
        i = 0
        for tc in tr.findall(qn("w:tc")):
            pr = tc.find(qn("w:tcPr"))
            span = 1
            if pr is not None and pr.find(qn("w:gridSpan")) is not None:
                span = int(pr.find(qn("w:gridSpan")).get(qn("w:val")))
            w = sum(nouv[i:i + span]); i += span
            if pr is not None and pr.find(qn("w:tcW")) is not None:
                pr.find(qn("w:tcW")).set(qn("w:w"), str(w)); pr.find(qn("w:tcW")).set(qn("w:type"), "dxa")


def rapetisser(el):
    for tag in ("w:sz", "w:szCs"):
        for s in el.iter(qn(tag)):
            v = s.get(qn("w:val"))
            if v in TAILLES:
                s.set(qn("w:val"), TAILLES[v])


def cellule(tr, largeur, marge_droite):
    tc = sous(tr, "w:tc")
    pr = sous(tc, "w:tcPr")
    sous(pr, "w:tcW", **{"w:w": str(largeur), "w:type": "dxa"})
    mar = sous(pr, "w:tcMar")
    sous(mar, "w:left", **{"w:w": "0", "w:type": "dxa"})
    sous(mar, "w:right", **{"w:w": str(marge_droite), "w:type": "dxa"})
    return tc


def compacter(path):
    d = docx.Document(path)
    body = d.element.body
    enfants = list(body.iterchildren())
    def trouve(pred, debut=0):
        for i in range(debut, len(enfants)):
            if pred(enfants[i]):
                return i
        return None
    est_p = lambda e: e.tag == qn("w:p")
    i_den = trouve(lambda e: est_p(e) and txt(e).upper() in ("DENRÉES", "DENREES"))
    i_mat = trouve(lambda e: est_p(e) and txt(e).upper() in ("MATÉRIEL", "MATERIEL"))
    i_tec = trouve(lambda e: est_p(e) and (txt(e).upper().startswith("TECHNIQUE DE RÉALISATION") or txt(e).upper() == "PROGRESSION"))
    if i_mat is None or (i_tec is not None and i_mat > i_tec):   # fiche sans partie « Matériel »
        i_mat = i_tec
    if None in (i_den, i_tec) or not (i_den < i_mat <= i_tec):
        return False
    i_etapes = trouve(lambda e: e.tag == qn("w:tbl"), i_tec)
    if i_etapes is None:
        return False
    gauche = enfants[i_den:i_mat]              # titre DENRÉES, tableau, notes, PM
    materiel = enfants[i_mat:i_tec]            # titre MATÉRIEL + lignes
    droite = enfants[i_tec:i_etapes + 1]       # titre TECHNIQUE + tableau des étapes

    # Colonnes Word : une section à 2 colonnes (denrées | technique), encadrée de sections à 1 colonne
    import copy
    sect = body.find(qn("w:sectPr"))
    def section(nb_colonnes):
        s = copy.deepcopy(sect)
        for old in s.findall(qn("w:type")) + s.findall(qn("w:cols")):
            s.remove(old)
        typ = OxmlElement("w:type"); typ.set(qn("w:val"), "continuous")
        s.insert(0, typ) if s.find(qn("w:footerReference")) is None else s.find(qn("w:footerReference")).addnext(typ)
        cols = OxmlElement("w:cols")
        if nb_colonnes == 2:
            cols.set(qn("w:num"), "2"); cols.set(qn("w:space"), "280"); cols.set(qn("w:equalWidth"), "0")
            for w, sp in ((GAUCHE - 140, "280"), (DROITE - 140, None)):
                c = OxmlElement("w:col"); c.set(qn("w:w"), str(w))
                if sp: c.set(qn("w:space"), sp)
                cols.append(c)
        else:
            cols.set(qn("w:space"), "708")
        docgrid = s.find(qn("w:docGrid"))
        docgrid.addprevious(cols) if docgrid is not None else s.append(cols)
        return s
    def para_section(nb):
        p = OxmlElement("w:p"); ppr = sous(p, "w:pPr")
        sp = sous(ppr, "w:spacing", **{"w:before": "0", "w:after": "0", "w:line": "120", "w:lineRule": "exact"})
        ppr.append(section(nb)); return p
    # fin de la section 1 (en-tête de fiche, 1 colonne) juste avant DENRÉES
    enfants[i_den].addprevious(para_section(1))
    # saut de colonne avant TECHNIQUE
    br = OxmlElement("w:p"); r = sous(br, "w:r"); sous(r, "w:br", **{"w:type": "column"})
    enfants[i_tec].addprevious(br)
    # fin de la section 2 (2 colonnes) juste après le tableau des étapes
    enfants[i_etapes].addnext(para_section(2))
    # la dernière section (remarques, vigilance, matériel) commence sur la même page
    typ = OxmlElement("w:type"); typ.set(qn("w:val"), "continuous")
    for old in sect.findall(qn("w:type")): sect.remove(old)
    fr = sect.findall(qn("w:footerReference"))
    (fr[-1].addnext(typ) if fr else sect.insert(0, typ))
    for elems, largeur in ((gauche, GAUCHE - 140), (droite, DROITE - 140)):
        for e in elems:
            if e.tag == qn("w:tbl"):
                redimensionner(e, largeur)
                for cs in list(e.iter(qn("w:cantSplit"))):
                    cs.getparent().remove(cs)
            rapetisser(e)
    # matériel à la fin, avant la section
    sect.addprevious(OxmlElement("w:p"))
    for e in materiel:
        rapetisser(e)
        sect.addprevious(e)
    # remarques et vigilance un peu plus petites aussi
    for e in list(body.iterchildren())[list(body).index(enfants[i_etapes]) + 1:]:
        if e.tag == qn("w:tbl"):
            rapetisser(e)
    d.save(path)
    return True


def main():
    n = 0
    for racine, _, fichiers in os.walk(sys.argv[1]):
        for f in sorted(fichiers):
            if f.endswith(".docx") and compacter(os.path.join(racine, f)):
                n += 1
    print(n, "fiches Word mises en page")


main()

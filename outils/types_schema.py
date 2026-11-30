"""Lit les couleurs des étapes dans un schéma PDF d'origine et renvoie le type de chaque étape.

Usage : python3 -I outils/types_schema.py schemas/<id>.pdf   (affiche la liste des types, en JSON)
Types : mise (vert), prep (jaune), cuisson (orange), sauce (bleu), dressage (violet).
"""
import json, sys
import pymupdf as fitz

COULEURS = {"mise": (0.70, 0.95, 0.73), "prep": (1.0, 0.95, 0.75), "cuisson": (1.0, 0.85, 0.66),
            "sauce": (0.65, 0.85, 1.0), "dressage": (0.82, 0.75, 1.0)}


def type_couleur(c):
    return min(COULEURS, key=lambda k: sum((a - b) ** 2 for a, b in zip(COULEURS[k], c)))


def types(chemin):
    page = fitz.open(chemin)[0]
    boites = []
    for d in page.get_drawings():
        r, fill = d["rect"], d.get("fill")
        if fill and r.width > 180 and 25 < r.height < 140 and r.y1 < page.rect.height * 0.85:
            boites.append((round(r.x0 / 100), r.y0, fill))
    boites.sort()
    garde = []
    for x, y, c in boites:   # une boîte peut être dessinée plusieurs fois (contour « croquis »)
        if not garde or garde[-1][0] != x or abs(garde[-1][1] - y) > 15:
            garde.append((x, y, c))
    return [type_couleur(c) for _, _, c in garde]


if __name__ == "__main__":
    print(json.dumps(types(sys.argv[1])))

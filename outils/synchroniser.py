#!/usr/bin/env python3
"""Recopie l'en-tête, le pied de page et le <head> commun de index.html
dans toutes les autres pages du site.

Pourquoi : le site est en HTML pur, sans outil de construction. Ces trois blocs
sont donc dupliqués dans chaque page, entre des repères en commentaire :
  <!--HEAD-COMMON--> … <!--/HEAD-COMMON-->
  <!--HEADER-->      … <!--/HEADER-->
  <!--FOOTER-->      … <!--/FOOTER-->

Méthode : modifiez ces blocs dans index.html uniquement, puis lancez
    python3 outils/synchroniser.py
depuis la racine du dépôt. Le lien de la page courante dans le pied de page
reçoit automatiquement aria-current="page".
"""
import pathlib
import re
import sys

RACINE = pathlib.Path(__file__).resolve().parent.parent
BLOCS = ("HEAD-COMMON", "HEADER", "FOOTER")


def motif(nom):
    return re.compile(r"(<!--%s-->\n)(.*?)(<!--/%s-->)" % (nom, nom), re.S)


def main():
    source = (RACINE / "index.html").read_text(encoding="utf-8")
    contenus = {}
    for nom in BLOCS:
        m = motif(nom).search(source)
        if not m:
            sys.exit("Bloc %s introuvable dans index.html" % nom)
        contenus[nom] = m.group(2)

    for page in sorted(RACINE.glob("*.html")):
        if page.name == "index.html":
            continue
        texte = page.read_text(encoding="utf-8")
        canonique = re.search(r'<link rel="canonical" href="https://stockam\.app(/[^"]*)">', texte)
        chemin = canonique.group(1) if canonique else None
        for nom in BLOCS:
            bloc = contenus[nom]
            if nom == "FOOTER" and chemin and chemin != "/":
                bloc = bloc.replace('<a href="%s">' % chemin, '<a href="%s" aria-current="page">' % chemin)
            texte, n = motif(nom).subn(lambda m: m.group(1) + bloc + m.group(3), texte)
            if n != 1:
                print("  attention : bloc %s absent de %s" % (nom, page.name))
        page.write_text(texte, encoding="utf-8")
        print("mis à jour :", page.name)


if __name__ == "__main__":
    main()

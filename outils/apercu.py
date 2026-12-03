#!/usr/bin/env python3
"""Aperçu local du site, qui se comporte comme Netlify.

Depuis la racine du dépôt :
    python3 outils/apercu.py          puis ouvrez http://localhost:8788
    python3 outils/apercu.py 8000     pour utiliser un autre port
Ctrl+C pour arrêter.

Pourquoi pas Live Server (port 5500) : il ne sert pas /contact à partir de
contact.html (les liens entre les pages mènent à une erreur) et il insère un
script dans les fichiers HTML et SVG. Ce serveur-ci :
- sert /contact à partir de contact.html, comme Netlify ;
- affiche 404.html pour une adresse inconnue ;
- ne modifie aucun fichier et ne garde rien en cache.
"""
import functools
import http.server
import io
import pathlib
import sys

RACINE = pathlib.Path(__file__).resolve().parent.parent
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8788


class Gestionnaire(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2",
    }

    def send_head(self):
        chemin = self.path.split("?", 1)[0].split("#", 1)[0]
        dernier = chemin.rsplit("/", 1)[-1]
        # /contact -> contact.html, comme Netlify
        if dernier and "." not in dernier and (RACINE / (chemin.lstrip("/") + ".html")).is_file():
            self.path = chemin + ".html"
        cible = pathlib.Path(self.translate_path(self.path))
        if cible.is_dir():
            cible = cible / "index.html"
        if not cible.is_file():
            contenu = (RACINE / "404.html").read_bytes()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(contenu)))
            self.end_headers()
            return io.BytesIO(contenu)
        return super().send_head()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *args):
        pass


def main():
    serveur = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), functools.partial(Gestionnaire, directory=str(RACINE)))
    print("Aperçu sur http://localhost:%d  (Ctrl+C pour arrêter)" % PORT)
    try:
        serveur.serve_forever()
    except KeyboardInterrupt:
        print()


if __name__ == "__main__":
    main()

# STOCKAM — site vitrine (stockam.app)

Site vitrine de STOCKAM, le logiciel de gestion de stock, de ventes, de caisse et de livre journal édité par **Djam Fini** (Bamako, Mali). L'application elle-même est sur https://app.stockam.app et ne fait pas partie de ce dépôt.

Site 100 % statique (HTML, CSS et JS natifs), déployé sur Netlify sans étape de construction.

## Structure

```
index.html                       Page d'accueil
a-propos.html, contact.html      À propos (Djam Fini), contact
confidentialite.html             Politique de confidentialité (brouillon à faire relire)
conditions.html                  Conditions d'utilisation (brouillon à faire relire)
gestion-stock-boutique-bamako.html, logiciel-gestion-quincaillerie-mali.html,
logiciel-supermarche-mali.html   Pages par métier
404.html                         Page introuvable
assets/css/site.css              Feuille de style unique
assets/js/site.js                Menu, tarifs, vidéo, consentement et mesure d'audience
assets/fonts/                    Inter et Space Grotesk (sous-ensemble latin)
assets/img/                      Logo SVG, sprite d'icônes, icônes, image de partage
assets/screens/                  Captures de l'application (WebP)
outils/synchroniser.py           Recopie en-tête, pied de page et <head> dans toutes les pages
outils/apercu.py                 Aperçu local qui se comporte comme Netlify
netlify.toml                     Cache, en-têtes de sécurité, fichiers internes bloqués
REFONTE.md                       Bilan de la refonte et liste des éléments à fournir
```

Netlify sert `/contact` à partir de `contact.html` : les liens internes n'ont donc pas de `.html`.

## Modifier le site

- **En-tête, pied de page, `<head>` commun** : à modifier dans `index.html` seulement, puis lancer `python3 outils/synchroniser.py`.
- **CSS ou JS** : `/assets/*` est mis en cache un an. Après une modification, incrémentez le `?v=` de `site.css` ou de `site.js` dans `index.html`, puis synchronisez.
- **Images** : pour remplacer une image, donnez-lui un nouveau nom.
- **Mesure d'audience** : renseignez les identifiants GA4, Meta et TikTok en haut de `assets/js/site.js`. Un bandeau de consentement apparaît alors automatiquement.
- **Vidéo** : mettez l'adresse YouTube ou le fichier `.mp4` dans l'attribut `data-video` de la section `#demo`.
- **Témoignages** : voir le commentaire au-dessus de la section `#avis` dans `index.html`.

## Aperçu local

Depuis la racine du dépôt :

```
python3 outils/apercu.py
```

puis ouvrez http://localhost:8788. Ce petit serveur se comporte comme Netlify : `/contact` sert `contact.html`, et une adresse inconnue affiche la page 404.

Évitez Live Server (VS Code, port 5500) : les liens entre les pages y mènent à une erreur, car il ne sait pas servir `/contact`. Il insère aussi un script dans les fichiers SVG. Pour cette raison, n'écrivez jamais de balise svg fermante dans un commentaire de `assets/img/icons.svg` : Live Server y glisserait son script et toutes les icônes disparaîtraient.

# Refonte du site vitrine STOCKAM — branche `refonte-site`

Rien n'a été déployé ni poussé. La branche part de `origin/main` (commit `fc336a8`), c'est-à-dire **la version actuellement en ligne**. Votre `main` local avait 5 commits de retard sur GitHub. Je ne l'ai pas modifié.

> Le brief décrivait une page de 442 Ko avec trois formules (Starter 3 000 F, Business 7 500 F, Pro 15 000 F). C'est l'ancienne version de votre `main` local. La version en ligne pèse déjà 206 Kio et ne propose plus que deux formules : **Business 5 900 F** et **Pro 11 900 F**. La refonte reprend exactement cette offre en ligne, sans rien changer.

---

## 1. Ce qui a changé

### Structure de la page d'accueil
1. **Accroche** : titre et bouton d'abord sur mobile, puis la seule capture téléphone. Sur ordinateur, la capture ordinateur et la capture téléphone sont superposées.
2. **Le problème** : argent qui manque, marchandise qui disparaît, rupture, bénéfice inconnu, carnet perdu.
3. **Pour qui** : 8 pictos par métier (dont Beauté et Parfumerie), dont 3 renvoient vers une page métier.
4. **6 bénéfices courts**. Ils remplacent les 9 cartes et les 4 sections détaillées, qui se répétaient.
5. Trois sections fortes avec captures zoomées et repères numérotés : **Vendre**, **Suivre le stock**, **Connaître son bénéfice**. Le « fonds de roulement » y est expliqué en mots simples.
6. **Vidéo de démonstration** : section prête mais masquée tant qu'il n'y a pas de vidéo. En attendant, le bouton « Comment ça marche » mène à « Démarrer en 3 étapes ». Rien n'est chargé avant le clic.
7. **Démarrer en 3 étapes**, avec les consignes d'installation sur Android et iPhone.
8. **Tarifs** :
   - économie annuelle en F CFA et coût par jour ;
   - boutons `?plan=business` et `?plan=pro` ;
   - liste complète des fonctions dans chaque carte, sans renvoi « Tout ce qu'il y a dans Business » (les 3 fonctions propres à Pro sont en gras) ;
   - badge « 2 mois offerts » lisible en mode Annuel ;
   - ligne de rassurance (Orange Money, Moov Money, Wave ou carte bancaire ; sans engagement ; aide à la mise en route) ;
   - phrase « Plusieurs boutiques ? » qui renvoie vers WhatsApp.
9. **Vos données sont en sécurité** : uniquement des affirmations tirées de votre page Confidentialité.
10. **Témoignages** : composant prêt (photo de la boutique, résultat chiffré, nom du commerce, ville), **masqué** tant qu'il n'y a pas de vrais avis. Les 3 faux témoignages sont supprimés.
11. **Qui sommes-nous — Djam Fini** : un logiciel pensé à partir de l'observation des commerçants.
12. **FAQ** accessible (`<details>`, 7 questions), réponses corrigées.
13. **Appel final**, puis pied de page légal complet.

Sur toutes les pages :
- bouton WhatsApp flottant sur ordinateur ;
- **barre fixe en bas sur mobile** (« Essai gratuit » et WhatsApp), masquée tant que le bouton de l'accroche est visible ;
- menu limité à 4 liens, sans soulignement. Le doublon « Voir les tarifs » est supprimé.

### Nouvelles pages
`/a-propos`, `/contact`, `/confidentialite` (réécrite au nom de Djam Fini), `/conditions`, la page 404, et trois pages métier :
- `/gestion-stock-boutique-bamako`
- `/logiciel-gestion-quincaillerie-mali`
- `/logiciel-supermarche-mali`

Chaque page métier contient les difficultés propres au métier, ce que STOCKAM change, des conseils concrets pour bien démarrer, la formule adaptée et une FAQ.

### Vocabulaire
- « Application PWA » devient « S'installe sur votre téléphone comme une application ».
- « Sans carte bancaire » devient « Payez par Orange Money, Moov Money, Wave ou carte bancaire ».
- À votre demande, le site ne nomme ni le prestataire de paiement, ni l'hébergeur de la base de données, ni la ville de l'équipe produit. La mention « Conçu au Mali » est retirée : le site dit « pensé pour les commerçants d'Afrique de l'Ouest ».
- « Moins qu'un plein de crédit » devient « moins de 200 F CFA par jour ».

### Exactitude des affirmations
Les captures m'ont permis de confirmer et de mettre en avant de vraies fonctions de l'application :
- statut de vente Payé, Crédit ou Partiel, avec le reste à payer ;
- paiement en espèces, mobile money ou carte ;
- recherche par code-barres ;
- produits les plus vendus en un toucher ;
- calcul détaillé du résultat net ;
- bénéfice par produit ;
- colonne « Par » du journal (qui a enregistré quoi) ;
- ajustements de stock avec motif.

L'export PDF porte partout la mention **« Formule Pro »**. L'ancienne mention « Disponible dans les formules Pro » sur les statistiques est corrigée.

### Design et technique
- Même identité : bleu nuit, orange STOCKAM, Space Grotesk et Inter. La 3e police (IBM Plex Mono) est supprimée.
- Logo en **SVG transparent**. `favicon.ico`, `favicon.svg` et `apple-touch-icon.png` reprennent bien le logo STOCKAM. Sur le site en ligne, la page ne déclarait aucune icône et `/favicon.ico` renvoyait une erreur 404, d'où l'icône générique.
- **Plus aucune image en base64.** Toutes les images sont en WebP avec `width`/`height`, `loading="lazy"` sous le premier écran. Les deux images de l'accroche sont prioritaires.
- Polices **auto-hébergées** (sous-ensemble latin, `font-display: swap`, polices de secours ajustées pour éviter les sauts de mise en page).
- CSS et JS dans des fichiers séparés (`assets/css/site.css`, `assets/js/site.js`), sans framework.
- `netlify.toml` :
  - cache d'un an sur `/assets/*` ;
  - en-têtes de sécurité ;
  - `REFONTE.md`, le README et `outils/` ne sont pas servis au public.
- Manifeste en `display: browser` : le site vitrine ne propose plus de « s'installer » à la place de l'application.
- Nom de marque protégé de la traduction automatique (`translate="no"`). Chrome traduisait « STOCK » en « ACTION ».

### SEO et mesure
- Titre, meta description, canonique et Open Graph mis à jour. Nouvelle image de partage (`assets/img/og-image.jpg`, l'ancienne avait du texte coupé et sans accents).
- JSON-LD :
  - `Organization` = Djam Fini ;
  - `SoftwareApplication` avec les prix actuels, mensuels et annuels ;
  - `FAQPage` ;
  - `BreadcrumbList` sur les pages intérieures.
- Meta `keywords` supprimée.
- `sitemap.xml` avec les 8 pages, `robots.txt`, page 404.
- GA4, pixel Meta et pixel TikTok **désactivés par défaut** (identifiants vides dans `assets/js/site.js`). Une fois les identifiants renseignés :
  - un **bandeau de consentement** apparaît ;
  - les outils ne se chargent qu'après « Accepter », et en différé ;
  - événements suivis : `essai_gratuit`, `choisir_plan` (avec le plan), `whatsapp`, `video_demo` et `suivre_tiktok`.

  Votre page Confidentialité promettait « aucun traceur marketing ». Elle est mise à jour en conséquence.

---

## 2. Scores Lighthouse (mobile)

| | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | Poids | Requêtes |
|---|---|---|---|---|---|---|---|
| **Avant** : stockam.app en ligne, 2 passages | 96 | 93 | 96 | 100 | 2,3 s | 206 Kio | 14 |
| **Après** : accueil, 4 passages | 99 à 100 | 100 | 100 | 100 | 1,7 s | 119 Kio | 9 |
| Après : 7 autres pages | 100 | 100 | 100 | 100 | 1,7 s | 88 à 126 Kio | 8 à 9 |
| Après : accueil sur ordinateur | 100 | 100 | 100 | 100 | 0,4 s | | |

Les objectifs (Performance ≥ 90, Accessibilité ≥ 95, SEO = 100) sont atteints.

**Méthode.** Lighthouse 12.6.1, profil mobile, réseau limité simulé.
- La mesure « avant » porte sur le vrai site Netlify.
- La mesure « après » porte sur un serveur local qui imite Netlify (compression gzip, mêmes en-têtes de cache, adresses sans `.html`).

**À refaire après la mise en ligne** pour obtenir des chiffres définitifs.

Défauts relevés avant la refonte :
- contraste insuffisant ;
- ordre des titres incorrect ;
- erreur dans la console ;
- CSS bloquant de Google Fonts ;
- images trop lourdes.

### Poids et longueur de la page d'accueil

| | Avant | Après |
|---|---|---|
| Poids transféré (mobile) | 206 Kio | **119 Kio (−42 %)** |
| Longueur à 400 px | 12 694 px | 13 482 px (+6 %) |
| Longueur à 768 px | 10 267 px | 11 417 px (+11 %) |
| Longueur à 1440 px | 8 072 px | 10 022 px (+24 %) |

Vous avez demandé d'alléger la page d'environ 30 %, **et** d'ajouter 6 sections : problème, pour qui, vidéo, 3 étapes, sécurité, qui sommes-nous.
- Le poids baisse de 42 %.
- Sur mobile, la longueur reste presque identique, après compaction : grilles de pictos, cartes horizontales, descriptions masquées sur petit écran.
- Sur ordinateur, la page est plus longue d'un quart.

Pour raccourcir encore, je propose par exemple de fusionner « Le problème » et « Pour qui », ou de placer la vidéo à côté de son texte sur ordinateur. Dites-moi si vous le souhaitez.

**Défilement horizontal** : aucun sur les 9 pages, à 320, 360, 400, 768 et 1440 px (45 combinaisons testées).
**Liens** : 79 liens internes et ancres vérifiés, aucun `href="#"`. Les destinations externes répondent (application, `?plan=business`, `?plan=pro`, site de Djam Fini).

---

## 3. Captures d'écran

Prises le 1er décembre 2026 dans l'application ouverte dans votre Chrome, compte « Sadou Sidibé », à votre demande. **Aucune donnée n'a été modifiée.** Deux produits ont été mis dans le panier pour la capture « Nouvelle vente », puis retirés **sans valider la vente**.

**Floutés directement sur les captures (dans le navigateur, avant la prise de vue) :**
- noms de clients (ventes, tableau de bord) ;
- dans le journal, tous les libellés de prêts, règlements et remboursements nominatifs, ainsi que le nom des utilisateurs autres que vous.

| Fichier (`assets/screens/`) | Écran | Taille |
|---|---|---|
| `dashboard-desktop.webp` | Tableau de bord | 1440 × 758 |
| `ventes-desktop.webp` | Historique des ventes (noms floutés) | 1536 × 618 |
| `nouvelle-vente-desktop.webp` | Nouvelle vente, panier de 2 articles | 1536 × 618 |
| `produits-desktop.webp` | Produits : prix d'achat et de vente, stock | 1536 × 618 |
| `stocks-desktop.webp` | Mouvements de stock | 1536 × 618 |
| `stats-desktop.webp` | Statistiques de novembre, calcul détaillé | 1536 × 618 |
| `journal-desktop.webp` | Livre journal (libellés personnels floutés) | 1536 × 618 |
| `dashboard-mobile.webp` | Tableau de bord mobile | 500 × 718 |
| `plus-mobile.webp` | Menu mobile « Plus » | 500 × 718 |
| `vente-mobile.webp` | Nouvelle vente mobile | 500 × 718 |
| `zoom-nouvelle-vente.webp` | Zoom : plus vendus, Payé / Crédit / Partiel, mode de paiement | 800 × 329 |
| `zoom-alerte-stock.webp` | Zoom : alertes de stock (rupture, stock faible) | 800 × 234 |
| `zoom-benefice.webp` | Zoom : résultat net et calcul détaillé | 769 × 415 |
| `zoom-ventes.webp`, `zoom-journal.webp` | Zooms de réserve, non utilisés pour l'instant | 800 px |

Les anciennes images (`assets/dashboard.webp`, `mobile1.webp`, etc.) sont **conservées**, comme vous l'avez demandé.

**Points d'attention avant publication :**
- Les captures montrent **vos vrais chiffres** : CA du jour 732 991 F, solde de caisse 445 250 F, fonds de roulement 12 801 234 F. En novembre : 1 297 450 F de chiffre d'affaires, mais seulement **2 524 F de résultat net**. Ce dernier chiffre peut faire un mauvais effet sur une page qui vend « connaissez votre bénéfice ». Vérifiez que vous acceptez de les publier, ou refaites ces captures sur un compte de démonstration.
- Certains noms de produits sont en minuscules (« airpod A11 pro », « panneau 580 »).
- Votre écran ne permet pas une fenêtre de 1440 × 900 : les captures ordinateur font 1536 × 618 ou 1440 × 758.

**Captures non faites, à réaliser vous-même (ou sur un compte de démonstration) :**
1. **Reçu PDF d'une vente** : il faut télécharger un fichier, ce que je n'ai pas fait sans votre accord. Page Ventes, icône PDF d'une vente payée, ouvrir le PDF, capture de la page entière (environ 800 px de large). À enregistrer sous `assets/screens/recu-pdf.webp`.
2. **Mobiles en pleine résolution** (fenêtre d'environ 400 × 860) : Produits, Stocks, Statistiques (avec « Comment ce résultat est calculé » ouvert) et Livre journal. Ma fenêtre ne descendait pas sous 500 px, et la vue téléphone que vous avez activée donnait des images trop petites (273 px). Noms suggérés : `produits-mobile.webp`, `stocks-mobile.webp`, `stats-mobile.webp`, `journal-mobile.webp`.
3. **Onglet « Alertes » de la page Stocks** : il n'existe plus dans la version actuelle de l'application. Les alertes sont sur le tableau de bord (capture faite) et dans les filtres « Stock faible » et « Rupture » de la page Produits.

> Pour remplacer une image déjà publiée, **changez son nom** (par exemple `dashboard-desktop-2.webp`) : `/assets/*` est mis en cache un an. Si les nouvelles captures changent de cadrage, il faudra aussi ajuster la position des repères numérotés (`style="--x:…;--y:…"` dans `index.html`).

---

## 4. Emplacements à remplir

Il ne reste **aucun emplacement visible** sur le site. À votre demande, les informations que vous n'aviez pas ont été retirées au lieu de rester en attente. Une recherche de `{{` dans le dépôt ne trouve plus que le modèle de témoignage (masqué) et les identifiants de mesure (`site.js`).

### Informations reçues et intégrées
- **Hors connexion** : on peut enregistrer une vente sans connexion, elle se synchronise au retour du réseau (FAQ et JSON-LD).
- **Essai** : 14 jours avec toutes les fonctionnalités ; ensuite, consultation des données possible mais plus de vente sans abonnement (Conditions, section 5 ; texte d'introduction des tarifs).
- **Renouvellement** : pas automatique, paiement à chaque période (Conditions, section 6).
- **Paiements manuels** Wave et Orange Money : existent toujours (Confidentialité, section 4).
- **Hébergement** : Netlify pour le site et l'application (Confidentialité, section 4).

### Retiré en attendant
| Élément | Où le remettre |
|---|---|
| Date de « dernière mise à jour » des pages légales | `<p class="note">` en haut de `confidentialite.html` et `conditions.html` |
| Pays ou région d'hébergement de la base de données | `confidentialite`, section 4 |
| Durée de conservation des données de mesure d'audience | `confidentialite`, section 5 |
| Politique de remboursement, préavis en cas de changement de prix | `conditions`, section 6 |
| Carte « Sauvegardes » | Section Sécurité de l'accueil, seulement si leur existence et leur fréquence sont confirmées |
| Vidéo de démonstration | Section `#demo` masquée (`hidden`) : suivre le commentaire placé au-dessus |

### Réseaux sociaux
TikTok est en place (https://www.tiktok.com/@stockam1.0), avec le logo en couleurs (`assets/img/tiktok.svg`) et l'invitation « Suivez-nous sur TikTok : nous y partageons régulièrement du contenu utile pour les commerçants » : bloc dans « Qui sommes-nous » (accueil), sur la page Contact et dans le pied de page. Facebook est retiré du pied de page pour le moment, à votre demande.

Pour ajouter Facebook plus tard : dans `index.html`, copiez la ligne TikTok du pied de page (bloc `social`), changez l'adresse, le texte et l'icône (`#facebook`, déjà présente dans `assets/img/icons.svg`), ajoutez l'adresse dans `sameAs` (JSON-LD, objet `Brand`), puis lancez `python3 outils/synchroniser.py`.

### Contenu
| Emplacement | Fichiers |
|---|---|
| Témoignages réels : photo de la boutique, citation exacte, nom du commerce, métier, ville, résultat chiffré | `index.html`, modèle `<template id="modele-avis">` ; retirer `hidden` de la section `#avis` |

### Mesure
| Emplacement | Fichier |
|---|---|
| Identifiant GA4 (`G-…`) | `assets/js/site.js` (`TRACKING.GA4_ID`) |
| Identifiant du pixel Meta | `assets/js/site.js` (`TRACKING.META_PIXEL_ID`) |
| Identifiant du pixel TikTok | `assets/js/site.js` (`TRACKING.TIKTOK_PIXEL_ID`) |

Après modification de `site.js`, passez de `?v=1` à `?v=2` dans `index.html`, puis synchronisez.

### Valeurs provisoires à confirmer (déjà en place)
- **Adresse d'inscription** : `https://app.stockam.app/?plan=business` et `?plan=pro`. Elles répondent, mais je ne sais pas si l'application lit le paramètre `plan`.
- Badge **« Recommandé »** sur Business, à la place de « Le plus populaire », qu'aucun chiffre ne permet d'affirmer.
- Affirmations reprises de l'ancien site, non vérifiables dans les captures :
  - changement de formule ou arrêt « depuis votre profil, sans engagement ni pénalité » ;
  - statistiques incluses dans Business ;
  - 3 utilisateurs avec Business ;
  - support prioritaire avec Pro ;
  - « nous répondons sous 30 jours » (page Confidentialité) ;
  - « aide à la mise en route sur WhatsApp », demandée dans le brief.

---

## 5. Décisions prises par défaut (questions restées sans réponse)

Pour les questions restées sans réponse, j'ai appliqué la règle « ne rien inventer, ne rien changer à l'offre » :

| Question | Choix appliqué |
|---|---|
| Tarifs | Offre en ligne reprise à l'identique (Business 5 900 F / 59 000 F par an, Pro 11 900 F / 119 000 F par an). Pas de Starter, pas de 4e offre. |
| Export PDF | Réservé à Pro, avec la mention « Formule Pro » partout où il est cité |
| Offre « Multi-boutiques » | Pas d'offre. Une phrase renvoie vers WhatsApp, sans rien promettre. |
| Mesure d'audience | Bandeau de consentement, outils désactivés tant que les identifiants sont vides |

---

## 6. Fonctions vues dans l'application, pas encore mises en avant

Je ne les ai pas ajoutées au site sans votre accord. Elles pourraient enrichir les pages :
- **Importer** des produits et **export Excel**, rapport PDF des produits, **rapport du mois en PDF** ;
- **Stock dépôt** séparé, avec transferts vers la boutique (marqué « Nouveau »), très utile pour la page « Dépôt » ;
- **Bons de monnaie** (à quoi servent-ils exactement ?) ;
- **Unités** par produit (pièce, mètre, paire) ;
- **Coût moyen** recalculé à chaque achat ;
- **Caisse et banque** séparées (dépôt et retrait bancaire) ;
- icône de partage d'une vente (WhatsApp ?), page **Aide**.

À confirmer : sont-elles disponibles dans les deux formules ?

---

## 7. Avant la mise en ligne

1. Plus aucun emplacement visible. RCCM (ML-BKO-01-2026-A-06086) et NIF (084154766B) sont en place sur toutes les pages et dans le JSON-LD.
2. Faire relire `confidentialite.html` et `conditions.html` par un juriste. Lui demander s'il faut nommer le prestataire de paiement et l'hébergeur de la base de données dans la Politique de confidentialité (ils y figurent comme « Prestataire de paiement en ligne » et « Hébergeur de la base de données »), et confirmer que vous ne recevez jamais les numéros de carte bancaire.
3. Vérifier les captures (vrais chiffres, voir la section 3).
4. Fusionner `refonte-site` dans `main`, puis pousser. Netlify déploiera.
5. Relancer Lighthouse sur https://stockam.app (mobile).
6. Déclarer `https://stockam.app/sitemap.xml` dans Google Search Console.
7. Rafraîchir l'aperçu de partage avec le débogueur de partage de Facebook (nouvelle image `og-image.jpg`).

## 8. Maintenance

- **En-tête, pied de page et `<head>` commun** : modifiez-les dans `index.html` uniquement, puis lancez `python3 outils/synchroniser.py`.
- **Cache** : après une modification de `site.css` ou de `site.js`, incrémentez le `?v=` correspondant dans `index.html` (actuellement `site.css?v=13` et `site.js?v=1`), puis synchronisez. Pour une image ou une police, changez son nom.
- **Numéro WhatsApp** (+223 79 74 08 16, confirmé) : pour le changer, remplacez `22379740816` et `79 74 08 16` dans tous les fichiers HTML et dans le JSON-LD.
- **Typographie** : les espaces insécables avant `: ? ! ;` sont déjà en place. Respectez-les en ajoutant du texte.

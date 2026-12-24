# My Shake

Site statique (HTML, CSS, JavaScript, sans framework) : cookies, glace, commande par WhatsApp.
Déployé automatiquement sur Vercel à chaque `git push`.

## Structure

```
index.html          page unique (la structure)
css/style.css       tout le design (couleurs en haut du fichier, variables :root)
js/data.js          LES DONNÉES : produits, prix, photos, offres, textes FR/EN, adresse, téléphone
js/app.js           la logique (carrousel, panier, langue) : on n'y touche pas pour le contenu
assets/img/         photos et logo
assets/video/       vidéo de la formule spéciale
```

## Ajouter la photo d'un produit

1. Photo carrée, environ 800 x 800 px, moins de 150 Ko, dans `assets/img/` (ex. `kinder.jpg`).
2. Dans `js/data.js`, enlève les `//` devant le bloc du produit (section « SANS PHOTO »).
3. `git add . && git commit -m "Ajout Kinder" && git push`

Le produit apparaît dans le carrousel et dans le menu.

## Créer une offre spéciale

Dans `js/data.js`, tableau `OFFERS` : enlève les `//` du bloc d'exemple (Box 6 cookies, 110 dh), modifie les textes.
La section « Offres » est cachée tant que le tableau est vide.

## Autres modifications

- Prix : change `price` dans `js/data.js`.
- Horaires : remplis `BUSINESS.hours` dans `js/data.js`.
- Numéro WhatsApp : `BUSINESS.phone` (format 212XXXXXXXXX).
- Couleur principale : `--green` en haut de `css/style.css`.

## Deux types de clients

- Lien normal : site complet avec panier et commande WhatsApp.
- Lien terminé par `#surplace` (ex. `https://ton-site.vercel.app/#surplace`) : menu seul, sans panier ni vidéo.
  C'est ce lien qu'on met dans le QR code des tables.

## Tester en local

```bash
python3 -m http.server 8000     # puis ouvrir http://localhost:8000
```

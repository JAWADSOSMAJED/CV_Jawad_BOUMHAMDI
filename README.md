# Site CV — Jawad Boumhamdi

Site vitrine statique (HTML / CSS / JavaScript) reprenant le contenu du CV : BTP, électricité & plomberie, conduite d'engins, informatique et gestion.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Structure et contenu de la page |
| `styles.css` | Mise en forme, responsive, animations |
| `script.js` | Menu mobile, apparitions au scroll, barres de langues |
| `photo.jpg` | Portrait (utilisé dans l'en-tête) |
| `CV_Jawad_BOUMHAMDI.pdf` | CV PDF téléchargeable depuis le site |

## Ouvrir le site

Double-cliquer sur `index.html` (aucune installation nécessaire).

Pour un rendu optimal, servir le dossier avec un petit serveur local :

```powershell
cd "C:\Users\SOSMAJED\Desktop\site-cv-jawad"
python -m http.server 8000
```

Puis ouvrir http://localhost:8000

## Mettre en ligne (gratuit)

- **GitHub Pages** : pousser le dossier dans un dépôt, puis activer Pages (branche `main`, racine).
- **Netlify / Vercel** : glisser-déposer le dossier du site.

## Modifier

- Textes et sections : `index.html`
- Couleurs : variables `--navy`, `--blue`, etc. en haut de `styles.css`
- Coordonnées : section `#contact` dans `index.html` (téléphone, e-mail, adresse)

## Points techniques

- Design responsive (ordinateur, tablette, mobile).
- Navigation fixe, menu mobile, défilement doux.
- Animations d'apparition désactivées automatiquement si l'utilisateur préfère réduire les animations.
- Photo et PDF locaux : le site fonctionne hors connexion (la police Inter est chargée depuis Google Fonts, avec repli système).

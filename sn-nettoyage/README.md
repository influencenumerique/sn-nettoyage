# S.N NETTOYAGE - Site Vitrine One-Page

Site vitrine professionnel pour l'entreprise de nettoyage S.N NETTOYAGE basée à L'Haÿ-les-Roses.

## 📋 Description

Page vitrine one-page en HTML5 + CSS pur, sans framework ni JavaScript, présentant les services de nettoyage professionnel de S.N NETTOYAGE, spécialisée en nettoyage de canapés, tapis et matelas.

## 🎯 Sections du site

1. **Hero** - Présentation principale avec logo et slogan "A votre service"
2. **Nos prestations** - 8 services (Entretien immeubles, Sortie des poubelles, Parking, Débarras, Remise en état, Vitres, Shampooing moquettes, Bureaux)
3. **Textiles** - Section spéciale canapés/tapis/matelas avec galerie avant/après
4. **Pourquoi nous choisir** - 4 points de réassurance
5. **Contact** - Coordonnées et formulaire de devis
6. **Footer** - Informations légales et localisation

## 🚀 Utilisation

### Ouverture directe
Double-cliquez simplement sur `index.html` pour ouvrir le site dans votre navigateur.

### Avec serveur local (recommandé)
```bash
# Python 3
cd sn-nettoyage
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# PHP
php -S localhost:8000
```

Puis ouvrez `http://localhost:8000` dans votre navigateur.

## 📁 Structure du projet

```
sn-nettoyage/
├── index.html      # Page HTML unique
├── style.css       # Feuille de styles
├── images/         # Dossier pour vos images
└── README.md       # Documentation
```

## 🎨 Design

- **Couleurs principales** : Bleu (#0052A3), Blanc, Jaune/Or (accents)
- **Typographie** : Polices système (system-ui, -apple-system, Segoe UI)
- **Responsive** : Mobile-first, adapté à tous les écrans
- **Éléments décoratifs** : Étincelles jaunes en losange avec animation
- **Aucun framework** : HTML5 et CSS3 pur

## 📞 Coordonnées

- **Téléphone** : [06 44 77 14 44](tel:0644771444)
- **Email principal** : s.n.nettoyage94500@gmail.com
- **Email alternatif** : samba.ndiaye13@yahoo.com
- **Localisation** : L'Haÿ-les-Roses, Île-de-France

## ✏️ Personnalisation

### Ajouter vos images

#### 1. Image Hero (bannière principale)
Dans `index.html`, ligne 32, remplacez :
```html
<div class="hero-image">
    <!-- Placeholder pour image à ajouter -->
</div>
```
Par :
```html
<div class="hero-image">
    <img src="images/votre-image-hero.jpg" alt="Nettoyage professionnel" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">
</div>
```

#### 2. Galerie Avant/Après
Dans `index.html`, lignes 128-136, remplacez les placeholders par :
```html
<div class="gallery-item">
    <img src="images/avant-apres-1.jpg" alt="Avant/Après 1" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">
</div>
```

### Modifier les couleurs

Dans `style.css`, modifiez les couleurs :
```css
/* Bleu principal - ligne 394 */
background: #0052A3;  /* Changer cette valeur */

/* Jaune/or - ligne 68 */
background: linear-gradient(135deg, #FFD700, #FFA500);
```

### Modifier le texte

Éditez directement `index.html` pour changer les textes, titres et descriptions de services.

## 🌐 Déploiement

### Netlify (gratuit, recommandé)
1. Créez un compte sur [netlify.com](https://netlify.com)
2. Glissez-déposez le dossier `sn-nettoyage`
3. Votre site est en ligne !

### GitHub Pages (gratuit)
1. Créez un repo GitHub
2. Uploadez les fichiers
3. Activez GitHub Pages dans Settings
4. Site disponible à `https://username.github.io/repo-name`

### Vercel (gratuit)
1. Compte sur [vercel.com](https://vercel.com)
2. Importez le projet
3. Déployez

### Hébergement classique
Uploadez simplement `index.html`, `style.css` et le dossier `images/` via FTP sur votre hébergeur.

## 📧 Rendre le formulaire fonctionnel

Le formulaire est actuellement non fonctionnel (HTML pur). Pour le rendre opérationnel :

### Option 1 : FormSpree (gratuit)
1. Créez un compte sur [formspree.io](https://formspree.io)
2. Dans `index.html` ligne 205, ajoutez :
```html
<form class="contact-form" action="https://formspree.io/f/VOTRE_ID" method="POST">
```

### Option 2 : EmailJS (gratuit)
Ajoutez le script EmailJS et configurez l'envoi d'emails sans backend.

### Option 3 : Backend PHP
Créez un fichier `contact.php` pour traiter les données du formulaire.

## 🔧 Technologies

- **HTML5** - Structure sémantique
- **CSS3** - Animations, Grid, Flexbox
- **Aucun JavaScript** - Site 100% statique
- **Responsive** - Mobile, tablette, desktop

## ✅ Checklist avant mise en ligne

- [ ] Remplacer les images placeholder par vos vraies photos
- [ ] Vérifier tous les textes et descriptions
- [ ] Tester sur mobile, tablette et desktop
- [ ] Configurer le formulaire de contact
- [ ] Ajouter Google Analytics (optionnel)
- [ ] Optimiser les images (compression)
- [ ] Tester les liens tel: et mailto:

## 📊 Performance

- ⚡ Chargement ultra-rapide (pas de JS, CSS minimal)
- 📱 100% responsive
- ♿ Accessible (HTML sémantique)
- 🔍 SEO-friendly (structure claire, meta tags)

## 📝 Notes techniques

- **Icône de rouleau** : Créée en CSS pur (`.logo-icon`)
- **Étincelles animées** : Losanges jaunes en CSS avec animation `@keyframes float`
- **Formulaire** : HTML5 avec validation native (attribut `required`)
- **Liens cliquables** : `tel:` pour téléphone, `mailto:` pour emails

## 🎓 Support

Pour modifier le site, consultez :
- [Documentation HTML](https://developer.mozilla.org/fr/docs/Web/HTML)
- [Documentation CSS](https://developer.mozilla.org/fr/docs/Web/CSS)

---

**Entreprise** : S.N NETTOYAGE
**Localisation** : L'Haÿ-les-Roses, Île-de-France
**Version** : 1.0.0
**Créé** : Janvier 2026

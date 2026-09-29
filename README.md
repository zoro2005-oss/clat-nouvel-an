# Éclat Nouvel An

Tu es un développeur front-end senior et designer UI/UX. Crée un site sélection "Nouvel An" sur UNE SEULE PAGE, complet, prêt à lancer, avec un rendu premium, très coloré et très animé. Le site sélectionne et compare des produits, mais ne vend rien : le bouton d'achat envoie vers Amazon.fr.

## Concept (même scénario que le site TriClair)
- Nom du site : "Nouvel Éclat" (tu peux proposer mieux)
- Positionnement : "Huit essentiels pour réussir le 31, zéro fausse urgence"
- Le site sélectionne et compare, Amazon vend et encaisse. Aucun paiement, aucune donnée bancaire, aucun formulaire personnel sur le site.
- Langue : français. Ton : festif mais rassurant, "Achetez avec méthode, pas sous pression".

## Stack
- React + Vite + Tailwind CSS
- GSAP + ScrollTrigger pour les animations d'interface et de scroll
- three.js pour l'effet 3D du hero
- Aucun backend. Panier en état React (+ localStorage avec try/catch)
- Déployable sur Vercel

## Design : très coloré (obligatoire)
- Fond sombre bleu nuit (#070714) pour que les couleurs ressortent, avec des sections alternées en dégradés colorés
- Palette multicolore vive :
  - Fuchsia #ff2e93
  - Violet #7c3aed
  - Bleu électrique #3b82f6
  - Cyan #22d3ee
  - Vert lime #a3e635
  - Orange #ff7a1a
  - Rouge corail #ff4d4d
- Chaque univers a SA couleur dominante : Décoration = fuchsia, Soirée & tenues = violet, Cadeaux = orange, Table & boissons = cyan/vert
- Dégradés multicolores animés sur les titres importants, les boutons principaux et le hero (gradient qui bouge lentement)
- Cartes produits avec bordure et lueur (glow) de la couleur de leur univers
- Blobs de couleur flous qui flottent en arrière-plan (animés avec GSAP)
- Aucune couleur or, jaune ou champagne nulle part
- Toutes les couleurs définies comme variables CSS / tokens Tailwind pour changer la palette en un seul endroit
- Titres serif ou display expressifs, texte sans-serif propre, mobile-first
- Boutons magnétiques, curseur personnalisé sur desktop, hover doux partout
- Contrastes de texte suffisants (lisibilité avant tout)

## Structure : une seule page avec ancres
1. Hero : accroche ("Fais du 31 une nuit inoubliable"), compte à rebours en temps réel jusqu'au 31 décembre à minuit, 2 boutons (Découvrir la sélection / Comment nous choisissons), scène three.js, compteurs (8 essentiels, 4 univers, 0 fausse urgence)
2. Marquee multicolore défilant entre sections (Déco brillante • Soirée • Cadeaux • Table & boissons)
3. Univers (4 cartes colorées cliquables qui filtrent la sélection) : Décoration, Soirée & tenues, Cadeaux, Table & boissons
4. Sélection de produits : 8 produits, recherche, filtres par univers, bouton "Ajouter au panier" et bouton "Comparer"
5. Sélection phare : un pack "Soirée du 31" mis en avant (3 produits réunis en un clic)
6. Comparateur : jusqu'à 3 produits côte à côte (tiroir ou modale animée), caractéristiques alignées
7. Guide d'achat en 3 étapes : Partez de l'usage / Comparez les points forts / Vérifiez sur Amazon
8. Transparence : "Vous décidez ici. Vous achetez sur Amazon."
9. FAQ en accordéon animé (les prix sont-ils affichés ? les liens sont-ils affiliés ? puis-je comparer ? mes données sont-elles collectées ?)
10. Footer : "Site indépendant. Amazon et les marques citées appartiennent à leurs propriétaires respectifs."
11. Panier en tiroir latéral (mini-panier)

## Panier vers Amazon (important)
- Chaque produit a un champ `asin` et un champ `amazonSearch` dans le fichier de données.
- "Ajouter au panier" ajoute le produit au mini-panier du site (quantité modifiable, suppression, badge compteur animé, confettis GSAP multicolores).
- Le bouton "Commander sur Amazon" du panier ouvre dans un nouvel onglet (target="_blank", rel="noopener noreferrer") :
  https://www.amazon.fr/gp/aws/cart/add.html?ASIN.1=XXXX&Quantity.1=1&ASIN.2=YYYY&Quantity.2=2
  (une paire ASIN.n/Quantity.n par produit du panier)
- Si un produit n'a pas d'ASIN, utilise un lien de recherche : https://www.amazon.fr/s?k=mots+cles
- Sous le bouton, une mention claire : "Vous serez redirigé vers Amazon.fr. Prix, vendeur et livraison sont à vérifier sur Amazon avant l'achat."
- Pas de prix affichés sur le site (ils changent souvent).
- Prévois une constante AFFILIATE_TAG vide en haut du code. Si elle est remplie, ajoute &tag=... aux liens, et affiche alors la mention "En tant que Partenaire Amazon, je réalise un bénéfice sur les achats remplissant les conditions requises."

## Images (via liens vers des sites d'images)
- N'utilise PAS d'images générées ni de fichiers locaux. Toutes les images viennent de liens directs vers des sites d'images gratuits : Unsplash (https://images.unsplash.com/photo-XXXX?auto=format&fit=crop&w=1200&q=80), Pexels (https://images.pexels.com/photos/ID/pexels-photo-ID.jpeg?auto=compress&cs=tinysrgb&w=1200) ou Pixabay.
- N'utilise que des liens réels dont tu es sûr qu'ils existent. N'invente jamais d'identifiants d'images.
- Regroupe TOUS les liens dans un seul fichier src/data/images.js (un objet par usage : hero, univers, produits, phare, og) pour que je puisse remplacer un lien facilement.
- Pour les produits, choisis des photos génériques de la catégorie (ex: guirlande lumineuse, coupes de boisson, boîte cadeau). Ne copie pas les images des fiches Amazon.
- Crée un composant <SmartImage> : lazy loading, effet blur-up, ratio fixe (pas de saut de mise en page), image de secours (dégradé coloré avec icône) si le lien est cassé, texte alt en français.
- Ajoute des balises preconnect vers les domaines d'images utilisés.
- Ajoute un petit texte de crédit photos dans le footer (Photos : Unsplash / Pexels).

## Animations (obligatoires)
- three.js : feux d'artifice en particules multicolores (fuchsia, violet, cyan, orange, lime) OU boules à facettes colorées flottantes dans le hero, réactifs à la souris, version allégée sur mobile, pause quand le hero n'est plus visible
- GSAP : preloader avec compte à rebours, texte du titre qui se révèle mot par mot, sections qui apparaissent au scroll (ScrollTrigger), parallaxe des images, cartes produits en cascade, compteurs qui défilent, marquee infini, blobs de couleur flottants
- Confettis GSAP multicolores à l'ajout au panier et à l'ouverture du tiroir
- Scroll fluide entre les ancres
- Respect de prefers-reduced-motion (animations réduites)
- Nettoyage propre : gsap.context() et useEffect cleanup, dispose() des objets three.js

## SEO et partage (à ne pas oublier)
- Les noms, descriptions et caractéristiques des produits doivent être présents dans le HTML rendu (pas uniquement injectés tardivement), pour que Google et les aperçus les voient
- title, meta description, canonical, lang="fr", theme-color
- Balises Open Graph et Twitter complètes AVEC og:image (utilise le lien de l'image du hero)
- Favicon (emoji ou SVG inline)
- Données structurées JSON-LD de type ItemList pour la sélection
- Accessibilité de base : contrastes, focus visible, alt, navigation clavier sur le tiroir et l'accordéon

## Données
- 8 produits réalistes répartis dans les 4 univers, fichier src/data/products.js avec : id, nom, univers, couleur de l'univers, description courte, 3 points forts, caractéristiques comparables (mêmes clés pour tous), asin, amazonSearch, image (clé vers images.js)

## Structure du code
/src/components, /src/data (products.js, images.js), /src/hooks, /src/lib (amazon.js pour les liens, animations.js)

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/55b24b5a-b8c7-4ed5-b662-ab060926afb3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

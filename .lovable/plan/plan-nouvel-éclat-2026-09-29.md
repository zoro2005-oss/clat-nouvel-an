# Plan — Nouvel Éclat

## Expérience
- Remplacer la page vide par une sélection éditoriale française en une seule page, avec navigation par ancres, compte à rebours, 4 univers et 8 produits.
- Construire une direction premium « nuit électrique » : fond bleu nuit, typographies éditoriales, palette multicolore sans or ni jaune, dégradés animés, lueurs par univers et images distantes centralisées.
- Préserver une lecture claire sur mobile et desktop, avec navigation clavier, focus visibles et mode animations réduites.

## Fonctionnalités
- Ajouter recherche et filtres, panier local persistant, quantités, suppression, pack de 3 produits et redirection Amazon conforme selon les ASIN disponibles.
- Ajouter un comparateur animé limité à 3 produits avec caractéristiques alignées.
- Ajouter le guide, la transparence, la FAQ accordéon, les mentions d’affiliation conditionnelles et le footer avec crédits photos.

## Mouvement et médias
- Créer une scène Three.js de feux d’artifice réactifs dans l’en-tête, allégée sur mobile, suspendue hors écran et entièrement nettoyée.
- Orchestrer le préchargement, les révélations, le défilement, les compteurs, les cartes, le parallaxe et les confettis avec GSAP/ScrollTrigger.
- Créer SmartImage avec chargement progressif, ratio stable et solution de secours colorée.

## Structure technique
- Centraliser produits, images et liens Amazon dans `src/data` et `src/lib`, puis découper l’interface dans `src/components`.
- Installer GSAP et Three.js, conserver l’état uniquement côté navigateur et protéger l’accès à localStorage.
- Définir toutes les couleurs comme variables sémantiques dans la feuille globale et charger les polices depuis l’en-tête du document.

## Référencement et validation
- Ajouter les métadonnées françaises complètes, l’image sociale absolue, le canonical, le favicon et le JSON-LD ItemList.
- Vérifier la compilation, les erreurs d’exécution et le rendu réel sur grand écran et mobile, y compris panier, comparateur, filtres et accordéon.

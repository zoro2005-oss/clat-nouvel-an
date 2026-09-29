import { images } from "./images";

export const universes = [
  { id: "decoration", name: "Décoration", short: "Lumière et mise en scène", image: images.universes.decoration, color: "fuchsia" },
  { id: "soiree", name: "Soirée & tenues", short: "Son et détails qui rassemblent", image: images.universes.soiree, color: "violet" },
  { id: "cadeaux", name: "Cadeaux", short: "Attentions faciles à offrir", image: images.universes.cadeaux, color: "orange" },
  { id: "table", name: "Table & boissons", short: "Service simple, effet immédiat", image: images.universes.table, color: "cyan" },
];

export const products = [
  { id: "guirlande-led", name: "Rideau lumineux LED", universe: "decoration", color: "fuchsia", description: "Un fond lumineux généreux pour transformer un mur en décor de fête.", highlights: ["8 modes lumineux", "Télécommande incluse", "Installation légère"], specs: { Usage: "Intérieur", Alimentation: "USB", Réutilisable: "Oui" }, asin: "B0B9S63QKF", amazonSearch: "rideau lumineux led fete", image: images.products.guirlande },
  { id: "projecteur", name: "Projecteur d'ambiance", universe: "decoration", color: "fuchsia", description: "Des vagues colorées et un rythme musical sans montage compliqué.", highlights: ["Réagit à la musique", "Couleurs réglables", "Format compact"], specs: { Usage: "Intérieur", Alimentation: "Secteur", Réutilisable: "Oui" }, asin: "", amazonSearch: "projecteur ambiance soiree musique", image: images.products.projecteur },
  { id: "enceinte", name: "Enceinte Bluetooth nomade", universe: "soiree", color: "violet", description: "Une enceinte compacte pour garder la playlist au centre de la soirée.", highlights: ["Connexion Bluetooth", "Format transportable", "Commandes accessibles"], specs: { Usage: "Intérieur / extérieur", Alimentation: "Batterie", Réutilisable: "Oui" }, asin: "B0BTYB3S4M", amazonSearch: "enceinte bluetooth portable", image: images.products.enceinte },
  { id: "photobooth", name: "Kit photobooth coloré", universe: "soiree", color: "violet", description: "Des accessoires simples pour déclencher les photos sans forcer l'animation.", highlights: ["Nombreux accessoires", "Montage rapide", "Pour petits groupes"], specs: { Usage: "Photos", Alimentation: "Aucune", Réutilisable: "Partiel" }, asin: "", amazonSearch: "kit photobooth nouvel an", image: images.products.accessoires },
  { id: "coffret", name: "Coffret cadeau bien-être", universe: "cadeaux", color: "orange", description: "Une attention prête à offrir quand le temps manque, sans cadeau impersonnel.", highlights: ["Présentation soignée", "Plusieurs essentiels", "Prêt à offrir"], specs: { Usage: "Cadeau", Alimentation: "Aucune", Réutilisable: "Oui" }, asin: "", amazonSearch: "coffret cadeau bien etre", image: images.products.coffret },
  { id: "jeu", name: "Jeu d'ambiance express", universe: "cadeaux", color: "orange", description: "Des parties courtes pour relancer la soirée entre deux temps forts.", highlights: ["Règles rapides", "Format compact", "Dès 4 joueurs"], specs: { Usage: "Groupe", Alimentation: "Aucune", Réutilisable: "Oui" }, asin: "B07R8XXK2V", amazonSearch: "jeu ambiance adulte", image: images.products.jeu },
  { id: "coupes", name: "Set de coupes réutilisables", universe: "table", color: "cyan", description: "Une silhouette élégante et légère, pensée pour une grande tablée.", highlights: ["Incassables", "Lot pratique", "Lavables"], specs: { Usage: "Boissons", Alimentation: "Aucune", Réutilisable: "Oui" }, asin: "", amazonSearch: "coupes champagne reutilisables transparentes", image: images.products.coupes },
  { id: "shaker", name: "Shaker cocktail complet", universe: "table", color: "cyan", description: "Les outils essentiels pour préparer quelques classiques sans improviser le matériel.", highlights: ["Accessoires inclus", "Acier inoxydable", "Entretien facile"], specs: { Usage: "Cocktails", Alimentation: "Aucune", Réutilisable: "Oui" }, asin: "B08K8Z4Q4C", amazonSearch: "shaker cocktail kit complet", image: images.products.shaker },
];

export const featuredIds = ["guirlande-led", "enceinte", "coupes"];

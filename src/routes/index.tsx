import { createFileRoute } from "@tanstack/react-router";
import { NouvelEclatPage } from "@/components/NouvelEclatPage";
import { images } from "@/data/images";
import { products } from "@/data/products";

export const Route = createFileRoute("/")({
  component: NouvelEclatPage,
  head: () => ({
    meta: [
      { title: "Nouvel Éclat — 8 essentiels pour réussir le 31" },
      { name: "description", content: "Une sélection indépendante et colorée de huit essentiels pour réussir le réveillon, comparer sereinement et acheter sur Amazon.fr." },
      { property: "og:title", content: "Nouvel Éclat — Faites du 31 une nuit inoubliable" },
      { property: "og:description", content: "Huit essentiels, quatre univers et zéro fausse urgence pour préparer votre réveillon." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: images.og },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Nouvel Éclat — Faites du 31 une nuit inoubliable" },
      { name: "twitter:description", content: "Huit essentiels, quatre univers et zéro fausse urgence pour préparer votre réveillon." },
      { name: "twitter:image", content: images.og },
      { name: "theme-color", content: "#070714" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", name: "Sélection Nouvel Éclat", numberOfItems: products.length, itemListElement: products.map((product, index) => ({ "@type": "ListItem", position: index + 1, name: product.name, description: product.description })) }) }],
  }),
});

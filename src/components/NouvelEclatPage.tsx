import { Check, ChevronDown, GitCompareArrows, Menu, Minus, Plus, Search, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { Button } from "@/components/ui/ActionButton";
import { FireworksHero } from "@/components/FireworksHero";
import { SmartImage } from "@/components/SmartImage";
import { featuredIds, products, universes } from "@/data/products";
import { images } from "@/data/images";
import { AFFILIATE_TAG, cartAmazonUrl, productAmazonUrl } from "@/lib/amazon";
import { confettiColors, prefersReducedMotion } from "@/lib/animations";
import type { Product } from "@/data/products";

const universeLabels = Object.fromEntries(universes.map((item) => [item.id, item.name]));
const faqs = [
  ["Les prix sont-ils affichés ?", "Non. Ils changent régulièrement : nous vous invitons à vérifier le prix, le vendeur et la livraison directement sur Amazon.fr."],
  ["Les liens sont-ils affiliés ?", AFFILIATE_TAG ? "Oui. En tant que Partenaire Amazon, je réalise un bénéfice sur les achats remplissant les conditions requises." : "Non, les liens ne comportent actuellement aucun identifiant d'affiliation."],
  ["Puis-je comparer plusieurs produits ?", "Oui. Ajoutez jusqu'à trois produits au comparateur pour lire leurs caractéristiques sur une même ligne."],
  ["Mes données sont-elles collectées ?", "Non. Aucun compte, paiement ou formulaire personnel n'est proposé. Votre mini-panier reste uniquement dans votre navigateur."],
];

function useCountdown() {
  const calculate = () => {
    const now = new Date();
    let target = new Date(now.getFullYear(), 11, 31, 24, 0, 0);
    if (now >= target) target = new Date(now.getFullYear() + 1, 11, 31, 24, 0, 0);
    const diff = Math.max(0, target.getTime() - now.getTime());
    return { days: Math.floor(diff / 86400000), hours: Math.floor(diff / 3600000) % 24, minutes: Math.floor(diff / 60000) % 60, seconds: Math.floor(diff / 1000) % 60 };
  };
  const [time, setTime] = useState(calculate);
  useEffect(() => { const timer = window.setInterval(() => setTime(calculate()), 1000); return () => window.clearInterval(timer); }, []);
  return time;
}

function launchConfetti(origin?: HTMLElement | null) {
  if (prefersReducedMotion()) return;
  void import("gsap").then(({ gsap }) => {
    const rect = origin?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 90;
    const y = rect ? rect.top + rect.height / 2 : 90;
    for (let i = 0; i < 16; i++) {
      const bit = document.createElement("i");
      bit.className = "confetti-bit";
      bit.style.background = confettiColors[i % confettiColors.length] ?? "var(--fuchsia)";
      document.body.appendChild(bit);
      gsap.set(bit, { x, y, rotation: Math.random() * 180 });
      gsap.to(bit, { x: x + (Math.random() - .5) * 230, y: y + 90 + Math.random() * 180, rotation: Math.random() * 720, opacity: 0, duration: .8 + Math.random() * .6, ease: "power2.out", onComplete: () => bit.remove() });
    }
  });
}

export function NouvelEclatPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [compare, setCompare] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [ready, setReady] = useState(false);
  const countdown = useCountdown();

  useEffect(() => {
    try { const saved = window.localStorage.getItem("nouvel-eclat-cart"); if (saved) setCart(JSON.parse(saved)); } catch { /* storage can be unavailable */ }
    const timer = window.setTimeout(() => setReady(true), prefersReducedMotion() ? 50 : 1300);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => { try { window.localStorage.setItem("nouvel-eclat-cart", JSON.stringify(cart)); } catch { /* storage can be unavailable */ } }, [cart]);
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    let cleanup = () => {};
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.from(".hero-word", { yPercent: 110, opacity: 0, stagger: .1, duration: .85, ease: "power3.out", delay: 1.05 });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => gsap.from(element, { y: 42, opacity: 0, duration: .8, scrollTrigger: { trigger: element, start: "top 87%" } }));
        gsap.from(".product-card", { y: 50, opacity: 0, stagger: .08, duration: .65, scrollTrigger: { trigger: ".products-grid", start: "top 82%" } });
        gsap.to(".blob", { x: "random(-45,45)", y: "random(-35,35)", duration: "random(5,9)", repeat: -1, yoyo: true, ease: "sine.inOut", stagger: .5 });
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => gsap.to(element, { yPercent: 8, ease: "none", scrollTrigger: { trigger: element, scrub: true } }));
      }, root);
      cleanup = () => { context.revert(); ScrollTrigger.getAll().forEach((trigger) => trigger.kill()); };
    });
    return () => cleanup();
  }, []);

  const visibleProducts = useMemo(() => products.filter((product) => (filter === "all" || product.universe === filter) && `${product.name} ${product.description}`.toLowerCase().includes(query.toLowerCase())), [filter, query]);
  const cartItems = Object.entries(cart)
    .map(([id, quantity]) => ({ product: products.find((item) => item.id === id), quantity }))
    .filter((item): item is { product: Product; quantity: number } => item.product !== undefined);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const compareProducts = compare
    .map((id) => products.find((item) => item.id === id))
    .filter((product): product is Product => product !== undefined);
  const addProduct = (id: string, source?: HTMLElement | null) => { setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 })); launchConfetti(source); };
  const addPack = (source?: HTMLElement | null) => { setCart((current) => featuredIds.reduce((next, id) => ({ ...next, [id]: (next[id] ?? 0) + 1 }), current)); setCartOpen(true); launchConfetti(source); };
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" }); setMenuOpen(false); };

  return <div ref={rootRef} className="site-shell">
    <div className={`preloader ${ready ? "is-ready" : ""}`} aria-hidden="true"><div className="preloader__mark">NÉ</div><p>La nuit se prépare</p><div className="preloader__line" /></div>
    <a href="#selection" className="skip-link">Aller à la sélection</a>
    <header className="topbar">
      <a href="#top" className="brand" aria-label="Nouvel Éclat, accueil"><span>NOUVEL</span><strong>ÉCLAT</strong></a>
      <nav className={menuOpen ? "nav is-open" : "nav"} aria-label="Navigation principale">
        <a href="#univers" onClick={() => setMenuOpen(false)}>Univers</a><a href="#selection" onClick={() => setMenuOpen(false)}>Sélection</a><a href="#methode" onClick={() => setMenuOpen(false)}>Notre méthode</a><a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
      </nav>
      <div className="topbar__actions">
        <Button variant="icon" aria-label="Ouvrir le comparateur" onClick={() => setCompareOpen(true)}><GitCompareArrows /><span className="count-badge">{compare.length}</span></Button>
        <Button variant="icon" aria-label={`Ouvrir le panier, ${itemCount} article${itemCount > 1 ? "s" : ""}`} onClick={(event) => { setCartOpen(true); launchConfetti(event.currentTarget); }}><ShoppingBag /><span className="count-badge">{itemCount}</span></Button>
        <Button variant="icon" className="menu-button" aria-label="Ouvrir le menu" onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
    </header>

    <main>
      <section id="top" className="hero">
        <SmartImage src={images.hero} alt="Confettis colorés lors d'une soirée du Nouvel An" className="hero__photo" priority />
        <div className="hero__veil" /><FireworksHero />
        <div className="blob blob--one" /><div className="blob blob--two" />
        <div className="hero__content">
          <p className="eyebrow"><Sparkles /> Sélection indépendante · Édition 31 décembre</p>
          <h1>{["Fais", "du 31", "une nuit", "inoubliable"].map((word) => <span className="hero-line" key={word}><span className="hero-word">{word}</span></span>)}</h1>
          <p className="hero__intro">Huit essentiels bien choisis. Aucun prix artificiellement barré, aucun chrono de vente. <strong>Achetez avec méthode, pas sous pression.</strong></p>
          <div className="hero__buttons"><Button onClick={() => scrollTo("selection")}>Découvrir la sélection <span aria-hidden="true">↘</span></Button><Button variant="outline" onClick={() => scrollTo("methode")}>Comment nous choisissons</Button></div>
          <ClientOnly fallback={<div className="countdown" aria-hidden="true">{["jours", "heures", "min", "sec"].map((label) => <div key={label}><strong>--</strong><span>{label}</span></div>)}</div>}>
            <div className="countdown" aria-label="Compte à rebours jusqu'au prochain Nouvel An">
              {Object.entries(countdown).map(([label, value]) => <div key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{{ days: "jours", hours: "heures", minutes: "min", seconds: "sec" }[label]}</span></div>)}
            </div>
          </ClientOnly>
        </div>
        <div className="hero__stats"><div><strong>08</strong><span>essentiels</span></div><div><strong>04</strong><span>univers</span></div><div><strong>0</strong><span>fausse urgence</span></div></div>
      </section>

      <div className="marquee" aria-hidden="true"><div>{Array.from({ length: 3 }).map((_, i) => <span key={i}>DÉCO BRILLANTE <i>✦</i> SOIRÉE <i>✦</i> CADEAUX <i>✦</i> TABLE & BOISSONS <i>✦</i> </span>)}</div></div>

      <section id="univers" className="section universes-section">
        <div className="section-heading" data-reveal><div><p className="eyebrow">Choisir par ambiance</p><h2>Quatre univers.<br /><em>Une même nuit.</em></h2></div><p>Commencez par ce qui compte vraiment pour votre soirée. Chaque sélection privilégie l'usage, la simplicité et la réutilisation.</p></div>
        <div className="universe-grid">
          {universes.map((universe, index) => <button key={universe.id} className={`universe-card theme-${universe.color}`} onClick={() => { setFilter(universe.id); scrollTo("selection"); }} data-reveal>
            <SmartImage src={universe.image} alt={`${universe.name} pour le réveillon`} /><span className="universe-card__shade" /><span className="universe-card__number">0{index + 1}</span><span className="universe-card__content"><strong>{universe.name}</strong><small>{universe.short}</small><i>Explorer ↗</i></span>
          </button>)}
        </div>
      </section>

      <section id="selection" className="section selection-section">
        <div className="section-heading" data-reveal><div><p className="eyebrow">Notre sélection 2026</p><h2>Le bon produit,<br /><em>pour la bonne raison.</em></h2></div><p>Pas de classement trompeur : huit idées réalistes, comparables et choisies pour leur utilité le soir du 31.</p></div>
        <div className="filters" data-reveal>
          <label className="search"><Search aria-hidden="true" /><span className="sr-only">Rechercher un produit</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un essentiel…" /></label>
          <div className="filter-pills" aria-label="Filtrer par univers">{[{ id: "all", name: "Tout voir" }, ...universes].map((item) => <Button key={item.id} variant="ghost" className={filter === item.id ? "is-active" : ""} onClick={() => setFilter(item.id)}>{item.name}</Button>)}</div>
        </div>
        <div className="products-grid">
          {visibleProducts.map((product, index) => <article key={product.id} className={`product-card theme-${product.color}`}>
            <div className="product-card__media"><SmartImage src={product.image} alt={product.name} /><span className="product-card__index">0{index + 1}</span><span className="product-card__tag">{universeLabels[product.universe]}</span></div>
            <div className="product-card__body"><h3>{product.name}</h3><p>{product.description}</p><ul>{product.highlights.map((point) => <li key={point}><Check />{point}</li>)}</ul><div className="product-card__actions"><Button onClick={(event) => addProduct(product.id, event.currentTarget)}><Plus /> Ajouter</Button><Button variant="outline" aria-pressed={compare.includes(product.id)} onClick={() => setCompare((current) => current.includes(product.id) ? current.filter((id) => id !== product.id) : current.length < 3 ? [...current, product.id] : current)}><GitCompareArrows /> {compare.includes(product.id) ? "Retirer" : "Comparer"}</Button></div><a className="amazon-link" href={productAmazonUrl(product)} target="_blank" rel="noopener noreferrer">Voir directement sur Amazon.fr ↗</a></div>
          </article>)}
        </div>
        {!visibleProducts.length && <p className="empty-state">Aucun essentiel ne correspond à cette recherche.</p>}
      </section>

      <section className="featured section" data-reveal>
        <div className="featured__media"><SmartImage src={images.featured} alt="Groupe d'amis célébrant le réveillon" /><div className="featured__sticker"><span>3</span> essentiels<br />en un geste</div></div>
        <div className="featured__copy"><p className="eyebrow">La sélection phare</p><h2>Pack<br /><em>Soirée du 31</em></h2><p>Le décor, le son et le service : une base cohérente pour recevoir sans multiplier les achats inutiles.</p><ol>{featuredIds.map((id, index) => <li key={id}><span>0{index + 1}</span>{products.find((product) => product.id === id)?.name}</li>)}</ol><Button onClick={(event) => addPack(event.currentTarget)}>Ajouter les 3 au panier <Plus /></Button></div>
      </section>

      <section id="methode" className="section method-section">
        <div className="section-heading" data-reveal><div><p className="eyebrow">Acheter avec méthode</p><h2>Trois réflexes.<br /><em>Zéro pression.</em></h2></div></div>
        <div className="method-grid">{[["01", "Partez de l'usage", "Combien d'invités, quel espace, quelle ambiance ? Écartez tout ce qui ne répond pas à un besoin concret."], ["02", "Comparez les points forts", "Mettez jusqu'à trois options côte à côte et regardez ce qui les distingue vraiment."], ["03", "Vérifiez sur Amazon", "Confirmez le prix, le vendeur, les délais et les conditions au moment où vous décidez."]].map(([number, title, text]) => <article key={number} data-reveal><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="transparency"><div className="transparency__orb"><ShoppingBag /></div><p className="eyebrow">Notre rôle est clair</p><h2>Vous décidez ici.<br /><em>Vous achetez sur Amazon.</em></h2><p>Nouvel Éclat ne vend rien, ne traite aucun paiement et ne collecte aucune donnée bancaire. Les boutons vous redirigent vers Amazon.fr, qui affiche les informations à jour.</p></section>

      <section id="faq" className="section faq-section"><div className="section-heading" data-reveal><div><p className="eyebrow">Questions franches</p><h2>Avant de<br /><em>faire votre choix.</em></h2></div></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className="faq-item" key={question}><button aria-expanded={faqOpen === index} onClick={() => setFaqOpen(faqOpen === index ? null : index)}><span>0{index + 1}</span><strong>{question}</strong><ChevronDown /></button><div className={faqOpen === index ? "faq-answer is-open" : "faq-answer"}><p>{answer}</p></div></div>)}</div></section>
    </main>

    <footer><div className="brand brand--footer"><span>NOUVEL</span><strong>ÉCLAT</strong></div><p>Huit essentiels pour réussir le 31,<br />zéro fausse urgence.</p><div><p>Site indépendant. Amazon et les marques citées appartiennent à leurs propriétaires respectifs.</p><p>Photos : Unsplash.</p>{AFFILIATE_TAG && <p>En tant que Partenaire Amazon, je réalise un bénéfice sur les achats remplissant les conditions requises.</p>}</div><a href="#top">Retour en haut ↑</a></footer>

    {cartOpen && <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && setCartOpen(false)}><aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title"><div className="drawer__head"><div><p className="eyebrow">Votre sélection</p><h2 id="cart-title">Mini-panier <span>{itemCount}</span></h2></div><Button variant="icon" onClick={() => setCartOpen(false)} aria-label="Fermer le panier"><X /></Button></div><div className="drawer__body">{cartItems.length ? cartItems.map(({ product, quantity }) => <div className="cart-item" key={product.id}><SmartImage src={product.image} alt="" /><div><strong>{product.name}</strong><small>{universeLabels[product.universe]}</small><div className="quantity"><Button variant="icon" aria-label={`Retirer une unité de ${product.name}`} onClick={() => setCart((current) => ({ ...current, [product.id]: Math.max(0, quantity - 1) }))}><Minus /></Button><span>{quantity}</span><Button variant="icon" aria-label={`Ajouter une unité de ${product.name}`} onClick={() => setCart((current) => ({ ...current, [product.id]: quantity + 1 }))}><Plus /></Button><Button variant="icon" aria-label={`Supprimer ${product.name}`} onClick={() => setCart((current) => { const next = { ...current }; delete next[product.id]; return next; })}><Trash2 /></Button></div></div></div>) : <div className="drawer-empty"><ShoppingBag /><h3>Votre sélection est vide</h3><p>Ajoutez les essentiels qui correspondent à votre soirée.</p></div>}</div>{cartItems.length > 0 && <div className="drawer__footer"><a className="btn-primary" href={cartAmazonUrl(cartItems)} target="_blank" rel="noopener noreferrer">Commander sur Amazon <span>↗</span></a><p>Vous serez redirigé vers Amazon.fr. Prix, vendeur et livraison sont à vérifier sur Amazon avant l'achat.</p>{cartItems.some(({ product }) => !product.asin) && <p className="notice">Les produits sans ASIN précis devront être ajoutés depuis leur lien de recherche individuel.</p>}</div>}</aside></div>}

    {compareOpen && <div className="overlay overlay--center" onMouseDown={(event) => event.target === event.currentTarget && setCompareOpen(false)}><section className="compare-modal" role="dialog" aria-modal="true" aria-labelledby="compare-title"><div className="drawer__head"><div><p className="eyebrow">Jusqu'à 3 essentiels</p><h2 id="compare-title">Comparateur</h2></div><Button variant="icon" onClick={() => setCompareOpen(false)} aria-label="Fermer le comparateur"><X /></Button></div>{compareProducts.length ? <div className="compare-scroll"><table><thead><tr><th>Caractéristique</th>{compareProducts.map((product) => <th key={product.id}>{product.name}<Button variant="icon" aria-label={`Retirer ${product.name}`} onClick={() => setCompare((current) => current.filter((id) => id !== product.id))}><X /></Button></th>)}</tr></thead><tbody>{["Usage", "Alimentation", "Réutilisable"].map((key) => <tr key={key}><th>{key}</th>{compareProducts.map((product) => <td key={product.id}>{product.specs[key]}</td>)}</tr>)}</tbody></table></div> : <div className="drawer-empty"><GitCompareArrows /><h3>Rien à comparer</h3><p>Sélectionnez jusqu'à trois produits dans la grille.</p></div>}</section></div>}
  </div>;
}

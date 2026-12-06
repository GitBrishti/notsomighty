import { useEffect, useMemo, useState, useRef } from "react";

import {
  Menu,
  X,
  Search,
  UserRound,
  ShoppingBag,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Heart,
  Sparkles,
} from "lucide-react";

import "./App.css";

import { useCatalog } from "./hooks/useCatalog.js";

import AccountPages from "./components/AccountPages.jsx";
import AccountDetails from "./components/AccountDetails.jsx";
import PaymentFlow from "./components/PaymentFlow.jsx";
import MotionExperience from "./components/MotionExperience.jsx";
import CinematicMotion from "./components/CinematicMotion.jsx";
import StoryChapter from "./components/StoryChapter.jsx";
import "./MaterialExperience.css";

import {
  ShoppingCart,
  ShoppingCheckout,
} from "./components/ShoppingFlow.jsx";

/* =========================================
   ROUTING HELPERS
========================================= */

function getRoute() {
  const hash = window.location.hash || "#/home";

  return (
    hash.replace(/^#\/?/, "").split("?")[0] ||
    "home"
  );
}

/* =========================================
   IMAGE COMPONENTS
========================================= */

function ImageFallback({ label = "Artwork" }) {
  return (
    <div className="artwork-fallback">
      <span>✳</span>
      <small>{label}</small>
    </div>
  );
}

function ArtworkImage({
  src,
  alt,
  className = "",
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return <ImageFallback label={alt} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

/* =========================================
   PRODUCT CARD
========================================= */

function ProductCard({ product }) {
  return (
    <a
      className="product-tile"
      href={`#/product/${product.id}`}
      aria-label={`View ${product.name}`}
    >
      <div className="product-picture">
        <ArtworkImage
          src={product.images[0]}
          alt={`${product.name} artwork mockup`}
        />
      </div>

      <div className="product-caption">
        <div>
          <h3>{product.name}</h3>
          <p>{product.type}</p>

          <small>
            View artwork · Coming soon
          </small>
        </div>

        <span className="circle-arrow">
          <ArrowUpRight size={19} />
        </span>
      </div>
    </a>
  );
}

/* =========================================
   HEADER
========================================= */

function Header({
  cartCount = 0,
  products,
  loading,
  error,
}) {
  const bagRef = useRef(null);
  const previousCartCount = useRef(cartCount);

  useEffect(() => {
    const previous = previousCartCount.current;
    previousCartCount.current = cartCount;
    const bag = bagRef.current;

    if (
      cartCount <= previous ||
      !bag?.animate ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const animation = bag.animate([
      { transform: "translateY(0) rotate(0deg) scale(1)" },
      { transform: "translateY(-9px) rotate(-18deg) scale(1.18)", offset: 0.18 },
      { transform: "translateY(-5px) rotate(16deg) scale(1.12)", offset: 0.36 },
      { transform: "translateY(0) rotate(-10deg) scale(.95)", offset: 0.55 },
      { transform: "translateY(-3px) rotate(5deg) scale(1.06)", offset: 0.75 },
      { transform: "translateY(0) rotate(0deg) scale(1)" },
    ], {
      duration: 800,
      easing: "cubic-bezier(.22, 1, .36, 1)",
    });

    return () => animation.cancel();
  }, [cartCount]);

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [searchOpen, setSearchOpen] =
    useState(false);

  const [searchQuery, setSearchQuery] =
    useState("");

  const searchResults = useMemo(() => {
    const query = searchQuery
      .trim()
      .toLowerCase();

    if (!query) return [];

    return products.filter((product) => {
      const text =
        `${product.name} ${product.category} ${product.type}`
          .toLowerCase();

      return text.includes(query);
    });
  }, [searchQuery, products]);

  function closePanels() {
    setMenuOpen(false);
    setSearchOpen(false);
    setSearchQuery("");
  }

  const navLinks = [
    { label: "Home", href: "#/home" },
    { label: "Our vibe", href: "#/vibe" },
    { label: "Fresh finds", href: "#/fresh-finds" },
    { label: "Collections", href: "#/collections" },
    { label: "The artist", href: "#/artist" },
  ];

  return (
    <div className="sticky-shell">

      {/* ANNOUNCEMENT BAR */}

      <div className="announcement">
        <Sparkles size={13} />

        <span>
          A little weird. A lot of art. Made with heart.
        </span>

        <Sparkles size={13} />
      </div>

      {/* MAIN HEADER */}

      <header className="header">

        <div className="header-left">

          <button
            type="button"
            className="round-icon menu-icon"
            aria-label={
              menuOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen(!menuOpen);
              setSearchOpen(false);
            }}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <button
            type="button"
            className="round-icon search-icon"
            aria-label="Search products"
            aria-expanded={searchOpen}
            onClick={() => {
              setSearchOpen(!searchOpen);
              setMenuOpen(false);
            }}
          >
            <Search />
          </button>

        </div>

        {/* ORIGINAL LOGO */}

        <a
          className="brand"
          href="#/home"
          onClick={closePanels}
          aria-label="NotSoMighty homepage"
        >
          <img
            src="/logo.png"
            alt="NotSoMighty"
          />
        </a>

        {/* PROFILE AND SHOPPING BAG */}

        <div className="header-actions">

          <a
            className="round-icon profile-icon"
            href="#/profile"
            aria-label="Profile"
            onClick={closePanels}
          >
            <UserRound />
          </a>

          <a
            ref={bagRef}
            className="round-icon bag-icon"
            href="#/cart"
            aria-label="Shopping cart"
            onClick={closePanels}
          >
            <ShoppingBag />

            {cartCount > 0 && (
              <span className="bag-count">
                {cartCount}
              </span>
            )}
          </a>

        </div>

      </header>

      {/* NAVIGATION */}

      <nav
        className={`navigation ${
          menuOpen ? "open" : ""
        }`}
      >
        {navLinks.map((link) => (
  <a
    key={link.href}
    href={link.href}
    aria-current={
      link.href === `#/${getRoute()}`
        ? "page"
        : undefined
    }
    onClick={closePanels}
  >
    {link.label}
  </a>
))}
      </nav>

      {/* SEARCH PANEL */}

      {searchOpen && (
        <div className="search-panel">

          <div className="search-heading">
            <strong>
              Find your next favorite thing.
            </strong>

            <button
              type="button"
              aria-label="Close search"
              onClick={() => setSearchOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          <input
            type="search"
            placeholder="Search posters, calendars, artwork..."
            aria-label="Search artwork"
            value={searchQuery}
            onChange={(event) =>
              setSearchQuery(event.target.value)
            }
            autoFocus
          />

          {searchQuery.trim() && (
            <div className="search-hits">

              {loading ? (
                <p role="status">
                  Loading artwork…
                </p>
              ) : error ? (
                <p role="status">
                  Search is temporarily unavailable.
                </p>
              ) : searchResults.length ? (
                searchResults.map((product) => (
                  <a
                    href={`#/product/${product.id}`}
                    key={product.id}
                    onClick={closePanels}
                  >
                    <span>
                      {product.name}
                      <small>{product.type}</small>
                    </span>

                    <ArrowUpRight size={17} />
                  </a>
                ))
              ) : (
                <p>
                  No products found. Try another name.
                </p>
              )}

            </div>
          )}

        </div>
      )}

    </div>
  );
}

/* =========================================
   HERO SECTION
========================================= */

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-poster">
        <img
          src="/images/posters.png"
          alt="A collage of original illustrated posters"
        />
      </div>

      <div className="hero-copy">

        <span className="eyebrow">
          ✳ NOT YOUR USUAL ART SHOP ✳
        </span>

        <div className="hero-script">
          Posters
        </div>

        <h1>
          your favorite films,
          <br />
          now on your wall.
        </h1>

        <a
          className="pill-button coral"
          href="#/collections/posters"
        >
          explore now
          <ArrowUpRight size={19} />
        </a>

        <span className="hero-spark">
          ✺
        </span>

      </div>

    </section>
  );
}

/* =========================================
   FEATURED PRODUCTS
========================================= */

function Featured({ products }) {
  const featuredProducts = products.filter(
    (product) => product.featured
  );

  return (
    <section
      className="featured"
      id="fresh-finds"
    >

      <div className="section-title">
        <div>

          <span className="eyebrow">
            HANDPICKED WITH LOVE
          </span>

          <h2 className="fresh-heading">
            <em>Fresh</em> finds.
          </h2>

        </div>

        <span className="title-sticker">
          ✳
        </span>
      </div>

      <p className="section-intro">
        A few illustrated posters and calendars
        we love right now.
      </p>

      <div className="product-grid">
        {featuredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

    </section>
  );
}

/* =========================================
   COLLECTION CATEGORIES
========================================= */

function CategoriesSection({ categories }) {
  return (
    <section
      className="shop"
      id="collections"
    >

      <div className="section-title">
        <div>

          <span className="eyebrow">
            PICK SOMETHING THAT FEELS LIKE YOU
          </span>

          <h2>
            The <em>good</em> stuff.
          </h2>

        </div>

        <span className="title-sticker smile">
          ☺
        </span>
      </div>

      <div className="category-grid">

        {categories.map((category, index) => (
          <a
            key={category.id}
            href={`#/collections/${category.id}`}
            className={`category-card tone-${category.tone} bounce-in bouncy-category`}
            style={{ "--i": index }}
          >

            <div className="card-top">
              <strong>
                {String(index + 1).padStart(2, "0")}
              </strong>

              <small>EXPLORE</small>
            </div>

            <div className="card-symbol">
              {category.symbol}
            </div>

            <div className="card-bottom">

              <div>
                <strong>{category.name}</strong>
                <small>{category.subtitle}</small>
              </div>

              <span className="circle-arrow">
                <ArrowUpRight size={18} />
              </span>

            </div>

          </a>
        ))}

      </div>

    </section>
  );
}

/* =========================================
   ABOUT THE ARTIST
========================================= */

function ArtistVisual() {
  const [sourceIndex, setSourceIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const sources = ["/loaders/loader.gif", "/loader.gif", "/images/loader.gif"];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", change);
    return () => preference.removeEventListener("change", change);
  }, []);

  return (
    <div className="nsm-artist-visual">
      {!reducedMotion && sourceIndex < sources.length ? (
        <>
          <figure className="nsm-artist-avatar">
            <img
              key={sources[sourceIndex]}
              src={sources[sourceIndex]}
              alt="Animated illustrated avatar of Mrinal Maity"
              loading="lazy"
              decoding="async"
              onError={() => setSourceIndex((index) => index + 1)}
            />
          </figure>
          <span className="nsm-artist-caption">MRINAL MAITY · INDEPENDENT ARTIST</span>
        </>
      ) : (
        <div className="about-sticker">
          ART<br />FOR<br />EVERYONE
          <Heart size={48} />
        </div>
      )}
    </div>
  );
}

function About() {
  return (
    <section className="about" id="artist">

      <ArtistVisual />

      <div className="about-copy">

        <span className="eyebrow">
          THE PERSON BEHIND THE ART
        </span>

        <h2>
          Oh hey,
          <br />
          I'm{" "}
          <span className="mrinal-name">
            Mrinal.
          </span>
        </h2>

        <p>
          NotSoMighty is an independent creative
          space by artist Mrinal Maity. A place
          where original artwork meets everyday
          life — one creation at a time.
        </p>

        <a
          className="pill-button cream"
          href="#/collections"
        >
          Explore the art
          <ArrowUpRight size={19} />
        </a>

      </div>

    </section>
  );
}

/* =========================================
   HOME PAGE
========================================= */

function HomePage({
  products,
  categories,
  loading,
  error,
  refresh,
}) {
  return (
    <>

      <Hero />

      <div className="ticker">
        <span>NOT SO ORDINARY</span>
        <b>✳</b>
        <span>MADE WITH FEELING</span>
        <b>✳</b>
        <span>ART FOR EVERY DAY</span>
      </div>

      <StoryChapter products={products} />

      {loading || error ? (
        <CatalogStatus
          loading={loading}
          error={error}
          refresh={refresh}
        />
      ) : (
        <>
          <Featured products={products} />

          <CategoriesSection
            categories={categories}
          />
        </>
      )}

      <About />

    </>
  );
}

/* =========================================
   INDIVIDUAL COLLECTION PAGE
========================================= */

function focusPoster(event) {
  const image = event.currentTarget;

  if (
    !image.animate ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) return;

  image.animate([
    { filter: "blur(24px)" },
    { filter: "blur(14px)", offset: 0.3 },
    { filter: "blur(4px)", offset: 0.65 },
    { filter: "blur(0px)" },
  ], {
    duration: 1500,
    easing: "cubic-bezier(.22, 1, .36, 1)",
  });
}

function CollectionPage({
  categoryId,
  categories,
  products,
}) {
  const category = categories.find(
    (item) => item.id === categoryId
  );

  if (!category) {
    return <NotFound />;
  }

  const collectionProducts = products.filter(
    (product) => product.category === categoryId
  );

  const relatedCategories = categories
    .filter((item) => item.id !== categoryId)
    .slice(0, 3);

  return (
    <>

      {/* COLLECTION HERO */}

      <section
        className={`collection-hero tone-${category.tone}`}
      >

        <div className="collection-hero-copy">

          <a
            className="back-link"
            href="#/collections"
          >
            <ArrowLeft size={17} />
            All collections
          </a>

          <span className="eyebrow">
            THE NOTSOMIGHTY COLLECTION
          </span>

          <h1>{category.name}</h1>

          <p>{category.subtitle}</p>

          <span className="coming-pill">
            {collectionProducts.length
              ? `${collectionProducts.length} ARTWORKS`
              : "COMING SOON"}
          </span>

        </div>

        <div className="collection-hero-art">

          {categoryId === "posters" ? (
            <img
              src="/images/posters.png"
              alt="Poster artwork collage"
              onLoad={focusPoster}
            />
          ) : (
            <span className="collection-giant-symbol">
              {category.symbol}
            </span>
          )}

        </div>

      </section>

      {/* PRODUCT LISTING */}

      <section className="listing-section">

        <div className="section-title">
          <div>

            <span className="eyebrow">
              PICK SOMETHING THAT FEELS LIKE YOU
            </span>

            <h2>
              Take a <em>look.</em>
            </h2>

          </div>
        </div>

        {collectionProducts.length ? (
          <div className="product-grid">

            {collectionProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>
        ) : (
          <div className="empty-collection">

            <span>{category.symbol}</span>

            <h3>
              Something lovely is on its way.
            </h3>

            <p>
              We're getting this collection ready.
              Come back soon!
            </p>

            <a
              href="#/collections"
              className="pill-button coral"
            >
              Explore other collections
              <ArrowUpRight size={18} />
            </a>

          </div>
        )}

      </section>

      {/* RELATED COLLECTIONS */}

      <section className="related">

        <span className="eyebrow">
          THERE'S MORE TO EXPLORE
        </span>

        <h2>Keep looking around.</h2>

        <div className="related-links">

          {relatedCategories.map((item) => (
            <a
              key={item.id}
              className={`related-card tone-${item.tone}`}
              href={`#/collections/${item.id}`}
            >
              <strong>{item.name}</strong>
              <span>{item.symbol}</span>
              <ArrowUpRight size={20} />
            </a>
          ))}

        </div>

      </section>

    </>
  );
}

/* =========================================
   PRODUCT DETAILS PAGE
========================================= */

function ProductPage({
  productId,
  onAddToCart,
  products,
}) {
  const product = products.find(
    (item) => item.id === productId
  );

  const [activeImage, setActiveImage] =
    useState(0);

  const [quantity, setQuantity] =
    useState(1);

  useEffect(() => {
    setActiveImage(0);
    setQuantity(1);
  }, [productId]);

  if (!product) {
    return <NotFound />;
  }

  return (
    <>

      <section className="product-detail">

        {/* PRODUCT IMAGES */}

        <div>

          <div className="product-detail-main">
            <ArtworkImage
              src={product.images[activeImage]}
              alt={`${product.name} artwork`}
            />
          </div>

          {product.images.length > 1 && (
            <div className="thumbnails">

              {product.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  className={
                    activeImage === index
                      ? "selected"
                      : ""
                  }
                  onClick={() => setActiveImage(index)}
                  aria-label={`View image ${index + 1}`}
                >
                  <ArtworkImage
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                  />
                </button>
              ))}

            </div>
          )}

        </div>

        {/* PRODUCT INFORMATION */}

        <div className="product-detail-copy">

          <a
            className="back-link"
            href={`#/collections/${product.category}`}
          >
            <ArrowLeft size={18} />
            Back to {product.category}
          </a>

          <span className="eyebrow">
            ORIGINAL NOTSOMIGHTY ARTWORK
          </span>

          <h1>{product.name}</h1>

          <span className="coming-pill">
            COMING SOON
          </span>

          <p>{product.description}</p>

          <p>
            Explore the artwork and save it
            to your bag for later.
          </p>

          {/* PRODUCT VARIANT */}

          <div className="prelaunch-variant">

            <label>Size / variant</label>

            <div
              className="unavailable-option"
              aria-disabled="true"
            >
              Options to be announced
            </div>

          </div>

          {/* QUANTITY SELECTOR */}

          <div className="prelaunch-variant">

            <label>Quantity</label>

            <div className="quantity-control">

              <button
                type="button"
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                onClick={() =>
                  setQuantity((q) => Math.max(1, q - 1))
                }
              >
                −
              </button>

              <output>{quantity}</output>

              <button
                type="button"
                disabled={quantity >= 99}
                aria-label="Increase quantity"
                onClick={() =>
                  setQuantity((q) => Math.min(99, q + 1))
                }
              >
                +
              </button>

            </div>

          </div>

          {/* ADD TO BAG */}

          <button
            type="button"
            className="pill-button coral"
            onClick={() =>
              onAddToCart(product.id, quantity)
            }
          >
            <ShoppingBag size={19} />
            Add {quantity} to bag
          </button>

          <p className="prelaunch-note">
            Price and sizes to be announced.
            Ordering is not open yet.
          </p>

        </div>

      </section>

      {/* RELATED PRODUCTS */}

      <section className="related">

        <span className="eyebrow">
          MORE THINGS TO LOVE
        </span>

        <h2>Keep exploring.</h2>

        <div className="product-grid">

          {products
            .filter(
              (item) =>
                item.id !== product.id &&
                item.category === product.category
            )
            .slice(0, 4)
            .map((item) => (
              <ProductCard
                key={item.id}
                product={item}
              />
            ))}

        </div>

      </section>

    </>
  );
}

/* =========================================
   GENERIC PLACEHOLDER PAGE
========================================= */

function PlaceholderPage({
  title,
  description,
}) {
  return (
    <section className="not-found">

      <span className="eyebrow">
        NOTSOMIGHTY
      </span>

      <h1>{title}</h1>

      <p>{description}</p>

      <a
        className="pill-button coral"
        href="#/collections"
      >
        Explore collections
        <ArrowUpRight size={19} />
      </a>

    </section>
  );
}

/* =========================================
   PAGE NOT FOUND
========================================= */

function NotFound() {
  return (
    <PlaceholderPage
      title="Oops! Wrong turn."
      description="This page doesn't exist yet. Let's find something lovely instead."
    />
  );
}

/* =========================================
   FOOTER
========================================= */

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-main">

        <div>

          <a href="#/home">
            <img
              className="footer-logo"
              src="/logo.png"
              alt="NotSoMighty"
            />
          </a>

          <p>
            A little weird. A lot of art.
            Made with heart.
          </p>

        </div>

        <div className="footer-links">
          <a href="#/home">Home</a>
          <a href="#/fresh-finds">Fresh finds</a>
          <a href="#/collections">Collections</a>
          <a href="#/artist">The artist</a>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Mrinal Maity. All rights reserved.
      </div>

    </footer>
  );
}

/* =========================================
   CART STORAGE
========================================= */

const CART_STORAGE_KEY =
  "notsomighty-prelaunch-bag-v1";

function loadCart() {
  try {
    const value = JSON.parse(
      window.localStorage.getItem(
        CART_STORAGE_KEY
      ) || "[]"
    );

    if (!Array.isArray(value)) {
      return [];
    }

    return value.filter(
      (entry) =>
        entry &&
        typeof entry.id === "string" &&
        Number.isInteger(entry.quantity) &&
        entry.quantity >= 1 &&
        entry.quantity <= 99
    );

  } catch {
    return [];
  }
}

/* =========================================
   PAYMENT ROUTES
========================================= */

const PAYMENT_ROUTES = new Set([
  "payment/pending",
  "payment/success",
  "payment/failure",
  "payment/cancelled",
  "order/confirmation",
]);

function PaymentUnavailablePage() {
  return (
    <section className="not-found">

      <span className="eyebrow">
        NOTSOMIGHTY
      </span>

      <h1>Payment unavailable.</h1>

      <p>
        Online ordering is currently unavailable.
        No payment or order has been confirmed.
      </p>

      <a
        href="#/cart"
        className="pill-button coral"
      >
        Back to bag
        <ArrowRight size={18} />
      </a>

    </section>
  );
}

/* =========================================
   CATALOGUE LOADING AND ERROR
========================================= */

function CatalogStatus({
  loading,
  error,
  refresh,
}) {
  if (loading) {
    return (
      <section
        className="not-found"
        role="status"
        aria-live="polite"
      >

        <span className="eyebrow">
          NOTSOMIGHTY
        </span>

        <h1>
          Finding the good stuff…
        </h1>

        <p>
          Loading the artwork catalogue.
        </p>

      </section>
    );
  }

  if (error) {
    return (
      <section
        className="not-found"
        role="alert"
      >

        <span className="eyebrow">
          NOTSOMIGHTY
        </span>

        <h1>A little hiccup.</h1>

        <p>
          We couldn't load the catalogue.
          Your saved bag has not been cleared.
        </p>

        <button
          className="pill-button coral"
          type="button"
          onClick={refresh}
        >
          Try again
          <ArrowRight size={18} />
        </button>

      </section>
    );
  }

  return null;
}

/* =========================================
   HOMEPAGE SCROLL DIRECTION
   Real content moves; no floating overlays.
========================================= */

const HOME_DIRECTION_CSS = `
/* Artist avatar also appears on the dedicated artist page. */
.site .nsm-artist-visual {
  width: min(100%, 460px);
  min-width: 0;
  justify-self: center;
  position: relative;
  isolation: isolate;
}
.site .nsm-artist-avatar {
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 1;
  margin: 0;
  background: #eac56a;
  border: 2px solid #292821;
  border-radius: 42% 58% 48% 52% / 54% 42% 58% 46%;
  box-shadow: 8px 9px 0 #292821;
  overflow: hidden;
}
.site .nsm-artist-avatar img {
  display: block;
  width: 84%;
  height: 84%;
  object-fit: contain;
  object-position: center;
}
.site .nsm-artist-visual .about-sticker { margin-inline: auto; }
.site .nsm-artist-caption {
  display: block;
  text-align: center;
  margin-top: 22px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .12em;
}

/* The existing MotionExperience still owns the travelling dot.
   Its old one-shot reveals are replaced only on the homepage. */
.site.nsm-home-active.nsm-home-directed main :is(
  .hero-copy, .section-title, .section-intro, .product-tile,
  .category-card, .about-copy
).nsm-motion-reveal {
  animation: none !important;
  opacity: 1;
}
.site.nsm-home-active.nsm-home-directed main .category-card.bouncy-category {
  animation: none !important;
}
.site.nsm-home-active.nsm-home-directed main .hero {
  isolation: isolate;
}
.site.nsm-home-active.nsm-home-directed .hero .hero-poster {
  translate: var(--nsm-hero-art-x, 0px) var(--nsm-hero-art-y, 0px);
  transform-origin: center;
}
.site.nsm-home-active.nsm-home-directed .hero .hero-copy {
  translate: none;
  background-position: center calc(50% + var(--nsm-hero-texture-y, 0px));
}
.site.nsm-home-active.nsm-home-directed .hero-copy > :is(.eyebrow, .hero-script, h1, .pill-button) {
  translate: 0 var(--nsm-hero-copy-y, 0px);
}
.site.nsm-home-active.nsm-home-directed .hero-copy > .hero-script {
  translate: var(--nsm-hero-script-x, 0px) var(--nsm-hero-copy-y, 0px);
}
.site.nsm-home-active.nsm-home-directed .hero .hero-spark {
  rotate: var(--nsm-hero-spin, 0deg);
}
/* A short opening wipe on the original hero collage. */
@keyframes nsmHomeOpeningWipe {
  from { clip-path: inset(0 0 0 100%); }
  to { clip-path: inset(0 0 0 0); }
}
@keyframes nsmHomeOpeningType {
  from { transform: translateY(25px); opacity: .45; }
  to { transform: translateY(0); opacity: 1; }
}
.site.nsm-home-active.nsm-home-directed .hero-poster img {
  animation: nsmHomeOpeningWipe 1050ms cubic-bezier(.16,1,.3,1) backwards;
}
.site.nsm-home-active.nsm-home-directed .hero-copy > :is(.eyebrow, .hero-script, h1) {
  animation: nsmHomeOpeningType 850ms cubic-bezier(.16,1,.3,1) backwards;
}
.site.nsm-home-active.nsm-home-directed .hero-copy > .hero-script { animation-delay: 90ms; }
.site.nsm-home-active.nsm-home-directed .hero-copy > h1 { animation-delay: 160ms; }

/* Ticker follows scroll instead of looping forever. */
.site.nsm-home-active.nsm-home-directed .ticker {
  overflow: hidden;
}
.site.nsm-home-active.nsm-home-directed .ticker > :is(span, b) {
  translate: var(--nsm-ticker-x, 0px) 0;
}
.site.nsm-home-active.nsm-home-directed .ticker > b {
  rotate: var(--nsm-ticker-spin, 0deg);
}

/* The existing StoryChapter keeps its own sticky scroll choreography. */
.site.nsm-home-active.nsm-home-directed main :is(.featured, .shop) {
  position: relative;
  isolation: isolate;
}
.site.nsm-home-active.nsm-home-directed main :is(.featured, .shop) .section-title {
  translate: var(--nsm-heading-x, 0px) var(--nsm-heading-y, 0px);
}
.site.nsm-home-active.nsm-home-directed main :is(.featured, .shop) .title-sticker {
  rotate: var(--nsm-section-spin, 0deg);
}
.site.nsm-home-active.nsm-home-directed main .featured .section-intro {
  translate: 0 var(--nsm-heading-y, 0px);
}
/* Move complete artwork cards, never the artwork inside them. */
.site.nsm-home-active.nsm-home-directed .featured .product-grid .product-tile {
  translate: var(--nsm-card-x, 0px) var(--nsm-card-y, 0px);
  scale: var(--nsm-card-scale, 1);
  transition: border-radius 350ms ease, box-shadow 350ms ease, transform 350ms ease;
}
.site.nsm-home-active.nsm-home-directed .shop .category-grid .category-card {
  translate: var(--nsm-card-x, 0px) var(--nsm-card-y, 0px);
  scale: var(--nsm-card-scale, 1);
  border-radius: var(--nsm-card-radius, 32px) 26px var(--nsm-card-radius, 32px) 26px;
  transition: transform 350ms ease, box-shadow 350ms ease;
}
.site.nsm-home-active.nsm-home-directed .shop .category-card .card-symbol {
  rotate: var(--nsm-symbol-spin, 0deg);
}
.site.nsm-home-active.nsm-home-directed main :is(.product-tile, .category-card):focus-visible {
  translate: none;
  rotate: none;
  scale: 1;
}
@media (hover:hover) and (pointer:fine) {
  .site.nsm-home-active.nsm-home-directed .featured .product-tile:hover {
    translate: var(--nsm-card-x, 0px) calc(var(--nsm-card-y, 0px) - 5px);
  }
}

/* Artist portrait and typography have separate scroll speeds. */
.site.nsm-home-active.nsm-home-directed .about .nsm-artist-visual {
  translate: var(--nsm-artist-x, 0px) var(--nsm-artist-y, 0px);
}
.site.nsm-home-active.nsm-home-directed .about .nsm-artist-avatar {
  border-radius: var(--nsm-avatar-radius, 42%) 58% 48% 52% / 54% 42% 58% 46%;
  rotate: var(--nsm-artist-rotate, 0deg);
}
.site.nsm-home-active.nsm-home-directed .about .about-copy {
  translate: var(--nsm-about-x, 0px) var(--nsm-about-y, 0px);
}
.site.nsm-home-active.nsm-home-directed .about .about-copy:focus-within,
.site.nsm-home-active.nsm-home-directed .hero-copy:focus-within > .pill-button {
  translate: none;
}
/* Footer logo is untouched so the travelling dot can still dock. */
.site.nsm-home-active.nsm-home-directed .footer :is(.footer-links, .footer-main p, .footer-bottom) {
  translate: 0 var(--nsm-footer-y, 0px);
}
.site.nsm-home-active.nsm-home-directed .footer .footer-links:focus-within {
  translate: none;
}
@media (max-width: 700px) {
  .site .nsm-artist-visual { width: min(100%, 300px); }
  .site.nsm-home-active.nsm-home-directed .hero .hero-poster { translate: none; }
  .site.nsm-home-active.nsm-home-directed .ticker > :is(span,b) { translate: none; }
  .site.nsm-home-active.nsm-home-directed .hero-copy > .hero-script {
    translate: 0 var(--nsm-hero-copy-y, 0px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .site.nsm-home-active.nsm-home-directed main :is(.hero-poster, .hero-poster img, .hero-copy, .hero-copy > *, .ticker > *, .section-title, .title-sticker, .section-intro, .product-tile, .category-card, .card-symbol, .nsm-artist-visual, .nsm-artist-avatar, .about-copy),
  .site.nsm-home-active.nsm-home-directed .footer :is(.footer-links, .footer-main p, .footer-bottom) {
    animation: none !important;
    translate: none !important;
    rotate: none !important;
    scale: none !important;
    clip-path: none;
  }
}
`;

function HomeDirection({ route }) {
  useEffect(() => {
    if (route !== "home" && route !== "") return;

    const site = document.querySelector(".site.nsm-home-active");
    const main = site?.querySelector("main");
    if (!site || !main) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (n) => Math.max(0, Math.min(1, n));
    const ease = (n) => n * n * (3 - 2 * n);
    let frame = 0;
    let targets = [];
    const written = new Map();

    // Layout coordinates ignore CSS transforms, avoiding feedback/jitter.
    function documentTop(element) {
      let top = 0;
      for (let node = element; node; node = node.offsetParent) {
        top += node.offsetTop;
      }
      return top;
    }

    function set(element, name, value, unit = "px") {
      if (!written.has(element)) written.set(element, new Map());
      const values = written.get(element);
      const next = `${Math.round(value * 100) / 100}${unit}`;
      if (values.get(name) === next) return;
      values.set(name, next);
      element.style.setProperty(name, next);
    }

    function clear() {
      site.classList.remove("nsm-home-directed");
      for (const [element, values] of written) {
        for (const name of values.keys()) element.style.removeProperty(name);
      }
      written.clear();
    }

    function collect() {
      targets = [
        ...main.querySelectorAll(".hero, .ticker, .featured, .shop, .featured .product-tile, .shop .category-card, .about"),
        ...site.querySelectorAll(":scope > .footer"),
      ];
      // API refreshes can remove cards. Drop their cached references.
      for (const element of written.keys()) {
        if (!element.isConnected) written.delete(element);
      }
      schedule();
    }

    function update() {
      frame = 0;
      if (reduced.matches) { clear(); return; }
      site.classList.add("nsm-home-directed");
      const height = window.innerHeight;
      const width = window.innerWidth;
      const mobile = width <= 700;
      const factor = mobile ? .32 : 1;
      const scroll = window.scrollY;
      const header = site.querySelector(".sticky-shell");
      const topInset = header?.getBoundingClientRect().height || 0;
      const view = Math.max(240, height - topInset);
      const measurements = targets.filter((el) => el.isConnected).map((el) => ({
        el,
        top: documentTop(el) - scroll,
        height: el.offsetHeight,
      }));

      for (const { el, top, height: h } of measurements) {
        // Enter from the lower viewport and settle at the reading position.
        const enter = ease(clamp((height - top) / (view * .68)));
        const remaining = 1 - enter;
        const travel = clamp((height - top) / (view + h));

        if (el.classList.contains("hero")) {
          const exit = ease(clamp((topInset - top) / Math.max(1, h * .85)));
          set(el, "--nsm-hero-art-x", exit * 50 * factor);
          set(el, "--nsm-hero-art-y", exit * 105 * factor);
          set(el, "--nsm-hero-copy-y", exit * -48 * factor);
          set(el, "--nsm-hero-script-x", exit * -24 * factor);
          set(el, "--nsm-hero-spin", exit * 120, "deg");
          set(el, "--nsm-hero-texture-y", exit * 48 * factor);
        } else if (el.classList.contains("ticker")) {
          set(el, "--nsm-ticker-x", (travel - .5) * 64 * factor);
          set(el, "--nsm-ticker-spin", travel * 180, "deg");
        } else if (el.classList.contains("featured") || el.classList.contains("shop")) {
          set(el, "--nsm-heading-x", remaining * (el.classList.contains("shop") ? 30 : -30) * factor);
          set(el, "--nsm-heading-y", remaining * 35 * factor);
          set(el, "--nsm-section-spin", travel * 160, "deg");
        } else if (el.classList.contains("product-tile") || el.classList.contains("category-card")) {
          const index = Array.prototype.indexOf.call(el.parentElement.children, el);
          const side = index % 2 ? 1 : -1;
          const category = el.classList.contains("category-card");
          const stagger = mobile ? 0 : (index % 3) * .055;
          const cardEnter = ease(clamp(((height - top) / view - stagger) / .68));
          const cardRemaining = 1 - cardEnter;
          // Offset is limited to the surrounding gutters; artwork stays intact.
          set(el, "--nsm-card-x", mobile ? 0 : side * cardRemaining * (category ? 14 : 10));
          set(el, "--nsm-card-y", cardRemaining * (category ? 52 : 68) * factor);
          set(el, "--nsm-card-scale", 1 - cardRemaining * .055 * factor, "");
          if (category) {
            set(el, "--nsm-card-radius", 32 + cardRemaining * 24);
            set(el, "--nsm-symbol-spin", side * cardRemaining * 35, "deg");
          }
        } else if (el.classList.contains("about")) {
          set(el, "--nsm-artist-x", -remaining * 40 * factor);
          set(el, "--nsm-artist-y", remaining * 70 * factor);
          set(el, "--nsm-artist-rotate", -remaining * 9, "deg");
          set(el, "--nsm-avatar-radius", 42 + remaining * 15, "%");
          set(el, "--nsm-about-x", remaining * 36 * factor);
          set(el, "--nsm-about-y", remaining * 30 * factor);
        } else if (el.classList.contains("footer")) {
          set(el, "--nsm-footer-y", remaining * 30 * factor);
        }
      }
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    collect();
    const mutation = new MutationObserver(collect);
    mutation.observe(main, { childList: true, subtree: true });
    const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    resize?.observe(main);
    const header = site.querySelector(".sticky-shell");
    if (header) resize?.observe(header);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    main.addEventListener("load", schedule, true);
    schedule();

    return () => {
      window.cancelAnimationFrame(frame);
      mutation.disconnect();
      resize?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      main.removeEventListener("load", schedule, true);
      clear();
    };
  }, [route]);

  return <style>{HOME_DIRECTION_CSS}</style>;
}

/* =========================================
   MAIN APPLICATION
========================================= */

export default function App() {

  /* API CATALOGUE */

  const {
    products,
    categories,
    loading,
    error,
    refresh,
  } = useCatalog();

  /* APPLICATION STATES */

  const [route, setRoute] =
    useState(getRoute);

  const [cart, setCart] =
    useState(loadCart);

  const [cartNotice, setCartNotice] =
    useState("");

  const [accountPreview, setAccountPreview] =
    useState(false);

  const [addresses, setAddresses] =
    useState([]);

  const [paymentSession, setPaymentSession] =
    useState(null);

  /* =====================================
     ACCOUNT SESSION
  ===================================== */

  function changeAccountSession(active) {
    const isActive =
      Boolean(active) && (import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCK_CHECKOUT === "true");

    setAccountPreview(isActive);

    if (!isActive) {
      setAddresses([]);
      setPaymentSession(null);
    }
  }

  /* =====================================
     CART COUNT
  ===================================== */

  const cartCount = cart.reduce(
    (total, entry) => total + entry.quantity,
    0
  );

  /* =====================================
     SAVE CART
  ===================================== */

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart)
      );
    } catch {
      // Browser storage may be unavailable.
    }
  }, [cart]);

  /* =====================================
     ADD TO CART
  ===================================== */

  function addToCart(id, quantity = 1) {
    const safeQuantity = Math.max(
      1,
      Math.min(
        99,
        Math.trunc(Number(quantity) || 1)
      )
    );

    if (
      loading ||
      error ||
      !products.some(
        (product) => product.id === id
      )
    ) {
      return;
    }

    setCart((current) => {
      const existing = current.find(
        (entry) => entry.id === id
      );

      if (existing) {
        return current.map((entry) =>
          entry.id === id
            ? {
                ...entry,
                quantity: Math.min(
                  99,
                  entry.quantity + safeQuantity
                ),
              }
            : entry
        );
      }

      return [
        ...current,
        {
          id,
          quantity: safeQuantity,
        },
      ];
    });

    setPaymentSession(null);

    setCartNotice(
      "Artwork added to your bag!"
    );
  }

  /* =====================================
     UPDATE CART QUANTITY
  ===================================== */

  function changeQuantity(id, quantity) {
    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 99
    ) {
      return;
    }

    setCart((current) =>
      current.map((entry) =>
        entry.id === id
          ? {
              ...entry,
              quantity,
            }
          : entry
      )
    );

    setPaymentSession(null);
  }

  /* =====================================
     REMOVE FROM CART
  ===================================== */

  function removeFromCart(id) {
    setCart((current) =>
      current.filter(
        (entry) => entry.id !== id
      )
    );

    setPaymentSession(null);
  }

  /* =====================================
     START PAYMENT SESSION
  ===================================== */

  function startPayment() {

    if (
      !(import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCK_CHECKOUT === "true") ||
      route !== "checkout" ||
      loading ||
      error ||
      !cart.length ||
      cart.some(
        (entry) =>
          !products.some(
            (product) => product.id === entry.id
          )
      )
    ) {
      return;
    }

    const reference =
      "NSM-LOCAL-" +
      crypto.randomUUID()
        .slice(0, 8)
        .toUpperCase();

    setPaymentSession({
      reference,

      itemCount: cart.reduce(
        (total, entry) =>
          total + entry.quantity,
        0
      ),
    });

    setCartNotice("");

    window.location.hash = "/payment";
  }

  /* =====================================
     HASH ROUTING
  ===================================== */

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = getRoute();

      setRoute(nextRoute);

      if (nextRoute !== "payment") {
        setPaymentSession(null);
      }

      window.scrollTo(0, 0);
    };

    window.addEventListener(
      "hashchange",
      handleHashChange
    );

    return () =>
      window.removeEventListener(
        "hashchange",
        handleHashChange
      );

  }, []);

  /* =====================================
     PAGE ROUTING
  ===================================== */

  let page;

  const requiresCatalog =
    route === "collections" ||
    route.startsWith("collections/") ||
    route.startsWith("product/") ||
    route === "fresh-finds" ||
    route === "cart" ||
    route === "checkout";

  /* CATALOGUE LOADING / ERROR */

  if (
    requiresCatalog &&
    (loading || error)
  ) {
    page = (
      <CatalogStatus
        loading={loading}
        error={error}
        refresh={refresh}
      />
    );
  }

  /* =====================================
     HOME PAGE
  ===================================== */

  else if (
    route === "home" ||
    route === ""
  ) {
    page = (
      <HomePage
        products={products}
        categories={categories}
        loading={loading}
        error={error}
        refresh={refresh}
      />
    );
  }

  /* =====================================
     ALL COLLECTIONS
  ===================================== */

  else if (route === "collections") {
    page = (
      <CategoriesSection
        categories={categories}
      />
    );
  }

  /* =====================================
     INDIVIDUAL COLLECTION
  ===================================== */

  else if (
    route.startsWith("collections/")
  ) {
    const categoryId =
      route.split("/")[1];

    page = (
      <CollectionPage
        categoryId={categoryId}
        categories={categories}
        products={products}
      />
    );
  }

  /* =====================================
     PRODUCT DETAILS
  ===================================== */

  else if (
    route.startsWith("product/")
  ) {
    const productId =
      route.split("/")[1];

    page = (
      <ProductPage
        key={productId}
        productId={productId}
        onAddToCart={addToCart}
        products={products}
      />
    );
  }

  /* =====================================
     FRESH FINDS
  ===================================== */

  else if (route === "fresh-finds") {
    page = (
      <Featured
        products={products}
      />
    );
  }

  /* =====================================
     ARTIST / OUR VIBE
  ===================================== */

  else if (
    route === "artist" ||
    route === "vibe"
  ) {
    page = <About />;
  }

  /* =====================================
     ACCOUNT PAGES
  ===================================== */

  else if (
    [
      "profile",
      "login",
      "register",
      "forgot-password",
    ].includes(route)
  ) {
    page = (
      <AccountPages
        route={route}
        accountPreview={accountPreview}
        setAccountPreview={
          changeAccountSession
        }
      />
    );
  }

  /* =====================================
     ACCOUNT DETAILS
  ===================================== */

  else if (
    [
      "addresses",
      "my-orders",
      "track-order",
      "order/lookup",
    ].includes(route)
  ) {
    const accountRoute =
      route === "order/lookup"
        ? "track-order"
        : route;

    page = (
      <AccountDetails
        key={accountRoute}
        route={accountRoute}
        accountPreview={accountPreview}
        addresses={addresses}
        setAddresses={setAddresses}
      />
    );
  }

  /* =====================================
     SHOPPING CART
  ===================================== */

  else if (route === "cart") {
    page = (
      <ShoppingCart
        cart={cart}
        products={products}
        onQuantityChange={changeQuantity}
        onRemove={removeFromCart}
      />
    );
  }

  /* =====================================
     CHECKOUT
  ===================================== */

  else if (route === "checkout") {
    page = (
      <ShoppingCheckout
        cart={cart}
        products={products}
        addresses={addresses}
        accountPreview={accountPreview}
        onStartPayment={startPayment}
      />
    );
  }

  /* =====================================
     PAYMENT PAGE
  ===================================== */

  else if (route === "payment") {
    page = (
      <PaymentFlow
        key={paymentSession?.reference}
        session={paymentSession}
      />
    );
  }

  /* =====================================
     DIRECT PAYMENT STATUS ROUTES
  ===================================== */

  else if (
    PAYMENT_ROUTES.has(route)
  ) {
    page = (
      <PaymentUnavailablePage />
    );
  }

  /* =====================================
     PAGE NOT FOUND
  ===================================== */

  else {
    page = <NotFound />;
  }

  /* =====================================
     APPLICATION LAYOUT
  ===================================== */

  return (
    <div className={`site${route === "home" || route === "" ? " nsm-home-active" : ""}`}>

      {/* GLOBAL HEADER */}

      <Header
        cartCount={cartCount}
        products={products}
        loading={loading}
        error={error}
      />

      {/* CART NOTIFICATION */}

      {cartNotice && (
        <div
          className="cart-notice"
          role="status"
        >

          {cartNotice}

          <a
            href="#/cart"
            onClick={() =>
              setCartNotice("")
            }
          >
            View bag
          </a>

          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() =>
              setCartNotice("")
            }
          >
            ×
          </button>

        </div>
      )}

      {/* CURRENT PAGE */}

      <main>
        {page}
      </main>

      {/* GLOBAL FOOTER */}

      <Footer />

      <HomeDirection route={route} />

       <MotionExperience route={route} />

      {route !== "home" && route !== "" && <CinematicMotion route={route} />}


    </div>
  );
}

import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronLeft,
  Dumbbell,
  Filter,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import "./styles.css";

const asset = (fileName) => `/hs-products/${fileName}`;

const fallbackHero =
  "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=2200&q=85";

const categories = [
  {
    slug: "dumbbells",
    name: "Dumbbells",
    count: 18,
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85",
  },
  {
    slug: "plates",
    name: "Plates",
    count: 24,
    image: asset("IMG-20260527-WA0034.jpg"),
  },
  {
    slug: "barbells",
    name: "Barbells",
    count: 12,
    image:
      "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=900&q=85",
  },
  {
    slug: "benches",
    name: "Benches",
    count: 10,
    image: asset("IMG-20260527-WA0021.jpg"),
  },
  {
    slug: "racks",
    name: "Racks",
    count: 8,
    image:
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=900&q=85",
  },
  {
    slug: "treadmills",
    name: "Treadmills",
    count: 7,
    image: asset("IMG-20260527-WA0009.jpg"),
  },
  {
    slug: "home-gym-combo",
    name: "Home Gym Combo",
    count: 9,
    image:
      "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=900&q=85",
  },
  {
    slug: "platform-mats",
    name: "Platform & Mats",
    count: 14,
    image: asset("IMG-20260527-WA0037.jpg"),
  },
  {
    slug: "accessories",
    name: "Accessories",
    count: 21,
    image:
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=85",
  },
];

const products = [
  {
    id: "hs-leg-press",
    name: "HS Fitness Leg Press",
    category: "Dumbbells",
    price: 89999,
    oldPrice: 109999,
    rating: 4.9,
    badge: "Best Seller",
    image: asset("IMG-20260527-WA0012.jpg"),
    gallery: [asset("IMG-20260527-WA0013.jpg"), asset("IMG-20260527-WA0014.jpg")],
    description:
      "Heavy-duty leg press machine built for strength, control, and commercial floor presence.",
    details: ["Heavy duty construction", "Smooth and safe movement", "Maximum stability"],
  },
  {
    id: "hs-plate-loaded-press",
    name: "Plate Loaded Chest Press",
    category: "Plates",
    price: 74999,
    oldPrice: 94999,
    rating: 4.8,
    badge: "53% Off",
    image: asset("IMG-20260527-WA0008.jpg"),
    gallery: [asset("IMG-20260527-WA0009.jpg"), asset("IMG-20260527-WA0010.jpg")],
    description:
      "Colour coded rubber bumper plates with clean deadlift response and durable steel collars.",
    details: ["Olympic 50 mm collar", "Dead bounce rubber", "5 kg to 25 kg range"],
  },
  {
    id: "hs-smith-machine",
    name: "Commercial Smith Machine",
    category: "Barbells",
    price: 7899,
    oldPrice: 10499,
    rating: 4.7,
    badge: "Featured",
    image: asset("IMG-20260527-WA0020.jpg"),
    gallery: [asset("IMG-20260527-WA0021.jpg"), asset("IMG-20260527-WA0022.jpg")],
    description:
      "Balanced 20 kg bar with resilient sleeves, aggressive knurling, and premium finish.",
    details: ["20 kg shaft", "Needle bearing sleeves", "Medium aggressive knurl"],
  },
  {
    id: "hs-adjustable-bench",
    name: "HS Adjustable Bench",
    category: "Benches",
    price: 11999,
    oldPrice: 14999,
    rating: 4.9,
    badge: "New",
    image: asset("IMG-20260527-WA0026.jpg"),
    gallery: [asset("IMG-20260527-WA0027.jpg"), asset("IMG-20260527-WA0028.jpg")],
    description:
      "Flat, incline, and decline positions with dense upholstery and wide-base stability.",
    details: ["7 back pad positions", "Commercial steel frame", "Transport wheels"],
  },
  {
    id: "hs-half-rack",
    name: "HS Elite Half Rack",
    category: "Racks",
    price: 32999,
    oldPrice: 39999,
    rating: 4.8,
    badge: "Studio Grade",
    image: asset("IMG-20260527-WA0032.jpg"),
    gallery: [asset("IMG-20260527-WA0033.jpg"), asset("IMG-20260527-WA0034.jpg")],
    description:
      "Heavy-duty rack system with pull-up bar, safety arms, and modular storage points.",
    details: ["11 gauge uprights", "Safety arms included", "Plate storage pegs"],
  },
  {
    id: "hs-functional-trainer",
    name: "Functional Trainer Station",
    category: "Treadmills",
    price: 54999,
    oldPrice: 68999,
    rating: 4.6,
    badge: "Commercial Grade",
    image: asset("IMG-20260527-WA0040.jpg"),
    gallery: [asset("IMG-20260527-WA0041.jpg"), asset("IMG-20260527-WA0042.jpg")],
    description:
      "Cushioned deck treadmill with quiet motor, incline programming, and compact fold.",
    details: ["3.5 HP peak motor", "Auto incline", "Foldable running deck"],
  },
  {
    id: "hs-home-gym",
    name: "HS Home Gym Foundation Combo",
    category: "Home Gym Combo",
    price: 24999,
    oldPrice: 31999,
    rating: 4.8,
    badge: "Bundle",
    image: asset("IMG-20260527-WA0038.jpg"),
    gallery: [asset("IMG-20260527-WA0039.jpg"), asset("IMG-20260527-WA0043.jpg")],
    description:
      "Rack, bar, plates, bench, mat, and accessories curated for a premium home setup.",
    details: ["Space-planned bundle", "Customisable weights", "Installation support"],
  },
  {
    id: "hs-accessory-kit",
    name: "Strength Accessory Kit",
    category: "Accessories",
    price: 2799,
    oldPrice: 3499,
    rating: 4.7,
    badge: "New Arrival",
    image: asset("IMG-20260527-WA0015.jpg"),
    gallery: [asset("IMG-20260527-WA0016.jpg"), asset("IMG-20260527-WA0017.jpg")],
    description:
      "Bands, collars, grips, skipping rope, and recovery tools in one compact kit.",
    details: ["Full-body accessory bundle", "Travel-ready pouch", "Studio friendly"],
  },
];

function currency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function slugify(value) {
  return value.toLowerCase().replaceAll("&", "").replaceAll(" ", "-");
}

function getRoute() {
  const path = window.location.pathname;
  if (path.startsWith("/products/")) {
    return { name: "product", id: path.split("/products/")[1] };
  }
  if (path.startsWith("/collections/")) {
    return { name: "collections", category: path.split("/collections/")[1] };
  }
  if (path === "/collections") return { name: "collections" };
  if (path === "/cart") return { name: "cart" };
  return { name: "home" };
}

function App() {
  const [route, setRoute] = useState(getRoute);
  const [cart, setCart] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => setRoute(getRoute());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (path) => {
    window.history.pushState({}, "", path);
    setRoute(getRoute());
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = (product, quantity = 1) => {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...items, { ...product, quantity }];
    });
  };

  const updateQuantity = (id, quantity) => {
    setCart((items) =>
      items
        .map((item) => (item.id === id ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const pageProps = { navigate, addToCart, cart, updateQuantity };

  let page = <HomePage {...pageProps} />;
  if (route.name === "collections") {
    page = <CollectionsPage {...pageProps} categorySlug={route.category} />;
  }
  if (route.name === "product") {
    page = <ProductPage {...pageProps} productId={route.id} />;
  }
  if (route.name === "cart") {
    page = <CartPage {...pageProps} />;
  }

  return (
    <div className="site-shell">
      <Header
        route={route}
        navigate={navigate}
        cartCount={cartCount}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />
      <AnimatePresence mode="wait">
        <motion.main
          key={`${route.name}-${route.id || route.category || ""}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {page}
        </motion.main>
      </AnimatePresence>
      <Footer navigate={navigate} />
    </div>
  );
}

function Header({ route, navigate, cartCount, menuOpen, setMenuOpen }) {
  const links = [
    ["Shop", "/collections"],
    ["Dumbbells", "/collections/dumbbells"],
    ["Racks", "/collections/racks"],
    ["Business Enquiry", "/#business"],
  ];

  const go = (path) => {
    if (path.includes("#")) {
      navigate("/");
      window.setTimeout(() => {
        document.querySelector(path.slice(path.indexOf("#")))?.scrollIntoView();
      }, 80);
      return;
    }
    navigate(path);
  };

  return (
    <header className="header">
      <div className="nav">
        <button className="brand" onClick={() => navigate("/")}>
          <span className="brand-mark">HS</span>
          <span>
            HS Fitness
            <small>Premium Gym Equipment</small>
          </span>
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {links.map(([label, path]) => (
            <button
              key={label}
              className={
                route.name === "collections" && path.startsWith("/collections")
                  ? "active"
                  : ""
              }
              onClick={() => go(path)}
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-button" onClick={() => navigate("/collections")}>
            <Search size={19} />
          </button>
          <button className="cart-button" onClick={() => navigate("/cart")}>
            <ShoppingBag size={19} />
            <span>Cart</span>
            <strong>{cartCount}</strong>
          </button>
          <button
            className="icon-button menu-button"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function HomePage({ navigate, addToCart }) {
  return (
    <>
      <Hero navigate={navigate} />
      <TrustStrip />
      <AthleteSection navigate={navigate} />
      <FemaleAthleteSection navigate={navigate} />
      <MotionSection className="section dark-section">
        <SectionHeader
          eyebrow="Curated Departments"
          title="Machines for serious training floors"
          copy="Browse HS Fitness by machine type, strength zones, racks, benches, and full gym setups."
        />
        <CategoryGrid navigate={navigate} />
      </MotionSection>
      <MotionSection className="section product-band">
        <SectionHeader
          eyebrow="Best Sellers"
          title="Commercial builds with a sharper edge"
          copy="Heavy-duty machines, clean product photography, and enquiry-led buying for gyms and studios."
        />
        <ProductGrid
          className="home-product-grid"
          products={products.slice(0, 3)}
          addToCart={addToCart}
          navigate={navigate}
        />
      </MotionSection>
      <Showcase navigate={navigate} />
      <BusinessEnquiry />
    </>
  );
}

function MotionSection({ className, children }) {
  return (
    <motion.section
      className={className}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}

function AthleteSection({ navigate }) {
  return (
    <motion.section
      className="athlete-section"
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.24 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="athlete-media">
        <picture>
          <source media="(max-width: 680px)" srcSet="/hs-generated/male-preacher-band-mobile.png" />
          <img
            src="/hs-generated/male-preacher-band.png"
            alt="Male athlete training on a black bicep preacher curl machine"
          />
        </picture>
      </div>
      <div className="athlete-copy">
        <p className="eyebrow">For Training Floors</p>
        <h2>
          Equipment that looks built before the first <span>rep.</span>
        </h2>
        <p>
          Commercial machines staged with athlete energy and a darker HS Fitness edge.
        </p>
        <button className="secondary-button dark" onClick={() => navigate("/collections")}>
          Explore machines
        </button>
      </div>
    </motion.section>
  );
}

function FemaleAthleteSection({ navigate }) {
  return (
    <motion.section
      className="athlete-section athlete-section-reverse"
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.24 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="athlete-copy">
        <p className="eyebrow">Performance Ready</p>
        <h2>
          Strength spaces built for every serious <span>athlete.</span>
        </h2>
        <p>
          Precision equipment, premium presence, and training-floor confidence.
        </p>
        <button className="secondary-button dark" onClick={() => navigate("/#business")}>
          Plan a gym floor
        </button>
      </div>
      <div className="athlete-media">
        <picture>
          <source media="(max-width: 680px)" srcSet="/hs-generated/female-machine-band-mobile.png" />
          <img
            src="/hs-generated/female-machine-band.png"
            alt="Female athlete using a black strength machine"
          />
        </picture>
      </div>
    </motion.section>
  );
}

function Hero({ navigate }) {
  return (
    <section className="hero" id="top">
      <video
        className="hero-video hero-video-desktop"
        autoPlay
        muted
        loop
        playsInline
        poster={fallbackHero}
        aria-hidden="true"
      >
        <source
          src="https://res.cloudinary.com/doyxhc1xf/video/upload/v1780116449/hsf_hero_desktop_nx14fe.mp4"
          type="video/mp4"
        />
      </video>
      <video
        className="hero-video hero-video-mobile"
        autoPlay
        muted
        loop
        playsInline
        poster={fallbackHero}
        aria-hidden="true"
      >
        <source
          src="https://res.cloudinary.com/doyxhc1xf/video/upload/v1780116490/hsf_hero_mobile_ysgbir.mp4"
          type="video/mp4"
        />
      </video>
      <div className="hero-shade" />
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">Built for performance</p>
        <p>
          Commercial gym equipment for serious training floors, finished in a
          sharp black-and-red HS Fitness identity.
        </p>
        <div className="hero-actions">
          <button className="primary-button" onClick={() => navigate("/#business")}>
            Request quote <ArrowRight size={18} />
          </button>
          <button className="secondary-button" onClick={() => navigate("/products/hs-leg-press")}>
            View flagship
          </button>
        </div>
      </motion.div>
    </section>
  );
}

function CollectionsPage({ categorySlug, navigate, addToCart }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const category = categories.find((item) => item.slug === categorySlug);
  const selectCategory = (path) => {
    setFiltersOpen(false);
    navigate(path);
  };

  const visibleProducts = useMemo(() => {
    let items = products.filter((product) => {
      const categoryMatch = category ? product.category === category.name : true;
      const searchMatch = `${product.name} ${product.category}`
        .toLowerCase()
        .includes(query.toLowerCase());
      return categoryMatch && searchMatch;
    });
    if (sort === "price-low") items = [...items].sort((a, b) => a.price - b.price);
    if (sort === "price-high") items = [...items].sort((a, b) => b.price - a.price);
    if (sort === "rating") items = [...items].sort((a, b) => b.rating - a.rating);
    return items;
  }, [category, query, sort]);

  return (
    <section className="catalog-page">
      <div className="page-hero">
        <p className="eyebrow">Collection</p>
        <h1>{category ? category.name : "All Equipment"}</h1>
        <p>
          Browse HS Fitness products by the same departments customers expect:
          strength, cardio, racks, flooring, accessories, and home gym combos.
        </p>
      </div>
      <div className="catalog-layout">
        {filtersOpen && (
          <button
            className="filter-backdrop"
            aria-label="Close categories"
            onClick={() => setFiltersOpen(false)}
          />
        )}
        <aside className={filtersOpen ? "filters-panel open" : "filters-panel"}>
          <div className="panel-title">
            <Filter size={18} />
            Categories
            <button
              className="filter-close"
              aria-label="Close categories"
              onClick={() => setFiltersOpen(false)}
            >
              <X size={18} />
            </button>
          </div>
          <button
            className={!category ? "filter-link active" : "filter-link"}
            onClick={() => selectCategory("/collections")}
          >
            All Equipment
          </button>
          {categories.map((item) => (
            <button
              key={item.slug}
              className={category?.slug === item.slug ? "filter-link active" : "filter-link"}
              onClick={() => selectCategory(`/collections/${item.slug}`)}
            >
              {item.name}
              <span>{item.count}</span>
            </button>
          ))}
        </aside>
        <div className="catalog-content">
          <div className="catalog-toolbar">
            <button className="category-menu-button" onClick={() => setFiltersOpen(true)}>
              <Filter size={18} />
              Categories
            </button>
            <label className="search-box">
              <Search size={18} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search equipment"
              />
            </label>
            <label className="sort-box">
              <SlidersHorizontal size={18} />
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="featured">Featured</option>
                <option value="rating">Top rated</option>
                <option value="price-low">Price low to high</option>
                <option value="price-high">Price high to low</option>
              </select>
            </label>
          </div>
          {visibleProducts.length ? (
            <ProductGrid
              products={visibleProducts}
              addToCart={addToCart}
              navigate={navigate}
            />
          ) : (
            <div className="empty-state">
              <Dumbbell size={30} />
              <p>No products match this search.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ProductPage({ productId, navigate, addToCart }) {
  const product = products.find((item) => item.id === productId) || products[0];
  const [activeImage, setActiveImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);
  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .concat(products.filter((item) => item.id !== product.id))
    .slice(0, 4);

  return (
    <section className="product-page">
      <button className="back-link" onClick={() => navigate("/collections")}>
        <ChevronLeft size={18} />
        Back to collection
      </button>
      <div className="product-detail">
        <motion.div
          className="product-gallery"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <img src={activeImage} alt={product.name} />
          <div className="thumbnail-row">
            {[product.image, ...product.gallery].map((image) => (
              <button
                key={image}
                className={activeImage === image ? "active" : ""}
                onClick={() => setActiveImage(image)}
              >
                <img src={image} alt="" />
              </button>
            ))}
          </div>
        </motion.div>
        <div className="product-info-panel">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <div className="rating">
            <Star size={16} fill="currentColor" />
            {product.rating} rated product
          </div>
          <p>{product.description}</p>
          <div className="price-row large">
            <span>{currency(product.price)}</span>
            <del>{currency(product.oldPrice)}</del>
          </div>
          <div className="detail-list">
            {product.details.map((detail) => (
              <span key={detail}>
                <Check size={16} />
                {detail}
              </span>
            ))}
          </div>
          <div className="purchase-row">
            <div className="quantity">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                <Minus size={14} />
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>
                <Plus size={14} />
              </button>
            </div>
            <button
              className="primary-button"
              onClick={() => navigate("/#business")}
            >
              Request Quote <ArrowRight size={18} />
            </button>
            <button
              className="secondary-button"
              onClick={() => {
                addToCart(product, quantity);
                navigate("/cart");
              }}
            >
              Add to Cart
            </button>
          </div>
          <div className="service-notes">
            <span>
              <ShieldCheck size={18} />
              Secure checkout
            </span>
          </div>
        </div>
      </div>
      <section className="related-section">
        <SectionHeader
          eyebrow="Recommended"
          title="Complete the setup"
          copy="Cross-sell blocks for bundles, replacements, and accessories."
        />
        <ProductGrid products={related} addToCart={addToCart} navigate={navigate} />
      </section>
    </section>
  );
}

function CartPage({ cart, updateQuantity, navigate }) {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <section className="cart-page">
      <div className="page-hero compact">
        <p className="eyebrow">Cart</p>
        <h1>Review your equipment</h1>
        <p>Separate cart page with editable quantities and a premium checkout summary.</p>
      </div>
      {cart.length ? (
        <div className="cart-layout">
          <div className="cart-table">
            {cart.map((item) => (
              <div className="cart-line" key={item.id}>
                <button onClick={() => navigate(`/products/${item.id}`)}>
                  <img src={item.image} alt={item.name} />
                </button>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.category}</span>
                  <small>{currency(item.price)}</small>
                </div>
                <div className="quantity">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    <Minus size={14} />
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    <Plus size={14} />
                  </button>
                </div>
                <strong>{currency(item.price * item.quantity)}</strong>
              </div>
            ))}
          </div>
          <aside className="order-summary">
            <h2>Order Summary</h2>
            <div>
              <span>Subtotal</span>
              <strong>{currency(subtotal)}</strong>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <strong>{currency(subtotal)}</strong>
            </div>
            <button className="primary-button">Place mock order</button>
            <p>Mock checkout only. Payment and inventory are not connected.</p>
          </aside>
        </div>
      ) : (
        <div className="empty-cart-page">
          <ShoppingBag size={42} />
          <h2>Your cart is empty</h2>
          <p>Start with best sellers or browse by category.</p>
          <button className="primary-button" onClick={() => navigate("/collections")}>
            Browse products
          </button>
        </div>
      )}
    </section>
  );
}

function TrustStrip() {
  const items = [
    {
      code: "01",
      label: "Frame",
      title: "Heavy Duty",
      copy: "Commercial steel. Black-red HS finish.",
      Icon: ShieldCheck,
    },
    {
      code: "02",
      label: "Motion",
      title: "Smooth Path",
      copy: "Controlled feel for daily lifting.",
      Icon: Dumbbell,
    },
    {
      code: "03",
      label: "Base",
      title: "Stable Base",
      copy: "Wide stance for intense floors.",
      Icon: BadgeCheck,
    },
    {
      code: "04",
      label: "Build",
      title: "Dark Finish",
      copy: "Clean lines with red details.",
      Icon: Check,
    },
  ];
  return (
    <motion.section
      className="trust-strip"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="performance-console">
        <div className="console-intro">
          <p className="eyebrow">Built Like The Poster</p>
          <h2>
            Performance <span>Details</span>
          </h2>
        </div>
        <div className="feature-tiles">
          {items.map(({ code, label, title, copy, Icon }, index) => (
          <motion.div
            className="feature-tile"
            key={title}
            initial={{ opacity: 0, y: 18, rotateX: 10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            whileHover={{ y: -8, rotate: index % 2 === 0 ? -0.7 : 0.7 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.48, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <small>{code}</small>
            <Icon size={22} />
            <strong>{title}</strong>
            <span>{label}</span>
            <p>{copy}</p>
          </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function CategoryGrid({ navigate }) {
  return (
    <div className="category-grid">
      {categories.map((category, index) => (
        <motion.button
          key={category.name}
          className="category-card"
          onClick={() => navigate(`/collections/${category.slug}`)}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, delay: index * 0.04 }}
        >
          <img src={category.image} alt="" />
          <span>{category.name}</span>
          <small>{category.count} products</small>
        </motion.button>
      ))}
    </div>
  );
}

function ProductGrid({ products: items, addToCart, navigate, className = "" }) {
  return (
    <div className={`product-grid ${className}`.trim()}>
      {items.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
          navigate={navigate}
          index={index}
        />
      ))}
    </div>
  );
}

function ProductCard({ product, addToCart, navigate, index }) {
  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.42, delay: index * 0.035 }}
    >
      <button className="wishlist" aria-label={`Add ${product.name} to wishlist`}>
        <Heart size={17} />
      </button>
      <button className="product-media" onClick={() => navigate(`/products/${product.id}`)}>
        <img src={product.image} alt={product.name} />
        <span>{product.badge}</span>
      </button>
      <div className="product-copy">
        <div className="rating">
          <Star size={15} fill="currentColor" />
          {product.rating}
        </div>
        <button className="product-title" onClick={() => navigate(`/products/${product.id}`)}>
          {product.name}
        </button>
        <p>{product.description}</p>
        <div className="price-row">
          <span>{currency(product.price)}</span>
          <del>{currency(product.oldPrice)}</del>
        </div>
        <div className="card-actions">
          <button className="product-cta" onClick={() => navigate("/#business")}>
            <ArrowRight size={17} />
            Quote
          </button>
          <button className="ghost-cta" onClick={() => navigate(`/products/${product.id}`)}>
            Details
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function Showcase({ navigate }) {
  return (
    <motion.section
      className="showcase"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="showcase-copy">
        <p className="eyebrow">Flagship Machine</p>
        <h2>
          Built for strength. Designed for <span>performance.</span>
        </h2>
        <p>
          A darker product-led layout lets HS Fitness lead with machine quality,
          construction details, and commercial floor confidence.
        </p>
        <button className="secondary-button dark" onClick={() => navigate("/products/hs-leg-press")}>
          View leg press
        </button>
      </div>
      <div className="showcase-media">
        <img
          src={asset("IMG-20260527-WA0012.jpg")}
          alt="Premium gym floor with strength equipment"
        />
      </div>
    </motion.section>
  );
}

function BusinessEnquiry() {
  return (
    <motion.section
      className="business"
      id="business"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <div>
        <p className="eyebrow">Business Enquiry</p>
        <h2>
          Planning a gym floor or reseller <span>order?</span>
        </h2>
        <p>
          Share your space, training style, and budget. The demo flow can be
          connected to WhatsApp, email, CRM, or a Google Sheet when the client is ready.
        </p>
      </div>
      <form className="enquiry-form">
        <input placeholder="Name" aria-label="Name" />
        <input placeholder="Phone" aria-label="Phone" />
        <select aria-label="Project type" defaultValue="">
          <option value="" disabled>
            Project type
          </option>
          <option>Home gym</option>
          <option>Commercial gym</option>
          <option>Dealer order</option>
        </select>
        <button type="button" className="primary-button">
          Send enquiry <ArrowRight size={17} />
        </button>
      </form>
    </motion.section>
  );
}

function SectionHeader({ eyebrow, title, copy }) {
  return (
    <div className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{highlightLastWord(title)}</h2>
      <p>{copy}</p>
    </div>
  );
}

function highlightLastWord(title) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <>
      {words.join(" ")} <span>{last}</span>
    </>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div>
        <strong>HS Fitness</strong>
        <p>Premium gym equipment demo catalogue.</p>
      </div>
      <div>
        <span>All Departments</span>
        {categories.slice(0, 3).map((category) => (
          <button key={category.slug} onClick={() => navigate(`/collections/${category.slug}`)}>
            {category.name}
          </button>
        ))}
      </div>
      <div>
        <span>Quick Links</span>
        <button onClick={() => navigate("/collections")}>All Products</button>
        <button onClick={() => navigate(`/products/${products[0].id}`)}>Best Seller</button>
        <button onClick={() => navigate("/cart")}>Cart</button>
      </div>
      <div>
        <span>Customer Services</span>
        <button>FAQ</button>
        <button>Contact Us</button>
      </div>
    </footer>
  );
}

const rootElement = document.getElementById("root");
const root = window.__hrFitnessRoot || createRoot(rootElement);
window.__hrFitnessRoot = root;
root.render(<App />);

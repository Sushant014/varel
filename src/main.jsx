import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  catalogIsSample,
  categories,
  formatPrice,
  getCartCount,
  getCartSubtotal,
  foodLabelTemplate,
  imageUrl,
  products,
  storefrontConfig
} from "./catalog.js";
import "./styles.css";

const routeTitles = {
  "/": "VAREL — A quieter kind of good",
  "/shop": "Shop the collection — VAREL",
  "/story": "Our story — VAREL",
  "/sourcing": "Sourcing — VAREL",
  "/quality": "Quality & product information — VAREL",
  "/gifting": "Corporate gifting — VAREL",
  "/wholesale": "Wholesale enquiries — VAREL",
  "/contact": "Contact — VAREL",
  "/faq": "Frequently asked questions — VAREL",
  "/account": "Your account — VAREL",
  "/track": "Order tracking — VAREL",
  "/checkout": "Checkout — VAREL",
  "/cart": "Your basket — VAREL",
  "/privacy": "Privacy — VAREL",
  "/terms": "Terms — VAREL",
  "/shipping": "Shipping — VAREL",
  "/returns": "Returns — VAREL",
  "/admin": "Store management — VAREL"
};

function routeNow() {
  const raw = window.location.hash.replace(/^#/, "");
  return raw || "/";
}

function go(path) {
  window.location.hash = path;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function Icon({ name, size = 20 }) {
  const paths = {
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4 4" /></>,
    menu: <><path d="M3 7h18M3 12h18M3 17h18" /></>,
    close: <><path d="m5 5 14 14M19 5 5 19" /></>,
    arrow: <><path d="M4 12h16M13 5l7 7-7 7" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    chevron: <path d="m7 10 5 5 5-5" />,
    leaf: <><path d="M20 4c-9 0-15 4-15 11a5 5 0 0 0 5 5c7 0 11-6 10-16Z" /><path d="M5 20c2-5 6-8 11-11" /></>
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function AppLink({ to, children, className = "", onClick, ...rest }) {
  return <a href={`#${to}`} className={className} onClick={onClick} {...rest}>{children}</a>;
}

function App() {
  const [route, setRoute] = useState(routeNow);
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("varel-cart") || "{}"); } catch { return {}; }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const updateRoute = () => { setRoute(routeNow()); setMenuOpen(false); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  useEffect(() => {
    localStorage.setItem("varel-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const baseRoute = route.split("?")[0];
    document.title = routeTitles[baseRoute] || (baseRoute.startsWith("/product/") ? "Product details — VAREL" : "Shop — VAREL");
  }, [route]);

  const count = getCartCount(cart);
  function addToCart(id, quantity = 1) {
    setCart((current) => ({ ...current, [id]: (current[id] || 0) + quantity }));
    setNotice("Added to your basket");
    window.setTimeout(() => setNotice(""), 2200);
  }
  function setQuantity(id, quantity) {
    setCart((current) => {
      const next = { ...current };
      if (quantity <= 0) delete next[id];
      else next[id] = quantity;
      return next;
    });
  }

  const content = route === "/" ? <Home addToCart={addToCart} /> :
    route === "/shop" ? <Shop addToCart={addToCart} /> :
    route.startsWith("/category/") ? <Shop category={route.split("/")[2]} addToCart={addToCart} /> :
    route.startsWith("/product/") ? <ProductPage id={route.split("/")[2]} addToCart={addToCart} /> :
    route === "/cart" ? <CartPage cart={cart} setQuantity={setQuantity} /> :
    route === "/checkout" ? <CheckoutPage cart={cart} /> :
    route === "/story" ? <StoryPage /> :
    route === "/sourcing" ? <SourcingPage /> :
    route === "/quality" ? <QualityPage /> :
    route === "/gifting" ? <InquiryPage kind="gifting" /> :
    route === "/wholesale" ? <InquiryPage kind="wholesale" /> :
    route === "/contact" ? <ContactPage /> :
    route === "/faq" ? <FaqPage /> :
    route === "/account" ? <UnavailablePage title="Your account" message="Account access is not available yet. An authentication provider has not been configured for this store." /> :
    route === "/track" ? <UnavailablePage title="Order tracking" message="Order tracking is not available yet. An order service and fulfillment integration have not been configured." /> :
    route === "/admin" ? <UnavailablePage title="Store management" message="Admin features are not connected. Product, order, customer and reporting tools require a secured server-side admin service; no credentials or admin account are configured." /> :
    <PolicyPage kind={route.slice(1)} />;

  return <>
    <div className="announcement"><span>Considered pantry goods, for everyday rituals</span><AppLink to="/story">A note on VAREL <Icon name="arrow" size={14} /></AppLink></div>
    <header className="site-header">
      <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? "close" : "menu"} /></button>
      <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
        <AppLink to="/shop">Shop</AppLink>
        <AppLink to="/story">Our story</AppLink>
        <AppLink to="/sourcing">Sourcing</AppLink>
      </nav>
      <AppLink to="/" className="wordmark" aria-label="VAREL home">VAREL<span>®</span></AppLink>
      <div className="header-actions">
        <button className="icon-button" aria-label="Search products" onClick={() => setSearchOpen(true)}><Icon name="search" /></button>
        <AppLink to="/account" className="account-link">Account</AppLink>
        <AppLink to="/cart" className="bag-link" aria-label={`Basket, ${count} items`}><Icon name="bag" /><span>Basket</span><b>{count}</b></AppLink>
      </div>
    </header>
    {catalogIsSample && <div className="sample-ribbon">Preview storefront · Sample products and prices · Not available for purchase</div>}
    <main>{content}</main>
    <Footer />
    {notice && <div role="status" className="toast">{notice}</div>}
    {searchOpen && <SearchOverlay value={searchValue} setValue={setSearchValue} onClose={() => setSearchOpen(false)} />}
  </>;
}

function SectionHeading({ eyebrow, title, copy, link, linkLabel = "Explore the collection" }) {
  return <div className="section-heading">
    <div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>
    <div className="section-heading-aside">{copy && <p>{copy}</p>}{link && <AppLink className="text-link" to={link}>{linkLabel} <Icon name="arrow" size={16} /></AppLink>}</div>
  </div>;
}

function ProductCard({ product, addToCart }) {
  return <article className="product-card">
    <AppLink to={`/product/${product.id}`} className="product-image-wrap">
      <img src={imageUrl(product.image, 700)} alt={`${product.name} sample product`} loading="lazy" />
      <span className="image-note">Sample listing</span>
    </AppLink>
    <div className="product-card-meta"><div><AppLink to={`/product/${product.id}`} className="product-name">{product.name}</AppLink><span className="product-subtitle">{product.subtitle}</span></div><span className="product-price">{formatPrice(product.price)}</span></div>
    <div className="product-card-bottom"><span>{product.weight}</span><button className="add-button" onClick={() => addToCart(product.id)} aria-label={`Add sample ${product.name} to basket`}><Icon name="plus" size={17} /> Add</button></div>
  </article>;
}

function ProductGrid({ items, addToCart }) {
  if (!items.length) return <p className="empty-state">No products match those filters. Try another search.</p>;
  return <div className="product-grid">{items.map((product) => <ProductCard key={product.id} product={product} addToCart={addToCart} />)}</div>;
}

function Home({ addToCart }) {
  return <>
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow light">A quieter kind of good</p><h1>Good things,<br /><em>kept close.</em></h1><p className="hero-description">A thoughtful pantry begins with the simple things. Meet VAREL's considered collection of nuts, dried fruit and everyday favourites.</p><div className="hero-actions"><AppLink to="/shop" className="button button-light">Explore the collection <Icon name="arrow" size={17} /></AppLink><AppLink to="/story" className="hero-text-link">The VAREL point of view</AppLink></div><div className="hero-caption">A considered collection for the everyday table.</div></div>
      <div className="hero-image"><img src={imageUrl("photo-1518843875459-f738682238a6", 1500)} alt="A warm, sunlit still life of pantry ingredients" /><div className="hero-image-tag">The everyday, thoughtfully gathered</div></div>
    </section>
    <div className="trust-strip"><span><Icon name="leaf" size={18} /> Thoughtful pantry staples</span><span>Made for everyday rituals</span><span>Designed to be shared</span></div>
    <section className="content-section category-section">
      <SectionHeading eyebrow="Find your favourites" title="A good place to begin." copy="From the snack bowl to the pantry shelf, start with what feels right for you." link="/shop" linkLabel="Shop everything" />
      <div className="category-grid">{categories.map((category, index) => <AppLink key={category.slug} to={`/category/${category.slug}`} className={`category-card category-card-${index + 1}`}><img src={imageUrl(category.image, 900)} alt="" loading="lazy" /><div className="category-overlay"><span>{category.short}</span><h3>{category.name}</h3><span className="category-arrow"><Icon name="arrow" size={18} /></span></div></AppLink>)}</div>
    </section>
    <section className="content-section featured-section"><SectionHeading eyebrow="From the pantry" title="A few good things." copy="A preview of our sample collection. Product details and prices are illustrative only." link="/shop" /><ProductGrid items={products.slice(0, 4)} addToCart={addToCart} /></section>
    <section className="story-band"><div className="story-band-image"><img src={imageUrl("photo-1547592180-85f173990554", 1000)} alt="A table set with pantry ingredients" loading="lazy" /></div><div className="story-band-copy"><p className="eyebrow light">A little about us</p><h2>Less noise.<br /><em>More meaning.</em></h2><p>We believe the things you keep close deserve a little thought. VAREL is a point of view on everyday pantry goods—considered in spirit, and still taking shape.</p><AppLink to="/story" className="button button-outline-light">Get to know VAREL <Icon name="arrow" size={17} /></AppLink></div></section>
    <section className="gifting-promo content-section"><p className="eyebrow">For the people you keep close</p><h2>A thoughtful gesture,<br /><em>beautifully considered.</em></h2><p>Explore gifting and wholesale enquiries. Our team details and enquiry service need to be configured before this store can accept requests.</p><AppLink className="text-link" to="/gifting">Discover gifting <Icon name="arrow" size={16} /></AppLink></section>
    <ConfigurationNote />
  </>;
}

function Shop({ category, addToCart }) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const selected = categories.find((item) => item.slug === category);
  const visible = useMemo(() => {
    let items = products.filter((product) => (!category || product.category === category) && `${product.name} ${product.subtitle}`.toLowerCase().includes(search.toLowerCase()));
    if (sort === "price-low") items = [...items].sort((a, b) => a.price - b.price);
    if (sort === "price-high") items = [...items].sort((a, b) => b.price - a.price);
    if (sort === "name") items = [...items].sort((a, b) => a.name.localeCompare(b.name));
    return items;
  }, [category, search, sort]);
  return <section className="page-shell shop-page">
    <div className="page-intro"><p className="eyebrow">The VAREL collection</p><h1>{selected ? selected.name : "Good things, gathered."}</h1><p>{selected ? selected.short : "Considered pantry staples for the everyday table."}</p></div>
    <div className="catalog-notice">This is an illustrative sample catalogue. Products, prices, pack details and availability must be confirmed before sale.</div>
    <div className="shop-tools"><label className="search-field"><Icon name="search" size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find something..." aria-label="Search this collection" /></label><label className="sort-field"><span>Sort by</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name</option></select></label></div>
    <div className="category-pills"><AppLink to="/shop" className={!category ? "active" : ""}>Everything</AppLink>{categories.map((item) => <AppLink key={item.slug} to={`/category/${item.slug}`} className={category === item.slug ? "active" : ""}>{item.name}</AppLink>)}</div>
    <p className="result-count">{visible.length} sample {visible.length === 1 ? "product" : "products"}</p><ProductGrid items={visible} addToCart={addToCart} />
  </section>;
}

function ProductPage({ id, addToCart }) {
  const product = products.find((item) => item.id === id);
  const [quantity, setQuantity] = useState(1);
  if (!product) return <UnavailablePage title="Product not found" message="This product isn't in the sample collection." />;
  return <section className="page-shell product-page">
    <div className="breadcrumbs"><AppLink to="/">Home</AppLink><span>/</span><AppLink to={`/category/${product.category}`}>{categories.find((item) => item.slug === product.category)?.name}</AppLink><span>/</span><span>{product.name}</span></div>
    <div className="product-detail"><div className="product-detail-image"><img src={imageUrl(product.image, 1200)} alt={`${product.name}, sample listing`} /><span className="image-note">Sample listing</span></div><div className="product-detail-copy"><p className="eyebrow">From the VAREL pantry</p><h1>{product.name}</h1><p className="product-detail-subtitle">{product.subtitle}</p><p className="detail-price">{formatPrice(product.price)} <span>· {product.weight}</span></p><p>{product.description}</p><div className="sample-disclosure">{product.notes}</div><div className="quantity-row"><span>Quantity</span><div className="quantity-control"><button aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Icon name="minus" size={16} /></button><span>{quantity}</span><button aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}><Icon name="plus" size={16} /></button></div></div><button className="button button-dark full-button" onClick={() => addToCart(product.id, quantity)}>Add sample to basket <Icon name="arrow" size={17} /></button><p className="not-for-sale">Preview only. This sample item cannot be purchased.</p><details className="accordion"><summary>Product and pack information <Icon name="chevron" size={18} /></summary><p>Confirm and publish verified product and label details before offering any food product for sale. Blank values are intentionally marked as not supplied.</p><dl className="disclosure-list">{Object.entries(product.disclosures).map(([field, value]) => <div key={field}><dt>{field.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase())}</dt><dd>{value || "Not supplied"}</dd></div>)}</dl></details><details className="accordion"><summary>Delivery and returns <Icon name="chevron" size={18} /></summary><p>Delivery, fulfilment and returns policies are pending business configuration. No delivery estimate or order commitment is being made.</p></details></div></div>
    <section className="related-products"><SectionHeading eyebrow="Keep looking" title="A few more good things." link="/shop" /><ProductGrid items={products.filter((item) => item.id !== id).slice(0, 4)} addToCart={addToCart} /></section>
  </section>;
}

function CartPage({ cart, setQuantity }) {
  const items = Object.entries(cart).map(([id, quantity]) => ({ product: products.find((item) => item.id === id), quantity })).filter((item) => item.product);
  const subtotal = getCartSubtotal(cart);
  return <section className="page-shell cart-page"><div className="page-intro compact"><p className="eyebrow">Your basket</p><h1>A few good things.</h1><p>Sample basket only — checkout is not enabled.</p></div>
    {items.length ? <div className="cart-layout"><div className="cart-items">{items.map(({ product, quantity }) => <article className="cart-item" key={product.id}><AppLink to={`/product/${product.id}`} className="cart-item-image"><img src={imageUrl(product.image, 300)} alt="" /></AppLink><div className="cart-item-info"><AppLink to={`/product/${product.id}`} className="product-name">{product.name}</AppLink><span>{product.weight} · sample listing</span><span>{formatPrice(product.price)}</span></div><div className="quantity-control"><button aria-label={`Remove one ${product.name}`} onClick={() => setQuantity(product.id, quantity - 1)}><Icon name="minus" size={16} /></button><span>{quantity}</span><button aria-label={`Add one ${product.name}`} onClick={() => setQuantity(product.id, quantity + 1)}><Icon name="plus" size={16} /></button></div><strong>{formatPrice(product.price * quantity)}</strong></article>)}</div><aside className="order-summary"><p className="eyebrow">Basket summary</p><div className="summary-line"><span>Sample subtotal</span><strong>{formatPrice(subtotal)}</strong></div><p>Shipping, taxes and final prices are not configured.</p><AppLink to="/checkout" className="button button-dark full-button">Continue to checkout <Icon name="arrow" size={17} /></AppLink><p className="summary-small">Continuing will show the checkout setup status. No order or payment will be placed.</p></aside></div> : <div className="empty-basket"><div className="empty-bag-icon"><Icon name="bag" size={32} /></div><h2>Your basket is taking a breather.</h2><p>There are no sample products in your basket yet.</p><AppLink to="/shop" className="button button-dark">Explore the collection <Icon name="arrow" size={17} /></AppLink></div>}
    <div className="catalog-notice cart-notice">All items and prices in this preview are sample data and are not for sale.</div></section>;
}

function CheckoutPage({ cart }) {
  const subtotal = getCartSubtotal(cart);
  return <section className="page-shell checkout-page"><div className="page-intro compact"><p className="eyebrow">Checkout</p><h1>Nearly there.</h1><p>Checkout cannot be completed in this preview store.</p></div><div className="checkout-layout"><div className="checkout-form-card"><span className="status-icon"><Icon name="close" size={20} /></span><p className="eyebrow">Setup required</p><h2>No orders or payments are being accepted.</h2><p>A secure order API, payment provider and business fulfilment settings have not been configured. To protect your information, this preview does not collect or store shipping details or card data.</p><ul><li>Payment provider and server-side credentials</li><li>Order database and protected order creation endpoint</li><li>Shipping rates, taxes and fulfilment terms</li><li>Published business and food-pack disclosures</li></ul><AppLink to="/contact" className="text-link">View store configuration needs <Icon name="arrow" size={16} /></AppLink></div><aside className="order-summary"><p className="eyebrow">Your sample order</p>{Object.entries(cart).map(([id, quantity]) => { const p = products.find((item) => item.id === id); return p ? <div className="summary-line" key={id}><span>{p.name} × {quantity}</span><strong>{formatPrice(p.price * quantity)}</strong></div> : null; })}<div className="summary-line summary-total"><span>Sample subtotal</span><strong>{formatPrice(subtotal)}</strong></div><p>Illustrative only. No amount is due.</p></aside></div></section>;
}

function StoryPage() {
  return <section className="page-shell story-page"><div className="page-intro"><p className="eyebrow">A note on VAREL</p><h1>Good things,<br /><em>kept close.</em></h1><p>We are shaping a quieter kind of pantry brand—one that gives everyday food a little more thought.</p></div><div className="story-feature-image"><img src={imageUrl("photo-1511690743698-d9d85f2fbf38", 1500)} alt="Everyday ingredients arranged on a table" /></div><div className="prose-columns"><div><p className="eyebrow">What we believe</p><h2>Everyday things<br />can mean a little more.</h2></div><div className="prose"><p>VAREL is a work in progress, guided by a simple idea: the things we reach for each day deserve care in how they are chosen, presented and shared.</p><p>We are building a considered collection around pantry staples and small rituals. We will share the details of our people, sourcing and products here only when those details have been confirmed.</p><AppLink to="/sourcing" className="text-link">How we think about sourcing <Icon name="arrow" size={16} /></AppLink></div></div><ConfigurationNote /></section>;
}

function SourcingPage() {
  return <EditorialPage eyebrow="Where it begins" title={<>Thoughtful choices,<br /><em>clearly told.</em></>} intro="We want to make it easier to understand what is in your pantry and where it comes from. VAREL's supplier and origin information has not yet been provided, so we won't imply a source or make unsupported claims." image="photo-1547592180-85f173990554" imageAlt="Ingredients in a pantry setting" sections={[["Our approach", "Our sourcing standards and supplier relationships are still being confirmed. Product origin and sourcing details will be published only after verification."], ["What to expect", "Each product listing should carry its own verified origin, ingredient and pack information. Sample listings on this preview do not yet contain those confirmed details."]]} />;
}

function QualityPage() {
  return <EditorialPage eyebrow="Product information" title={<>Clarity belongs<br /><em>on the label.</em></>} intro="Accurate product and packaging details matter. The information shown in this preview is incomplete and is not a substitute for a compliant food label." image="photo-1603046891744-76e6300f3f54" imageAlt="Pantry seeds and ingredients" sections={[["Details to confirm before launch", "Ingredients and allergen declarations; net quantity; nutrition information where required; veg/non-veg mark; batch and date fields; storage instructions; country of origin; manufacturer/packer/importer details; and applicable FSSAI licence information."], ["Editable label fields", `Each sample product has editable blank disclosure fields in src/catalog.js: ${Object.keys(foodLabelTemplate).join(", ")}. Populate these only with verified, business-approved label details.`], ["No certifications claimed", "No organic, farm-direct, laboratory-tested, certification or quality-control claims are made here. Add only claims that VAREL can substantiate and verify."]]} />;
}

function EditorialPage({ eyebrow, title, intro, image, imageAlt, sections }) {
  return <section className="page-shell editorial-page"><div className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{intro}</p></div><div className="editorial-image"><img src={imageUrl(image, 1500)} alt={imageAlt} /></div><div className="editorial-sections">{sections.map(([titleText, body]) => <div key={titleText}><h2>{titleText}</h2><p>{body}</p></div>)}</div><ConfigurationNote /></section>;
}

function InquiryPage({ kind }) {
  const gifting = kind === "gifting";
  return <section className="page-shell inquiry-page"><div className="page-intro"><p className="eyebrow">{gifting ? "A thoughtful gesture" : "Working together"}</p><h1>{gifting ? <>Gifts, with<br /><em>a little thought.</em></> : <>A good place<br /><em>to begin.</em></>}</h1><p>{gifting ? "We are exploring considered gifting for teams, clients and the people you keep close." : "Interested in carrying VAREL or learning more about our range? We welcome wholesale conversations."}</p></div><div className="inquiry-card"><p className="eyebrow">Enquiries are not connected yet</p><h2>We haven't set up a way to receive your request.</h2><p>To avoid collecting information that no one can respond to, this preview does not submit or store enquiry forms. Add a verified support contact and secure enquiry endpoint before publishing this service.</p><ConfigurationList fields={["supportEmail", "supportPhone", "businessAddress"]} /></div></section>;
}

function ContactPage() {
  return <section className="page-shell contact-page"><div className="page-intro"><p className="eyebrow">We'd love to hear from you</p><h1>Let's start<br /><em>a conversation.</em></h1><p>VAREL's support contact details are not configured yet.</p></div><div className="contact-grid"><div><p className="eyebrow">Customer care</p><h2>Here when you're ready.</h2><p>Before launch, add a monitored email address, phone number and business address to the store configuration. None have been supplied for this preview.</p></div><div className="config-panel"><p className="eyebrow">Store setup</p><ConfigurationList fields={["supportEmail", "supportPhone", "businessAddress", "storeUrl"]} /></div></div><ConfigurationNote /></section>;
}

function ConfigurationList({ fields }) {
  const labels = { supportEmail: "Support email", supportPhone: "Support phone", businessAddress: "Business address", storeUrl: "Store URL" };
  return <dl className="config-list">{fields.map((field) => <div key={field}><dt>{labels[field]}</dt><dd>{storefrontConfig[field] || "Not configured"}</dd></div>)}</dl>;
}

function FaqPage() {
  const questions = [
    ["Can I order from this site?", "No. This is a storefront preview with sample products and prices. Secure checkout and order handling are not configured."],
    ["Are the product details final?", "No. Product names, descriptions, weights, images and prices are editable sample catalogue data. Verify all product and packaging disclosures before publishing."],
    ["Where do the products come from?", "Supplier and country-of-origin details have not been supplied. We do not make a sourcing claim until it is verified."],
    ["How can I contact VAREL?", "Support contact details are not configured. See the Contact page for the fields required before launch."],
    ["Can I return an order?", "No order can currently be placed. Returns, refunds and shipping policies must be completed from actual business terms before launch."],
    ["How do I track an order?", "Order tracking is not connected because there is no order or fulfilment service configured."]
  ];
  return <section className="page-shell faq-page"><div className="page-intro"><p className="eyebrow">The useful details</p><h1>A few things<br /><em>you might wonder.</em></h1><p>Honest answers about this VAREL storefront preview.</p></div><div className="faq-list">{questions.map(([question, answer]) => <details className="accordion" key={question}><summary>{question}<Icon name="chevron" size={18} /></summary><p>{answer}</p></details>)}</div></section>;
}

function UnavailablePage({ title, message }) {
  return <section className="page-shell unavailable-page"><div className="unavailable-mark"><Icon name="leaf" size={26} /></div><p className="eyebrow">Not connected</p><h1>{title}</h1><p>{message}</p><div className="catalog-notice">Configuration fields are available in <code>src/catalog.js</code> and <code>.env.example</code>. A secure server integration is still needed for live functionality.</div><AppLink to="/" className="text-link">Back to VAREL <Icon name="arrow" size={16} /></AppLink></section>;
}

function PolicyPage({ kind }) {
  const policyMap = {
    privacy: ["Privacy", "A privacy policy must reflect the actual data collected, processors used, retention periods, user rights and contact channel. This preview does not submit checkout, account or inquiry data and has no configured backend."],
    terms: ["Terms of service", "Terms of sale, business identity, jurisdiction, applicable consumer terms and other legal details require review and confirmation by the business before launch. No purchase is available in this preview."],
    shipping: ["Shipping information", "Shipping regions, delivery estimates, charges, carrier arrangements and fulfilment commitments have not been configured. No delivery promise is made by this preview."],
    returns: ["Returns & refunds", "The business's actual cancellation, return, replacement and refund terms have not been supplied. No order or payment can be made through this preview."]
  };
  const [title, body] = policyMap[kind] || ["Information", "This page is being configured."];
  return <section className="page-shell policy-page"><div className="page-intro"><p className="eyebrow">Store information</p><h1>{title}</h1><p>Configuration required before the store opens.</p></div><div className="policy-copy"><p>{body}</p><p>Do not publish this placeholder as a final policy. Replace it with accurate, business-approved terms before the store goes live.</p><p className="policy-effective">Status: draft placeholder · Effective date: not set</p></div><ConfigurationNote /></section>;
}

function ConfigurationNote() {
  return <div className="configuration-note"><span className="configuration-dot" /><p><strong>Store preview.</strong> Sample product data is editable. Payment, order, account, contact and statutory business details are not configured.</p><AppLink to="/quality">View launch details <Icon name="arrow" size={15} /></AppLink></div>;
}

function SearchOverlay({ value, setValue, onClose }) {
  const results = products.filter((product) => `${product.name} ${product.subtitle}`.toLowerCase().includes(value.toLowerCase())).slice(0, 5);
  return <div className="search-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section className="search-dialog" role="dialog" aria-modal="true" aria-label="Search products"><div className="search-dialog-head"><span className="wordmark small-wordmark">VAREL<span>®</span></span><button className="icon-button" aria-label="Close search" onClick={onClose}><Icon name="close" /></button></div><label className="search-dialog-input"><Icon name="search" /><input autoFocus value={value} onChange={(event) => setValue(event.target.value)} placeholder="What are you looking for?" /></label><p className="eyebrow">{value ? "Sample results" : "Explore the pantry"}</p><div className="search-results">{(value ? results : products.slice(0, 4)).map((product) => <AppLink key={product.id} to={`/product/${product.id}`} onClick={onClose}><img src={imageUrl(product.image, 140)} alt="" /><span><strong>{product.name}</strong><small>{product.subtitle}</small></span><Icon name="arrow" size={16} /></AppLink>)}</div>{value && !results.length && <p className="empty-state">No products found. Try another search.</p>}<AppLink to="/shop" onClick={onClose} className="text-link">View all sample products <Icon name="arrow" size={16} /></AppLink></section></div>;
}

function Footer() {
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><AppLink to="/" className="footer-wordmark">VAREL<span>®</span></AppLink><p>Good things, kept close.</p><span className="footer-small">A considered pantry, still taking shape.</span></div><div className="footer-links"><div><span className="footer-label">Discover</span><AppLink to="/shop">Shop all</AppLink><AppLink to="/story">Our story</AppLink><AppLink to="/sourcing">Sourcing</AppLink><AppLink to="/quality">Product information</AppLink></div><div><span className="footer-label">A little more</span><AppLink to="/gifting">Gifting</AppLink><AppLink to="/wholesale">Wholesale</AppLink><AppLink to="/contact">Contact</AppLink><AppLink to="/faq">FAQs</AppLink></div><div><span className="footer-label">Your VAREL</span><AppLink to="/account">Account</AppLink><AppLink to="/track">Track an order</AppLink><AppLink to="/cart">Basket</AppLink><AppLink to="/admin">Store management</AppLink></div><div><span className="footer-label">The details</span><AppLink to="/privacy">Privacy</AppLink><AppLink to="/terms">Terms</AppLink><AppLink to="/shipping">Shipping</AppLink><AppLink to="/returns">Returns</AppLink></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} VAREL · Store preview</span><span>Sample listings are not available for purchase.</span><a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a></div></footer>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);

import React, { useEffect, useRef, useState } from "react";
import ProfileCard from "./components/ProfileCard";
import ProductCard from "./components/ProductCard";
import Button from "./components/Button";
import "./App.css";

const profiles = [
  {
    name: "Amara Siddiqui",
    role: "UI / UX Designer",
    location: "Lahore, Pakistan",
    bio: "Creates thoughtful digital experiences by combining clear design systems with human-centred ideas.",
    image: "/assets/avatar-amara.svg",
    tag: "DESIGN",
    accent: "#a58bff"
  },
  {
    name: "Daniyal Khan",
    role: "Frontend Developer",
    location: "Gujrat, Pakistan",
    bio: "Turns creative concepts into responsive interfaces with clean, accessible front-end code.",
    image: "/assets/avatar-daniyal.svg",
    tag: "ENGINEERING",
    accent: "#8bd4c4"
  },
  {
    name: "Lina Haddad",
    role: "Product Manager",
    location: "Amman, Jordan",
    bio: "Connects customer needs, product strategy and collaborative teams to build useful products.",
    image: "/assets/avatar-lina.svg",
    tag: "PRODUCT",
    accent: "#f0ad83"
  }
];

const products = [
  { name: "Nebula Mechanical Keyboard", category: "WORKSPACE", price: 129, image: "/assets/keyboard.svg", badge: "BEST SELLER", accent: "#a58bff" },
  { name: "Aura Wireless Headphones", category: "AUDIO", price: 199.5, image: "/assets/headphones.svg", badge: "NEW ARRIVAL", accent: "#8bd4c4" },
  { name: "Ember Studio Desk Lamp", category: "LIGHTING", price: 59.99, image: "/assets/lamp.svg", badge: "STAFF PICK", accent: "#f0ad83" }
];

function App() {
  const [collection, setCollection] = useState([]);
  const [clickCount, setClickCount] = useState(0);
  const [toast, setToast] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => {
    return () => window.clearTimeout(toastTimer.current);
  }, []);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2600);
  };

  const addToCollection = (productName) => {
    setCollection((current) => current.includes(productName) ? current : [...current, productName]);
    notify(`${productName} added to your collection`);
  };

  const scrollTo = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleDemoClick = () => {
    setClickCount((current) => current + 1);
    notify("Button component is working!");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormMessage("Thanks! Your demo form was submitted successfully.");
    event.currentTarget.reset();
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">P.</span>
          <span>PROFILE<span className="brand-light">X</span></span>
        </a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"}>
          <button onClick={() => scrollTo("profiles")}>Profiles</button>
          <button onClick={() => scrollTo("buttons")}>Buttons</button>
          <button onClick={() => scrollTo("products")}>Products</button>
          <button className="nav-cta" onClick={() => scrollTo("contact")}>Get in touch ↗</button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow"><span /> REACT COMPONENTS & PROPS</p>
            <h1>Build once.<br /><span>Reuse</span> everywhere.</h1>
            <p className="hero-copy">A component-driven studio showcasing reusable profile cards, flexible buttons and product cards — powered by React props.</p>
            <div className="hero-actions">
              <Button text="Explore the project ↓" onClick={() => scrollTo("profiles")} />
              <button className="text-link" onClick={() => scrollTo("products")}>View product cards ↗</button>
            </div>
            <div className="hero-stats">
              <div><strong>03</strong><span>Profile cards</span></div>
              <div><strong>01</strong><span>Reusable button</span></div>
              <div><strong>03</strong><span>Product cards</span></div>
            </div>
          </div>
          <div className="hero-visual" aria-label="Decorative component preview">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="floating-card card-top"><span className="mini-dot purple" /> COMPONENTS <b>01 / 03</b></div>
            <div className="preview-window">
              <div className="preview-head"><span /><span /><span /><small>profilex.jsx</small></div>
              <div className="code-lines">
                <p><i>const</i> ProfileCard = ({'{'} props {'}'}) =&gt; (</p>
                <p className="indent"><em>&lt;article</em> className=<strong>"profile"</strong><em>&gt;</em></p>
                <p className="indent-two">&lt;h2&gt;{'{'}name{'}'}&lt;/h2&gt;</p>
                <p className="indent-two">&lt;p&gt;{'{'}role{'}'}&lt;/p&gt;</p>
                <p className="indent"><em>&lt;/article&gt;</em></p>
                <p>);</p>
              </div>
              <div className="preview-footer"><span className="status-dot" /> REUSABLE BY DESIGN</div>
            </div>
            <div className="floating-card card-bottom"><span className="mini-dot mint" /> PROPS PASSED <b>✓</b></div>
          </div>
        </section>

        <section className="section profiles-section" id="profiles">
          <div className="section-heading">
            <div><p className="eyebrow">01 — COMPONENTS IN ACTION</p><h2>Meet the <span>people.</span></h2></div>
            <p>One ProfileCard component, three different people. Each card receives its own data through props.</p>
          </div>
          <div className="profile-grid">
            {profiles.map((profile) => <ProfileCard key={profile.name} {...profile} />)}
          </div>
        </section>

        <section className="button-lab" id="buttons">
          <div className="section-heading">
            <div><p className="eyebrow">02 — FLEXIBLE UI ELEMENTS</p><h2>The button <span>lab.</span></h2></div>
            <p>A single Button component can change its label, colour and visual style through props.</p>
          </div>
          <div className="lab-panel">
            <div className="lab-copy"><span className="lab-index">INTERACTION DEMO</span><h3>Same component.<br />Different personality.</h3><p>Click the buttons to test their reusable behaviour. The counter updates with React state.</p><div className="click-counter"><strong>{clickCount}</strong><span>button interactions</span></div></div>
            <div className="button-showcase">
              <div className="button-row"><span>PRIMARY</span><Button text="Violet action" color="#a58bff" onClick={handleDemoClick} /></div>
              <div className="button-row"><span>SECONDARY</span><Button text="Mint action" color="#8bd4c4" variant="outline" onClick={handleDemoClick} /></div>
              <div className="button-row"><span>WARM ACCENT</span><Button text="Peach action" color="#f0ad83" onClick={handleDemoClick} /></div>
              <div className="button-row"><span>RESET STATE</span><Button text="Reset counter" color="#ffffff" variant="ghost" onClick={() => { setClickCount(0); notify("Counter reset"); }} /></div>
            </div>
          </div>
        </section>

        <section className="section products-section" id="products">
          <div className="section-heading">
            <div><p className="eyebrow">03 — DATA-DRIVEN CARDS</p><h2>Featured <span>objects.</span></h2></div>
            <p>ProductCard receives product details as props. Add items to your collection to see state update.</p>
          </div>
          <div className="collection-bar"><div><span className="collection-icon">✦</span><span>Your collection</span><strong>{collection.length}</strong></div><button onClick={() => { setCollection([]); notify("Your collection has been cleared"); }}>Clear collection ↗</button></div>
          <div className="product-grid">
            {products.map((product) => <ProductCard key={product.name} {...product} onAdd={addToCollection} />)}
          </div>
          {collection.length > 0 && <div className="collection-list"><span>ADDED ITEMS</span>{collection.map((item) => <span className="collection-chip" key={item}>{item} ✓</span>)}</div>}
        </section>

        <section className="contact-section" id="contact">
          <div><p className="eyebrow">04 — FORM INTERACTION</p><h2>Let’s make<br /><span>something useful.</span></h2><p className="contact-copy">A small form demo using a submit handler and React state.</p></div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="demo-name">Your name</label><input id="demo-name" name="name" placeholder="Enter your name" required />
            <label htmlFor="demo-email">Email address</label><input id="demo-email" name="email" type="email" placeholder="you@example.com" required />
            <Button text="Submit demo form ↗" type="submit" />
            {formMessage && <p className="form-success" role="status">{formMessage}</p>}
          </form>
        </section>
      </main>

      <footer className="site-footer"><a className="brand" href="#home"><span className="brand-mark">P.</span><span>PROFILE<span className="brand-light">X</span></span></a><p>Designed to demonstrate reusable React UI.</p><span>W7 · S14 — REACT COMPONENTS & PROPS</span></footer>
      {toast && <div className="toast" role="status"><span>✓</span>{toast}</div>}
    </div>
  );
}

export default App;
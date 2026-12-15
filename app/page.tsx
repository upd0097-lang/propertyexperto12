
"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Crown,
  Menu,
  X,
  Building2,
  Camera,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "999",
    listings: "1 active listing",
    photos: "10 photos per property",
    features: [
      "Personal owner or broker profile",
      "Customer enquiries",
      "Property photo uploads",
      "Standard listing visibility",
      "Basic listing management",
    ],
  },
  {
    name: "Professional",
    price: "2,499",
    listings: "10 active listings",
    photos: "20 photos per property",
    popular: true,
    features: [
      "Professional broker profile",
      "Customer enquiry management",
      "Multiple photo uploads",
      "Featured listing eligibility",
      "Priority listing support",
      "Performance insights",
    ],
  },
  {
    name: "Elite",
    price: "4,999",
    listings: "30 active listings",
    photos: "30 photos per property",
    features: [
      "Premium business profile",
      "Advanced enquiry management",
      "Multiple photo uploads",
      "Premium visibility eligibility",
      "Priority support",
      "Advanced listing insights",
      "Premium placement eligibility",
    ],
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("Property Owner");

  return (
    <main>
      <nav className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">P</span>
          PROPERTY EXPERTO<span className="brand-dot">.</span>
        </a>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#properties" onClick={() => setMenuOpen(false)}>Properties</a>
          <a href="#membership" onClick={() => setMenuOpen(false)}>Membership</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>

        <a href="#membership" className="nav-cta">List your property <ArrowUpRight size={16}/></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X/> : <Menu/>}
        </button>
      </nav>

      <section className="hero" id="properties">
        <div className="hero-content">
          <p className="eyebrow">REAL ESTATE, REIMAGINED</p>
          <h1>Find a place<br/>to <em>belong.</em></h1>
          <p className="hero-description">
            Discover exceptional properties. Connect with trusted owners
            and brokers. Experience real estate differently.
          </p>
          <div className="hero-actions">
            <a href="#membership" className="primary-btn">List your property <ArrowRight size={17}/></a>
            <a href="#about" className="text-btn">Discover more ↗</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-label">A NEW PERSPECTIVE ON PROPERTY</div>
        </div>
        <div className="hero-bottom">
          <span>01 — DISCOVER</span>
          <span>GURGAON · INDIA</span>
        </div>
      </section>

      <section className="intro" id="about">
        <p className="eyebrow">THE PROPERTY EXPERTO EXPERIENCE</p>
        <h2>Real estate deserves<br/>a <em>better experience.</em></h2>
        <p>
          A modern property marketplace designed to bring buyers,
          renters, owners and brokers together.
        </p>
      </section>

      <section className="membership" id="membership">
        <div className="section-heading">
          <div>
            <p className="eyebrow">GROW WITH PROPERTY EXPERTO</p>
            <h2>Your properties.<br/><em>Your potential.</em></h2>
          </div>
          <p className="section-description">
            Put your properties in front of people looking for their
            next home or investment. Choose a membership that suits
            your business.
          </p>
        </div>

        <div className="plans">
          {plans.map((plan, index) => (
            <article className={`plan-card ${plan.popular ? "featured" : ""}`} key={plan.name}>
              {plan.popular && <div className="popular-tag"><Sparkles size={13}/> MOST POPULAR</div>}
              <div className="plan-number">0{index + 1} / MEMBERSHIP</div>
              <h3>{plan.name}</h3>
              <div className="price">
                <span>₹</span>{plan.price}
                <small> / month</small>
              </div>
              <p className="plan-summary">{plan.listings} · {plan.photos}</p>
              <div className="plan-divider"/>
              <ul>
                {plan.features.map(feature => (
                  <li key={feature}><Check size={16}/>{feature}</li>
                ))}
              </ul>
              <button className={plan.popular ? "plan-btn filled" : "plan-btn"}
                onClick={() => setSelectedPlan(plan.name)}>
                Choose {plan.name} <ArrowUpRight size={16}/>
              </button>
            </article>
          ))}
        </div>

        <p className="membership-note">
          Memberships are intended for property owners and brokers.
          All plans and prices are proposed and subject to final launch terms.
        </p>
      </section>

      <section className="listing-section">
        <div className="listing-icon"><Building2 size={30}/></div>
        <p className="eyebrow">FOR OWNERS & BROKERS</p>
        <h2>Have a property<br/><em>worth discovering?</em></h2>
        <p>Join our growing property network and showcase your listings.</p>
        <a href="#membership" className="primary-btn">Explore memberships <ArrowRight size={17}/></a>
      </section>

      <section className="benefits">
        <div><Camera/><h3>Showcase beautifully</h3><p>Present your property with rich photography.</p></div>
        <div><ShieldCheck/><h3>Build trust</h3><p>Create a professional owner or broker profile.</p></div>
        <div><Crown/><h3>Grow your reach</h3><p>Choose a plan suited to your listing needs.</p></div>
      </section>

      <footer id="contact">
        <div className="footer-top">
          <a href="#" className="brand"><span className="brand-icon">P</span> PROPERTY EXPERTO<span className="brand-dot">.</span></a>
          <a href="#membership">Become a member <ArrowUpRight size={15}/></a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Property Experto. All rights reserved.</span>
          <span>GURGAON · INDIA</span>
        </div>
      </footer>

      {selectedPlan && (
        <div className="modal-backdrop" onClick={() => setSelectedPlan(null)}>
          <div className="membership-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedPlan(null)}><X/></button>
            <p className="eyebrow">MEMBERSHIP ENQUIRY</p>
            <h2>Choose <em>{selectedPlan}</em></h2>
            <p>Tell us a little about yourself. Our membership team can help you get started.</p>
            <form action="mailto:hello@propertyexperto.in" method="get" encType="text/plain">
              <label>Your name</label>
              <input required name="name" value={name} onChange={e => setName(e.target.value)} placeholder="Full name"/>
              <label>Email address</label>
              <input required type="email" name="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"/>
              <label>I am a</label>
              <select value={role} onChange={e => setRole(e.target.value)}>
                <option>Property Owner</option>
                <option>Real Estate Broker</option>
                <option>Property Agency</option>
              </select>
              <input type="hidden" name="membership" value={selectedPlan}/>
              <button className="plan-btn filled" type="submit">Send membership enquiry <ArrowRight size={16}/></button>
            </form>
            <p className="modal-note">Online payments will be enabled after payment gateway setup.</p>
          </div>
        </div>
      )}
    </main>
  );
}

<section className="explore-section" id="explore">
  <div className="explore-heading">
    <div>
      <p className="eyebrow">CURATED FOR THE WAY YOU LIVE</p>
      <h2>Spaces worth<br/><em>exploring.</em></h2>
    </div>
    <p>From architectural masterpieces to beautiful everyday homes, discover spaces that inspire a different way of living.</p>
  </div>

  <div className="explore-categories">
    <a href="#explore">All spaces ↗</a>
    <a href="#luxury">Luxury villas</a>
    <a href="#apartments">Apartments</a>
    <a href="#penthouse">Penthouses</a>
    <a href="#commercial">Commercial</a>
  </div>

  <div className="explore-grid">
    <article className="explore-card explore-large" id="luxury">
      <div className="explore-photo photo-villa">
        <span className="photo-tag">SIGNATURE COLLECTION</span>
        <span className="photo-arrow">↗</span>
      </div>
      <div className="explore-info">
        <div><span>01 / VILLAS</span><h3>Live beyond ordinary.</h3></div>
        <p>Explore luxury homes</p>
      </div>
    </article>

    <article className="explore-card" id="apartments">
      <div className="explore-photo photo-apartment">
        <span className="photo-arrow">↗</span>
      </div>
      <div className="explore-info">
        <div><span>02 / APARTMENTS</span><h3>Elevated everyday living.</h3></div>
      </div>
    </article>

    <article className="explore-card" id="penthouse">
      <div className="explore-photo photo-penthouse">
        <span className="photo-arrow">↗</span>
      </div>
      <div className="explore-info">
        <div><span>03 / PENTHOUSES</span><h3>Above the expected.</h3></div>
      </div>
    </article>

    <article className="explore-card explore-wide" id="commercial">
      <div className="explore-photo photo-commercial">
        <span className="photo-arrow">↗</span>
      </div>
      <div className="explore-info">
        <div><span>04 / COMMERCIAL</span><h3>Make room for ambition.</h3></div>
        <p>Discover business spaces</p>
      </div>
    </article>
  </div>

  <div className="explore-bottom">
    <span>PROPERTY EXPERTO — DISCOVER SOMETHING DIFFERENT</span>
    <span>GURGAON · INDIA</span>
  </div>
</section>

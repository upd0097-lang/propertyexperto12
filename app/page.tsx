
"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  MapPin,
  Heart,
  Menu,
  X,
  Play,
  ChevronDown,
  MoveUpRight,
  Instagram,
} from "lucide-react";

const properties = [
  {
    id: 1,
    name: "The Estate at DLF",
    location: "Sector 54, Golf Course Road",
    price: "₹8.5 Cr",
    type: "Luxury Residence",
    beds: "4 Beds",
    baths: "5 Baths",
    area: "4,200 sq.ft.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    tag: "Editor's Choice",
  },
  {
    id: 2,
    name: "The Glass House",
    location: "Sector 42, Gurgaon",
    price: "₹12 Cr",
    type: "Contemporary Villa",
    beds: "5 Beds",
    baths: "6 Baths",
    area: "5,800 sq.ft.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    tag: "Private Collection",
  },
  {
    id: 3,
    name: "Aravalli Heights",
    location: "Sector 59, Gurgaon",
    price: "₹5.2 Cr",
    type: "Sky Residence",
    beds: "3 Beds",
    baths: "4 Baths",
    area: "2,950 sq.ft.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    tag: "New Arrival",
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("Buy");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<
    (typeof properties)[number] | null
  >(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showEnquiry, setShowEnquiry] = useState(false);

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const filteredProperties = properties.filter((property) =>
    `${property.name} ${property.location} ${property.type}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main>
      <nav className="navbar">
        <a href="#" className="brand">
          PROPERTY<span>.</span>EXPERTO
        </a>

        <div className={`nav-links ${mobileMenu ? "nav-open" : ""}`}>
          <a href="#properties" onClick={() => setMobileMenu(false)}>Discover</a>
          <a href="#experience" onClick={() => setMobileMenu(false)}>The Experience</a>
          <a href="#membership" onClick={() => setMobileMenu(false)}>Membership</a>
          <a href="#about" onClick={() => setMobileMenu(false)}>About Us</a>
        </div>

        <div className="nav-right">
          <button className="nav-contact" onClick={() => setShowEnquiry(true)}>
            List your property <ArrowUpRight size={15} />
          </button>
          <button
            className="menu-button"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <section className="hero">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90"
          alt="Luxury contemporary residence"
        />
        <div className="hero-shade" />

        <div className="hero-topline">
          <span>INDEPENDENT PROPERTY DISCOVERY</span>
          <span>GURGAON · INDIA</span>
        </div>

        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            A DIFFERENT WAY TO FIND HOME
          </div>

          <h1>
            Space to live.
            <br />
            <em>Room to dream.</em>
          </h1>

          <p>
            Discover extraordinary properties, thoughtfully curated for
            people who expect more from the places they call home.
          </p>

          <div className="hero-actions">
            <a href="#properties" className="button-orange">
              Explore properties <ArrowUpRight size={17} />
            </a>
            <a href="#experience" className="hero-text-link">
              Discover our approach <ArrowRight size={16} />
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>01 / 03</span>
          <span className="hero-bottom-line" />
          <span>THE ART OF FINDING HOME</span>
        </div>

        <div className="hero-side-note">PROPERTY, REIMAGINED.</div>
      </section>

      <section className="search-wrap">
        <div className="search-box">
          <div className="search-heading">
            <span>YOUR NEXT CHAPTER</span>
            <p>Find a place that feels like you.</p>
          </div>

          <div className="search-tabs">
            {["Buy", "Rent", "Commercial"].map((tab) => (
              <button
                key={tab}
                className={activeTab === tab ? "active" : ""}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="search-controls">
            <div className="search-field location-field">
              <label>LOCATION</label>
              <div className="field-content">
                <MapPin size={17} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Area, neighbourhood or project"
                />
              </div>
            </div>

            <div className="search-field">
              <label>PROPERTY TYPE</label>
              <div className="field-content">
                <select defaultValue="Any property">
                  <option>Any property</option>
                  <option>Apartment</option>
                  <option>Independent house</option>
                  <option>Villa</option>
                  <option>Commercial</option>
                </select>
                <ChevronDown size={15} />
              </div>
            </div>

            <div className="search-field">
              <label>PRICE RANGE</label>
              <div className="field-content">
                <select defaultValue="Any budget">
                  <option>Any budget</option>
                  <option>Under ₹1 Cr</option>
                  <option>₹1 Cr – ₹3 Cr</option>
                  <option>₹3 Cr – ₹5 Cr</option>
                  <option>₹5 Cr+</option>
                </select>
                <ChevronDown size={15} />
              </div>
            </div>

            <a href="#properties" className="search-submit">
              <Search size={18} /> Search
            </a>
          </div>
        </div>
      </section>

      <section className="intro-strip" id="about">
        <div className="intro-label">01 — OUR POINT OF VIEW</div>
        <p>
          Real estate is more than square footage.
          <span> It's how a place makes you feel.</span>
        </p>
        <div className="intro-mark">PE.</div>
      </section>

      <section className="properties-section" id="properties">
        <div className="section-top">
          <div>
            <div className="eyebrow dark-eyebrow">
              <span className="eyebrow-line" />
              THE PROPERTY EDIT
            </div>
            <h2>
              Places worth
              <br />
              <em>looking closer.</em>
            </h2>
          </div>
          <div className="section-aside">
            <p>
              A considered selection of exceptional spaces.
              Discover your next address.
            </p>
            <a href="#properties" className="underlined-link">
              View collection <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="property-grid">
          {filteredProperties.map((property, index) => (
            <article className="property-card" key={property.id}>
              <div
                className="property-photo"
                onClick={() => setSelectedProperty(property)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setSelectedProperty(property);
                }}
              >
                <img src={property.image} alt={property.name} />
                <span className="property-tag">{property.tag}</span>
                <span className="property-number">0{index + 1}</span>
                <button
                  className={`favorite-button ${
                    favorites.includes(property.id) ? "is-favorite" : ""
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(property.id);
                  }}
                  aria-label="Save property"
                >
                  <Heart
                    size={18}
                    fill={favorites.includes(property.id) ? "currentColor" : "none"}
                  />
                </button>
                <span className="photo-arrow"><ArrowUpRight size={20} /></span>
              </div>

              <div className="property-details">
                <div className="property-type">{property.type}</div>
                <h3>{property.name}</h3>
                <div className="property-location">
                  <MapPin size={13} /> {property.location}
                </div>
                <div className="property-meta">
                  <span>{property.beds}</span>
                  <span>{property.baths}</span>
                  <span>{property.area}</span>
                </div>
                <div className="property-price-row">
                  <strong>{property.price}</strong>
                  <button onClick={() => setSelectedProperty(property)}>
                    Discover <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="empty-state">
            No sample properties match that search. Try another location.
          </div>
        )}

        <div className="collection-bottom">
          <span>CURATED WITH INTENTION. DISCOVERED WITH EASE.</span>
          <span>GURGAON COLLECTION — 2026</span>
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="experience-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85"
            alt="Beautiful modern home interior"
          />
          <div className="image-caption">A NEW PERSPECTIVE ON PROPERTY</div>
          <button className="play-button" aria-label="Experience preview">
            <Play size={19} fill="currentColor" />
          </button>
        </div>

        <div className="experience-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            BEYOND THE FRONT DOOR
          </div>
          <h2>
            Don't just see
            <br />
            a property.
            <br />
            <em>Experience it.</em>
          </h2>
          <p>
            The best decisions begin with a better perspective. We envision
            a more immersive way to explore spaces — from the first glance
            to the smallest detail.
          </p>
          <a href="#properties" className="button-orange">
            Explore the collection <ArrowUpRight size={17} />
          </a>
          <div className="experience-note">
            <span>02 / IMMERSIVE DISCOVERY</span>
            <span>DESIGNED AROUND YOU</span>
          </div>
        </div>
      </section>

      <section className="manifesto-section">
        <div className="manifesto-number">03 — THE EXPERTO STANDARD</div>
        <div className="manifesto-content">
          <span className="manifesto-quote">“</span>
          <h2>
            Good spaces are found.
            <br />
            <em>Great ones are felt.</em>
          </h2>
          <p>
            Less noise. More perspective. A more considered way to discover
            the spaces that shape your life.
          </p>
        </div>
        <div className="manifesto-stamp">PE / EST. 2026</div>
      </section>

      <section className="membership-section" id="membership">
        <div className="membership-top">
          <div>
            <div className="eyebrow dark-eyebrow">
              <span className="eyebrow-line" />
              A MORE PERSONAL EXPERIENCE
            </div>
            <h2>
              Access, with
              <br />
              <em>intention.</em>
            </h2>
          </div>
          <p>
            A future membership experience designed to make discovering,
            showcasing and managing property more rewarding.
          </p>
        </div>

        <div className="membership-panel">
          <div className="membership-panel-copy">
            <span>THE EXPERTO CIRCLE</span>
            <h3>Closer to the places that move you.</h3>
            <p>
              Be part of a more thoughtful property experience. Get updates
              as new platform features and membership options become available.
            </p>
            <button className="button-orange" onClick={() => setShowEnquiry(true)}>
              Register your interest <ArrowUpRight size={17} />
            </button>
          </div>
          <div className="membership-panel-image">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=85"
              alt="Luxury modern home"
            />
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="eyebrow">
          <span className="eyebrow-line" />
          YOUR NEXT ADDRESS STARTS HERE
        </div>
        <h2>
          Let's find
          <br />
          <em>your somewhere.</em>
        </h2>
        <button className="button-orange" onClick={() => setShowEnquiry(true)}>
          Start a conversation <ArrowUpRight size={17} />
        </button>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#" className="brand footer-logo">
              PROPERTY<span>.</span>EXPERTO
            </a>
            <p>
              A fresh perspective on property.
              <br />
              Discover a place that feels like yours.
            </p>
            <a className="social-link" href="https://instagram.com" target="_blank" rel="noreferrer">
              <Instagram size={17} /> Instagram
            </a>
          </div>

          <div className="footer-column">
            <span>EXPLORE</span>
            <a href="#properties">Buy property</a>
            <a href="#properties">Rent property</a>
            <a href="#properties">Commercial</a>
          </div>

          <div className="footer-column">
            <span>EXPERTO</span>
            <a href="#about">Our approach</a>
            <a href="#experience">The experience</a>
            <a href="#membership">Membership</a>
          </div>

          <div className="footer-column">
            <span>GET IN TOUCH</span>
            <a href="mailto:hello@propertyexperto.in">hello@propertyexperto.in</a>
            <a href="#about">Gurgaon, India</a>
            <button onClick={() => setShowEnquiry(true)}>List your property</button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 PROPERTY EXPERTO. ALL RIGHTS RESERVED.</span>
          <span>MADE FOR THE WAY YOU WANT TO LIVE.</span>
          <a href="#">BACK TO TOP ↑</a>
        </div>
      </footer>

      {selectedProperty && (
        <div className="modal-backdrop" onClick={() => setSelectedProperty(null)}>
          <div className="property-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProperty(null)}>
              <X size={20} />
            </button>
            <img src={selectedProperty.image} alt={selectedProperty.name} />
            <div className="modal-content">
              <span className="property-type">{selectedProperty.type}</span>
              <h2>{selectedProperty.name}</h2>
              <p><MapPin size={15} /> {selectedProperty.location}</p>
              <strong>{selectedProperty.price}</strong>
              <p className="modal-disclaimer">
                This is an illustrative sample listing for the website design.
                Property details and pricing have not been verified.
              </p>
              <button className="button-orange" onClick={() => {
                setSelectedProperty(null);
                setShowEnquiry(true);
              }}>
                Enquire about this property <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {showEnquiry && (
        <div className="modal-backdrop" onClick={() => setShowEnquiry(false)}>
          <div className="enquiry-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowEnquiry(false)}>
              <X size={20} />
            </button>
            <div className="eyebrow dark-eyebrow">LET'S CONNECT</div>
            <h2>Start a conversation.</h2>
            <p>
              This enquiry form is currently a visual demo. Contact
              hello@propertyexperto.in to get in touch.
            </p>
            <a className="button-orange" href="mailto:hello@propertyexperto.in">
              Email Property Experto <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </main>
  );
}

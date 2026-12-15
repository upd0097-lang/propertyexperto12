
"use client";

import { useMemo, useState } from "react";

const properties = [
  {
    id: 1,
    title: "Luxury 4 BHK Apartment",
    location: "Golf Course Road, Gurgaon",
    price: "₹4.85 Cr",
    type: "Buy",
    beds: "4 Beds",
    area: "2,850 sq.ft.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
    tag: "Featured",
  },
  {
    id: 2,
    title: "Contemporary Designer Villa",
    location: "DLF Phase 2, Gurgaon",
    price: "₹8.2 Cr",
    type: "Buy",
    beds: "5 Beds",
    area: "4,200 sq.ft.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000",
    tag: "Premium",
  },
  {
    id: 3,
    title: "Modern 3 BHK Residence",
    location: "Sector 150, Noida",
    price: "₹38,000 / month",
    type: "Rent",
    beds: "3 Beds",
    area: "1,850 sq.ft.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000",
    tag: "New",
  },
];

const plans = [
  {
    name: "Essential",
    price: "Free",
    description: "Get started with property listing.",
    features: ["Create your profile", "Basic property listing", "Standard visibility"],
  },
  {
    name: "Priority",
    price: "₹2,499",
    period: "/ month",
    description: "For active owners and brokers.",
    features: ["Priority listing placement", "More property photos", "Featured profile", "Enquiry management"],
    featured: true,
  },
  {
    name: "Signature",
    price: "₹9,999",
    period: "/ month",
    description: "For premium property professionals.",
    features: ["Premium listing visibility", "Dedicated profile showcase", "Priority support", "Advanced promotion"],
  },
];

export default function HomePage() {
  const [purpose, setPurpose] = useState("Buy");
  const [location, setLocation] = useState("");
  const [keyword, setKeyword] = useState("");

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesPurpose = property.type === purpose;
      const matchesLocation =
        !location ||
        property.location.toLowerCase().includes(location.toLowerCase());
      const matchesKeyword =
        !keyword ||
        property.title.toLowerCase().includes(keyword.toLowerCase());

      return matchesPurpose && matchesLocation && matchesKeyword;
    });
  }, [purpose, location, keyword]);

  return (
    <main>
      <header className="site-header">
        <a href="/" className="brand">
          PROPERTY<span>EXPERTO</span>
          <small>PROPERTY. WITH PERSPECTIVE.</small>
        </a>

        <nav className="main-nav">
          <a href="#properties">Explore</a>
          <a href="#membership">Membership</a>
          <a href="#advertise">Advertise</a>
          <a href="#about">About</a>
        </nav>

        <div className="header-actions">
          <a className="login-link" href="#join">Log in</a>
          <a className="button button-dark" href="#join">List your property ↗</a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-content">
          <div className="eyebrow light-eyebrow">
            <span /> A MORE CONSIDERED WAY TO FIND PROPERTY
          </div>

          <h1>
            Find a place.
            <br />
            Discover a <em>possibility.</em>
          </h1>

          <p>
            Exceptional homes, considered spaces and better property
            decisions. Explore a curated marketplace built around you.
          </p>

          <div className="search-panel">
            <div className="search-tabs">
              {["Buy", "Rent", "Commercial"].map((item) => (
                <button
                  key={item}
                  className={purpose === item ? "active" : ""}
                  onClick={() => setPurpose(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="search-fields">
              <label>
                LOCATION
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Gurgaon, Delhi, Noida..."
                />
              </label>

              <label>
                PROPERTY
                <input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Apartment, villa..."
                />
              </label>

              <button
                className="button button-orange search-button"
                onClick={() =>
                  document.getElementById("properties")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
              >
                Search properties ↗
              </button>
            </div>
          </div>

          <div className="hero-footnote">
            <span>01 — CURATED DISCOVERY</span>
            <span>DELHI NCR · GURGAON · NOIDA</span>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <span>PROPERTY, WITHOUT THE NOISE.</span>
        <span>Thoughtfully presented</span>
        <span>Built for real decisions</span>
        <span>Made for modern India</span>
      </section>

      <section className="section" id="properties">
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE PROPERTY EDIT</div>
            <h2>Spaces worth <em>discovering.</em></h2>
            <p>
              A considered selection of properties across the most
              sought-after neighbourhoods.
            </p>
          </div>
          <a className="text-link" href="/buy">Explore all properties ↗</a>
        </div>

        <div className="property-grid">
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property) => (
              <article className="property-card" key={property.id}>
                <div className="property-image">
                  <img src={property.image} alt={property.title} />
                  <span className="property-tag">{property.tag}</span>
                  <button className="save-button" aria-label="Save property">
                    ♡
                  </button>
                </div>
                <div className="property-info">
                  <div className="property-price">{property.price}</div>
                  <h3>{property.title}</h3>
                  <p className="property-location">⌖ {property.location}</p>
                  <div className="property-meta">
                    <span>{property.beds}</span>
                    <span>{property.area}</span>
                    <span>{property.type}</span>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <p>No sample properties match those filters. Try another search.</p>
          )}
        </div>
        <p className="demo-note">
          Sample listings for design preview. Real listings will appear after
          the property database is connected.
        </p>
      </section>

      <section className="locality-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">EXPLORE BY LOCATION</div>
            <h2>Know the <em>neighbourhood.</em></h2>
          </div>
          <p>Find the right address, not just the right property.</p>
        </div>

        <div className="locality-grid">
          {[
            ["Golf Course Road", "GURGAON", "01"],
            ["DLF Phase 1–5", "GURGAON", "02"],
            ["Sector 150", "NOIDA", "03"],
            ["Greater Kailash", "NEW DELHI", "04"],
          ].map(([name, city, number]) => (
            <a href="/buy" className="locality-item" key={number}>
              <span>{number} / {city}</span>
              <h3>{name}</h3>
              <b>↗</b>
            </a>
          ))}
        </div>
      </section>

      <section className="value-section" id="about">
        <div className="value-intro">
          <div className="eyebrow light-eyebrow">THE EXPERTO DIFFERENCE</div>
          <h2>
            Property is personal.
            <br />
            Finding it should <em>feel that way.</em>
          </h2>
        </div>
        <div className="value-grid">
          <div>
            <span>01</span>
            <h3>Curated discovery</h3>
            <p>Explore thoughtfully presented properties instead of endless noise.</p>
          </div>
          <div>
            <span>02</span>
            <h3>Better information</h3>
            <p>Clear property details, photographs and useful neighbourhood context.</p>
          </div>
          <div>
            <span>03</span>
            <h3>Direct connections</h3>
            <p>Bring property seekers and listing professionals closer together.</p>
          </div>
        </div>
      </section>

      <section className="membership-section" id="membership">
        <div className="section-heading">
          <div>
            <div className="eyebrow">GROW WITH EXPERTO</div>
            <h2>Your listings. <em>More visibility.</em></h2>
            <p>
              Membership options for property owners and brokers who want
              to showcase their properties.
            </p>
          </div>
        </div>

        <div className="plan-grid">
          {plans.map((plan) => (
            <article
              className={`plan-card ${plan.featured ? "plan-featured" : ""}`}
              key={plan.name}
            >
              <div className="eyebrow">{plan.name.toUpperCase()} PLAN</div>
              <h3>{plan.price}<small>{plan.period || ""}</small></h3>
              <p>{plan.description}</p>
              <div className="plan-divider" />
              {plan.features.map((feature) => (
                <div className="plan-feature" key={feature}>
                  <span>✓</span> {feature}
                </div>
              ))}
              <a className={`button ${plan.featured ? "button-orange" : "button-outline"}`} href="#join">
                Choose {plan.name} ↗
              </a>
            </article>
          ))}
        </div>
        <p className="demo-note">
          Membership display only. Payment and listing limits will be connected
          after the plans and payment gateway are configured.
        </p>
      </section>

      <section className="advertise-section" id="advertise">
        <div>
          <div className="eyebrow light-eyebrow">FOR DEVELOPERS & BRANDS</div>
          <h2>Make your next project <em>impossible to miss.</em></h2>
          <p>
            Reach people actively exploring property. Promote projects,
            showcase developments and create meaningful visibility.
          </p>
          <a className="button button-orange" href="mailto:hello@propertyexperto.in">
            Discuss advertising ↗
          </a>
        </div>
        <div className="advertise-mark">PE<span>®</span></div>
      </section>

      <section className="join-section" id="join">
        <div className="eyebrow">YOUR NEXT MOVE STARTS HERE</div>
        <h2>Let's find your <em>place in property.</em></h2>
        <p>Whether you're searching, listing or building, there's room for you here.</p>
        <a className="button button-dark" href="mailto:hello@propertyexperto.in">
          Get in touch ↗
        </a>
      </section>

      <footer className="footer">
        <div className="brand footer-brand">
          PROPERTY<span>EXPERTO</span>
          <small>PROPERTY. WITH PERSPECTIVE.</small>
        </div>
        <p>© 2026 Property Experto. All rights reserved.</p>
        <div>
          <a href="/buy">Buy</a>
          <a href="/rent">Rent</a>
          <a href="#membership">Membership</a>
          <a href="#advertise">Advertise</a>
        </div>
      </footer>
    </main>
  );
}

import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../styles/SoilScienceGuide.css';

export default function SoilScienceGuide() {
  const observerRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('.fade-in-section');
    sections.forEach((el) => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  return (
    <div className="soil-layout">
      {/* Back Button */}
      <Link to="/care" className="back-to-care">
        <span className="material-symbols-outlined">arrow_back</span>
        Back to Care Guides
      </Link>

      {/* Hero Section */}
      <section className="soil-hero">
        <div className="soil-hero-bg" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCExHIwMTHG5nK4MXCx-IQXW7zE6BlBgVa5_CEVFXPHQwd0Aba8vrOH9xufbFwX9pM3VhVY4zHO0NYUXj0Cp_ypwFZDbZboVV4cTbWvTCYB8nk1uI0hrDPU-rd-46XlGF148zhzsyCq-lPVTCGO72Iw4Ui50tIXwMoiYRp3tDduEaG3oaM4E1SCcD8t3OWG3Gtq5vV_T7gQwJQG3_hRYF81jgta59CoEb79ytTySTjcz6YNWoppwwtFILIUBW_N5qzjq1EB1U4hOW50')" }}></div>
        <div className="soil-hero-overlay"></div>
        <div className="soil-hero-content">
          <span className="font-label-md uppercase tracking-widest" style={{ display: 'block', marginBottom: '16px', opacity: 0.9 }}>Botanical Masterclass</span>
          <h1 className="font-display-lg">Soil Science:<br />The Foundation of Growth</h1>
          <p className="font-body-lg italic" style={{ color: 'var(--surface-cream)', opacity: 0.9, marginTop: '24px' }}>Understanding the subterranean ecosystem is the first step toward master-level botanical care.</p>
        </div>
        <div className="soil-hero-bounce-arrow">
          <span className="material-symbols-outlined" style={{ fontSize: '36px' }}>keyboard_double_arrow_down</span>
        </div>
      </section>

      {/* Intro Text */}
      <section className="soil-intro fade-in-section">
        <div className="soil-intro-content">
          <h2 className="font-headline-lg" style={{ marginBottom: '24px' }}>Replicating Nature</h2>
          <p className="font-body-lg">
            "In the wild, plants don't live in pots. Replicating the physical and chemical properties of their native forest floors is the secret to thriving indoor foliage." By understanding the physics of drainage and the chemistry of nutrients, we can create environments where roots don't just survive—they thrive.
          </p>
        </div>
      </section>

      {/* Module 01: Substrate */}
      <section className="soil-module-1 fade-in-section">
        <div className="soil-module-1-header">
          <span className="font-label-md text-label-md" style={{ color: 'var(--terracotta-accent)', display: 'block', marginBottom: '8px' }}>Module 01</span>
          <h2 className="font-headline-lg">Aroid Mix Essentials</h2>
        </div>
        <div className="soil-bento-grid">
          {/* Featured Item */}
          <div className="soil-bento-item soil-bento-featured">
            <div className="soil-bento-img-wrapper">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3BQbwRlN8UnKToAQQ8qWlF920GCvdpyYd9fUvTg4qYuk2G4TmThtYRm3nu_kvCU5mExgFrL4bmBMVkWB8dhN-hqIk31YGi9wkZViAQ6QXD9wtHAB01QMzYQYwJ0G4FMDm5z4p7Xos3GFtxECruvPxmhnEztN8_JvknMyYs6RElQSbNXe8-aORwp0VzolMU9bfgAzH6OY1KEpaJyTg3z-wZISSEDWYlbJ03u8I_ncJWFhJEGJs2gIgp7Q0VbnovDZsXbk1YOW01Nez" 
                alt="Chunky soil mix showing bark and perlite" 
              />
            </div>
            <div className="soil-bento-featured-content">
              <span className="aroid-badge font-label-md">Optimal Drainage</span>
              <h3 className="font-headline-md" style={{ color: 'var(--deep-forest)', marginBottom: '16px' }}>The "Chunky" Ideal</h3>
              <p className="font-body-md" style={{ marginBottom: '24px' }}>Tropical plants require a substrate that allows for rapid oxygen flow. This prevents the dreaded anaerobic conditions of root rot while maintaining consistent humidity.</p>
              <ul className="aroid-mix-list">
                <li><span></span> 40% Orchid Bark</li>
                <li><span></span> 25% Perlite or Pumice</li>
                <li><span></span> 20% Coconut Coir</li>
              </ul>
            </div>
          </div>
          {/* Secondary Items */}
          <div className="soil-bento-secondary-col">
            <div className="soil-bento-item soil-bento-small-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span className="material-symbols-outlined">science</span>
                <span className="font-label-md" style={{ color: 'var(--on-surface-variant)', fontSize: '10px' }}>PH BALANCE</span>
              </div>
              <div>
                <h3 className="font-headline-md" style={{ fontSize: '24px', marginBottom: '8px' }}>Acidic Foundation</h3>
                <p className="font-body-md">Most indoor plants prefer 5.5 - 6.5 pH. Peat and pine bark naturally help maintain these levels.</p>
              </div>
            </div>
            <div className="soil-bento-item soil-bento-small-card soil-bento-small-card-dark">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span className="material-symbols-outlined">filter_vintage</span>
                <span className="font-label-md" style={{ color: 'var(--surface-variant)', fontSize: '10px' }}>PURIFICATION</span>
              </div>
              <div>
                <h3 className="font-headline-md" style={{ fontSize: '24px', marginBottom: '8px' }}>Charcoal Filters</h3>
                <p className="font-body-md" style={{ opacity: 0.8 }}>Activated charcoal filters impurities and prevents odors in closed setups or terrariums.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Module 02: Drainage vs Retention */}
      <section className="soil-module-2 fade-in-section">
        <div className="soil-module-2-container">
          <div className="soil-module-2-grid">
            <div className="drainage-retention-content">
              <span className="font-label-md text-label-md" style={{ color: 'var(--terracotta-accent)', display: 'block', marginBottom: '8px' }}>Module 02</span>
              <h2 className="font-headline-lg">Drainage vs Retention</h2>
              <p className="font-body-lg">The central tension in soil science is balancing the plant's need for constant moisture with the danger of standing water.</p>
              <div className="drainage-retention-list">
                <div className="drainage-retention-item drainage-retention-item-high">
                  <h4 className="font-headline-md" style={{ fontSize: '24px', marginBottom: '8px' }}>High Drainage</h4>
                  <p className="font-body-md">Best for: Succulents, Orchids. Mixes dry within 3-4 days.</p>
                </div>
                <div className="drainage-retention-item drainage-retention-item-retention">
                  <h4 className="font-headline-md" style={{ fontSize: '24px', marginBottom: '8px' }}>High Retention</h4>
                  <p className="font-body-md">Best for: Ferns, Calatheas. Holds moisture for 7-10 days.</p>
                </div>
              </div>
            </div>
            <div className="soil-module-2-img-card">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAaF-o2BiDZ2nT1tXUeoKdQysdqn-P8T30kwf394JPnsatdWR8C2QDqNIH6ZayZqPgxfFv9OW7uvxskZs0BSpEUWoHbCqtPuxP6zeTUbipoHvbTyPeVKepd3qdw1TSfeco3U51tx8W1l39csUlNf__7Xgs-wIC_-iDMCyP9HRrsegeaTmJQoZA9sgEltFPsG7YNOtJegqsflvVfDEtlp8es2Uwi7iiDBIXuzmW7DPAAjcN6l-bFfIAxKDHwa3ajqphhugL95xVVApb" 
                alt="Testing soil water drainage" 
              />
              <div className="soil-module-2-overlay"></div>
              <div className="soil-module-2-quote">"Water should run clear through the bottom within 5 seconds of application."</div>
            </div>
          </div>
        </div>
      </section>

      {/* Module 03: When to Fertilize */}
      <section className="soil-module-3 fade-in-section">
        <div className="soil-module-3-header">
          <span className="font-label-md text-label-md" style={{ color: 'var(--terracotta-accent)', display: 'block', marginBottom: '8px' }}>Module 03</span>
          <h2 className="font-headline-lg">When to Fertilize</h2>
          <p className="font-body-lg">Fertilizing is not "feeding"; it is providing the building blocks for the plant to create its own food through photosynthesis.</p>
        </div>
        <div className="fertilizer-grid">
          <div className="fertilizer-card">
            <div className="fertilizer-number-badge">01</div>
            <h3>Active Growth Only</h3>
            <p className="font-body-md">Only fertilize when you see signs of growth—new leaves or roots. Fertilizing dormant plants leads to salt buildup and root burn.</p>
          </div>
          <div className="fertilizer-card">
            <div className="fertilizer-number-badge">02</div>
            <h3>The 1/2 Rule</h3>
            <p className="font-body-md">Most commercial fertilizers are too strong. We recommend using liquid fertilizer at 1/2 the label strength for every other watering.</p>
          </div>
          <div className="fertilizer-card">
            <div className="fertilizer-number-badge">03</div>
            <h3>Flush Monthly</h3>
            <p className="font-body-md">Once a month, water with plain, filtered water until it runs freely from the bottom to wash away excess mineral salts.</p>
          </div>
        </div>
      </section>

      {/* Join Collective */}
      <section className="join-collective fade-in-section">
        <div className="join-card" style={{ backgroundColor: 'var(--deep-forest)', color: 'var(--surface-cream)' }}>
          <h2 className="font-headline-lg" style={{ color: 'white' }}>Join the Verdant Collective</h2>
          <p className="font-body-lg" style={{ opacity: 0.8 }}>Receive monthly care journals, early access to rare plants, and workshop invitations directly to your inbox.</p>
          <form className="join-form" onSubmit={(e) => { e.preventDefault(); alert('Subscribed!'); }}>
            <input className="join-input" style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.2)', color: 'white' }} placeholder="Email Address" type="email" required />
            <button className="join-btn font-label-md" style={{ backgroundColor: 'var(--sage-highlight)', color: 'var(--deep-forest)' }} type="submit">Subscribe</button>
          </form>
        </div>
      </section>

      {/* Up Next Section */}
      <section className="soil-next-section fade-in-section">
        <div className="soil-next-container">
          <div className="soil-next-card-text" style={{ textAlign: 'left' }}>
            <span className="font-label-md">Next in Care Guides</span>
            <h3 className="font-headline-lg" style={{ marginTop: '8px' }}>Hydration: Beyond the Watering Can</h3>
          </div>
          <Link to="/care/watering" className="soil-next-card">
            <div className="soil-next-card-text">
              <span>READ NEXT</span>
              <span>ISSUE NO. 05</span>
            </div>
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

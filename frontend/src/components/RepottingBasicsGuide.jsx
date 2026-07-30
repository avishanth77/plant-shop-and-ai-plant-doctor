import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../styles/RepottingBasicsGuide.css';

export default function RepottingBasicsGuide() {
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
    <div className="repotting-layout">
      {/* Back Button */}
      <Link to="/care" className="back-to-care">
        <span className="material-symbols-outlined">arrow_back</span>
        Back to Care Guides
      </Link>

      {/* Hero Section */}
      <section className="repotting-hero">
        <div className="repotting-hero-bg" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCTCn5DcfahQAriJWxosmeV3hShIcM860wo0s4CHRrp1ESj9kGf3SE3rH9nhB2ROSCyr6F8ISm3qWcJ07WCdaG2SAfeNP9WY92UZeHc7a5fDpeNjXIyqCfPoAC7QVvD28XT4GCLT17yOTmknGpXyGLi4t0-oI1-NvEQ9WAWT9d3GHUVbmJ06HUWBztSU79OulPMlfQ-qMgqZLFg6kBoTELgHJjDh6Iy9Q_ccxDGXymiRSmkWbkANf0fMCzTmeJDpdIaen8cK92Q4R0F')" }}></div>
        <div className="repotting-hero-overlay"></div>
        <div className="repotting-hero-content">
          <span className="font-label-md uppercase tracking-widest" style={{ display: 'block', marginBottom: '16px', opacity: 0.9 }}>Botanical Masterclass</span>
          <h1 className="font-display-lg">Repotting Basics:<br />Room to Breathe</h1>
          <p className="font-body-lg max-w-2xl mx-auto opacity-90" style={{ color: 'var(--surface-cream)', marginTop: '24px' }}>Learn the art of transitioning your botanical companions into new homes, ensuring vitality, structural integrity, and continued growth.</p>
        </div>
        <div className="repotting-hero-bounce-arrow">
          <span className="material-symbols-outlined" style={{ fontSize: '36px' }}>keyboard_double_arrow_down</span>
        </div>
      </section>

      {/* Editorial Intro */}
      <section className="repotting-intro fade-in-section">
        <div className="repotting-intro-content">
          <h2 className="font-headline-lg" style={{ marginBottom: '24px' }}>The Silent Signal for Change</h2>
          <p className="font-body-lg">
            Growth is a quiet, persistent force. Below the surface of your indoor jungle, a complex network of roots is constantly seeking space and nutrients. Repotting is not just a chore; it's a renewal of the pact between caretaker and plant. When growth slows or roots begin to circle the drainage holes, it's time to provide room to breathe.
          </p>
        </div>
      </section>

      {/* Choosing the Right Pot */}
      <section className="repotting-module-1 fade-in-section">
        <div className="repotting-module-1-header">
          <span className="font-label-md text-label-md" style={{ color: 'var(--terracotta-accent)', display: 'block', marginBottom: '8px' }}>Module 01</span>
          <h2 className="font-headline-lg">Choosing the Right Pot</h2>
        </div>
        <div className="repotting-bento-grid">
          {/* Featured: The Rule of Two Inches */}
          <div className="repotting-bento-item repotting-bento-featured">
            <div className="repotting-bento-img-wrapper">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuDwakoAZLLTipeNiWBy_17bZGQ29TyfVup2zmuC1oc6IpD0nH7vxc2mLlVjNoP8PNdm6XZ6QQGcLMWaFCdSzVBQDhc6l17-OAMvBsQmGaVnXIGbVJkZOldyBO02HnjnleDBXNE_QdDxYA3X9BISQ298hyWEjD1lkGdkLU00OLH-YzfuM_ml0kJQadZeqLlW2hOhsPLVJVnSU4S-oDYcowruudOYUmjnyTWbgWwUgk80z4sbMOdS9X7tbK3Fh0ycsuzLexrdEjJTx1" 
                alt="Two pots comparison" 
              />
            </div>
            <div className="repotting-bento-featured-content">
              <span className="sizing-badge font-label-md">Sizing Rule</span>
              <h3 className="font-headline-md" style={{ color: 'var(--deep-forest)', marginBottom: '16px' }}>The Rule of Two Inches</h3>
              <p className="font-body-md" style={{ marginBottom: '24px' }}>Always size up by exactly two inches in diameter. A pot that is too large holds excess moisture, leading to the dreaded "drowning" of delicate roots.</p>
              <Link to="/shop" className="view-pot-link font-label-md">
                VIEW POT COLLECTION <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>
          {/* Secondary Material Guide */}
          <div className="repotting-bento-secondary-col">
            <div className="repotting-bento-item repotting-bento-small-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span className="material-symbols-outlined">texture</span>
                <span className="font-label-md" style={{ color: 'var(--on-surface-variant)', fontSize: '10px' }}>MATERIAL</span>
              </div>
              <div>
                <h3 className="font-headline-md" style={{ fontSize: '24px', marginBottom: '8px' }}>Porosity Matters</h3>
                <p className="font-body-md">Terracotta breathes for succulents, while ceramic retains moisture for tropicals. Choose wisely.</p>
              </div>
            </div>
            <div className="repotting-bento-item repotting-bento-small-card repotting-bento-small-card-dark">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span className="material-symbols-outlined">water_drop</span>
                <span className="font-label-md" style={{ color: 'var(--surface-variant)', fontSize: '10px' }}>VITALITY</span>
              </div>
              <div>
                <h3 className="font-headline-md" style={{ fontSize: '24px', marginBottom: '8px' }}>Drainage Check</h3>
                <p className="font-body-md" style={{ opacity: 0.8 }}>Never compromise on drainage holes. Stagnant water is the primary cause of indoor plant decline.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Seven-Step Ritual */}
      <section className="repotting-module-2 fade-in-section">
        <div className="repotting-module-2-container">
          <div className="repotting-module-2-grid">
            <div className="ritual-content">
              <span className="font-label-md text-label-md" style={{ color: 'var(--terracotta-accent)', display: 'block', marginBottom: '8px' }}>Module 02</span>
              <h2 className="font-headline-lg">The Seven-Step Ritual</h2>
              <div className="font-body-lg">
                <p style={{ marginBottom: '16px' }}>Water your plant 24 hours before repotting to reduce transplant shock. Turn the plant sideways, hold by the stems, and tap the bottom—never pull.</p>
                <p className="ritual-list-title">Preparation Highlights:</p>
                <ul className="ritual-list" style={{ marginTop: '8px' }}>
                  <li><span></span> Sterile Pruning Shears</li>
                  <li><span></span> Fresh Verdant Potting Mix</li>
                  <li><span></span> Hands-on Root Inspection</li>
                </ul>
              </div>
              <button className="ritual-btn font-label-md">GUIDE TO STEPS 5-7</button>
            </div>
            <div className="repotting-module-2-img-card">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7ObToqI1CRtevip93lO4-zgrBDBMTueI1uAgYzaXk1aYwH4RjFlJqvPFxMMZGgzU3zJJCnjRXtuMronnhSzW-k7FTkm5UdzXTGgniV3SZSEuTIJQxFL_37jsKJmU_ksgJ52C3tSsleVlzdJKxT87HHUWAJt8rBR5e5atXJq_m-zcFuP1XRDNViHNzuKLMSoVUi4t7R4hl-SUNGxCF_LEn2N2_V0-gth5IZl0XmgWhb4piUeUoAYrfQ--puwXkt5I_JI6IZIwJ--lK" 
                alt="Repotting process hands-on" 
              />
              <div className="repotting-module-2-overlay"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Post-Potting Recovery */}
      <section className="repotting-module-3 fade-in-section">
        <div className="repotting-module-3-header">
          <span className="font-label-md text-label-md" style={{ color: 'var(--terracotta-accent)', display: 'block', marginBottom: '8px' }}>Module 03</span>
          <h2 className="font-headline-lg">Post-Potting Recovery</h2>
          <p className="font-body-lg">A meditative approach to botanical relocation requires patience during the adjustment phase.</p>
        </div>
        <div className="recovery-grid">
          <div className="recovery-card">
            <div className="recovery-icon-badge">
              <span className="material-symbols-outlined">opacity</span>
            </div>
            <h3>The First Watering</h3>
            <p className="font-body-md">Saturate the soil immediately after potting. This helps "settle" the soil around the roots and eliminates air pockets.</p>
          </div>
          <div className="recovery-card">
            <div className="recovery-icon-badge">
              <span className="material-symbols-outlined">light_mode</span>
            </div>
            <h3>Indirect Sanctuary</h3>
            <p className="font-body-md">Keep your plant in indirect, soft light for 3-5 days. Avoid direct afternoon sun as the plant is focused on root repair.</p>
          </div>
          <div className="recovery-card">
            <div className="recovery-icon-badge">
              <span className="material-symbols-outlined">nutrition</span>
            </div>
            <h3>Hold the Fertilizer</h3>
            <p className="font-body-md">Fresh mix contains nutrients. Wait at least 6 weeks before liquid fertilization to avoid burning recovering roots.</p>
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

      {/* Next in Care Guides Footer */}
      <section className="repotting-next-section fade-in-section">
        <div className="repotting-next-container">
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span className="next-kicker font-label-md">Next in Care Guides</span>
            <Link to="/pest" className="repotting-next-link">
              Pest Management: A Natural Approach <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

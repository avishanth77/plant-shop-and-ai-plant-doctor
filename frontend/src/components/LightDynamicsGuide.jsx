import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../styles/LightDynamicsGuide.css';

export default function LightDynamicsGuide() {
  const observerRef = useRef(null);
  const heroBgRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (heroBgRef.current) {
        heroBgRef.current.style.backgroundPositionY = -(scrolled * 0.15) + 'px';
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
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
    <div className="light-layout">
      {/* Back Button */}
      <Link to="/care" className="back-to-care">
        <span className="material-symbols-outlined">arrow_back</span>
        Back to Care Guides
      </Link>

      {/* Hero Section */}
      <header className="light-hero">
        <div className="light-hero-bg-wrapper">
          <div 
            ref={heroBgRef}
            className="light-hero-bg" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCVavgbx4OCHRfq8PD8qG2xv6oZTIY2OjVY6Nrzzh0lS_rFqcoCasy3BU26mraSTF4M_wbO5Dim73NW5D_cVkwNJQxb2493cw6kikv97tU0-D03PdMxWutcxTgLTb4V5Cr9cxDvNR99sjBlR_J_Z8uOIjuFNbVMC3SK-XM6yYHAnEr2sPM5yGK7ACss1AeF7_vbU4dcAA74cx4MUtku8QmoKjiYY_Xz9iQpK_wF80c-c75gq_F9HsY4pX6PRTEfDVfI-9srzdG74oUg')" }}
            title="A dramatic close-up of a large Monstera Deliciosa leaf catching sharp, high-contrast sunlight"
          ></div>
          <div className="light-hero-overlay"></div>
        </div>
        <div className="light-hero-content">
          <div className="light-hero-content-inner">
            <span className="light-hero-kicker">Advanced Botanical Theory</span>
            <h1 className="font-display-lg">Light Dynamics: Mastering the Spectrum</h1>
            <p className="font-body-lg" style={{ color: 'rgba(251, 249, 244, 0.9)', marginBottom: '40px' }}>
              Beyond simple placement. Explore the physics of photosynthesis and learn how to navigate the intricate dance of lumens, shadows, and seasonal shifts.
            </p>
            <a href="#content" className="begin-masterclass-link">
              BEGIN THE MASTERCLASS
              <span className="material-symbols-outlined">arrow_downward</span>
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        {/* Module 1: Understanding Light Intensity */}
        <section className="light-module-1 fade-in-section">
          <div className="light-module-1-grid">
            <div className="light-meter-wrapper">
              <div 
                className="light-meter-img" 
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA3R34G4Fw5KWbMAXj9fNDJpsD6MHxtsJefOMpO_rkef8aNpZr_BQh4KPsUQfBcooHjgW33odrh3QbtXXnr0oOKBKhIltUHtR1VukE5rUc9PPfE_01ByqjpVAPjldXBSCFjbqDb7p6jsVEjUfSuaZDzePTan51nJVfdwbeyu3gVVAjbez_c4JNIQ-zJIv6nKbBoDVeleEBJhGYf1ntBP6LPifJzq4OwdjRGAhuf93ea5UKCr86prt7_uVaOzVmzMQdWNzd889fBPsaW')" }}
                title="A professional botanical light meter next to a vibrant Pothos plant"
              ></div>
              <div className="lux-badge">
                <span className="font-label-md">LUX &amp;<br />FOOTCANDLES</span>
              </div>
            </div>
            <div className="light-module-1-text">
              <span className="module-kicker font-label-md">MODULE 01</span>
              <h3 className="font-headline-lg" style={{ color: 'var(--deep-forest)', marginBottom: '24px' }}>Understanding Light Intensity</h3>
              <p className="font-body-lg" style={{ color: 'var(--on-surface-variant)', marginBottom: '16px', lineHeight: '1.7' }}>
                Light is not a static element; it is a measurable energy source. To truly master the indoor jungle, one must move beyond the vague terms of 'bright' or 'low' and embrace the precision of Lux and Foot-candles.
              </p>
              <div className="light-intensity-features">
                <div className="light-feature-card">
                  <span className="material-symbols-outlined">flare</span>
                  <div>
                    <h4 className="font-label-md">QUANTIFYING ENERGY</h4>
                    <p className="font-body-md">One Foot-candle represents the light of one candle from one foot away. Most tropicals thrive between 200 and 400 fc.</p>
                  </div>
                </div>
                <div className="light-feature-card">
                  <span className="material-symbols-outlined">architecture</span>
                  <div>
                    <h4 className="font-label-md">THE INVERSE SQUARE LAW</h4>
                    <p className="font-body-md">Intensity decreases exponentially with distance. Moving a plant two feet from a window reduces light by 75%.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Module 2: The Endurance Zone */}
        <section className="light-module-2 fade-in-section">
          <div className="light-module-2-container">
            <div className="light-module-2-header">
              <span className="font-label-md" style={{ color: 'var(--sage-highlight)', marginBottom: '8px', display: 'block' }}>MODULE 02</span>
              <h3 className="font-headline-lg text-headline-lg" style={{ color: 'white', marginBottom: '16px' }}>The Endurance Zone</h3>
              <p className="font-body-lg">
                Every plant has a biological threshold. Understanding the difference between 'surviving' and 'thriving' requires mapping your space into distinct endurance zones.
              </p>
            </div>
            <div className="endurance-grid">
              {/* Low Light Card */}
              <div className="endurance-card">
                <div 
                  className="endurance-card-img" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuABkIqGfgd7GaFbm5TP5a_8_mRQgVO2weShiICuOLcPKtXufQlUZIdUS0LbR30QATn9muQeajc7wxIBf0RNxlTCYpOqHb89G8dW21qJgpU4B1VijjqTomZNZfBOkz5St8FNPKOyh3NnQ1r-nsxoQiS4rqyA2KDtx7lNlO_AMfCauiiyrnE1oaQ9sAOlfrzGdhLxvoulQOqiiy0Bt5Lq_W2GSfZyDaBP3DnqECmU-qj0--0PNC-QebhYhxXgZJ2Rjv4saGqA4YFQUgxI')" }}
                  title="ZZ plant in a dimly lit corner"
                ></div>
                <h4>Deep Shade Resilience</h4>
                <p className="font-body-md">
                  Commonly referred to as 'low light,' this zone provides roughly 50-100 foot-candles. Plants here, like the Sansevieria or ZZ, slow their metabolism to conserve energy, demanding significantly less water.
                </p>
                <div className="endurance-badge">
                  <span className="material-symbols-outlined">visibility_off</span>
                  <span>MINIMAL GROWTH STATE</span>
                </div>
              </div>
              {/* Bright Indirect Card */}
              <div className="endurance-card">
                <div 
                  className="endurance-card-img" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC_Psc4WfzNdsPSR4nLJfLje8OMWsHsKInZSuUx-yyFLzeARc-KfCcsj6oNB7byoh94cLUkrjiUrRDOSubJvdki1J3vGY7zbORgdKL_9egRpQrh3HsT3UDCZ8CCrH-MOxbTIIdE7H_ARVGWrRsi5dsJAgtb857XaXAKm-32YAmHAAcYij5vMMCksR5RRh1HsvDK3scVYAcZV4J-P4qlWjeAW41JsEKIdq7IpTK75uQcV78RwKsfF5Wemp78Z-xRdNyc_BI5XRcdapZY')" }}
                  title="Lush plants in diffused bright sunroom light"
                ></div>
                <h4>Luminous Diffusion</h4>
                <p className="font-body-md">
                  The gold standard of indoor gardening. 400-800 foot-candles. This zone provides enough energy for rapid foliar development and flowering without the thermal stress of direct radiation.
                </p>
                <div className="endurance-badge">
                  <span className="material-symbols-outlined">wb_sunny</span>
                  <span>OPTIMAL PHOTOSYNTHESIS</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Module 3: Signs of Scorching */}
        <section className="light-module-3 fade-in-section">
          <div className="light-module-3-grid">
            <div className="scorching-list-col">
              <span className="module-kicker font-label-md">MODULE 03</span>
              <h3 className="font-headline-lg" style={{ color: 'var(--deep-forest)', marginBottom: '24px' }}>The Anatomy of Solar Stress</h3>
              <p className="font-body-lg" style={{ color: 'var(--on-surface-variant)', marginBottom: '40px', lineHeight: '1.7' }}>
                Too much of a good thing leads to cellular destruction. Learn to identify the silent warnings before permanent damage occurs.
              </p>
              <ul className="scorching-list">
                <li className="scorching-list-item">
                  <div className="scorching-icon-wrapper">
                    <span className="material-symbols-outlined">warning</span>
                  </div>
                  <div>
                    <h5 className="font-label-md">CHLOROPHYLL BLEACHING</h5>
                    <p className="font-body-md">Leaves appear washed out or silvery, a sign that the light intensity is breaking down the plant's green pigment.</p>
                  </div>
                </li>
                <li className="scorching-list-item">
                  <div className="scorching-icon-wrapper">
                    <span className="material-symbols-outlined">format_underlined</span>
                  </div>
                  <div>
                    <h5 className="font-label-md">CRISPY MARGINS</h5>
                    <p className="font-body-md">The outermost edges of the leaves turn brown and brittle as the plant fails to transport water fast enough to cool the surface.</p>
                  </div>
                </li>
                <li className="scorching-list-item">
                  <div className="scorching-icon-wrapper">
                    <span className="material-symbols-outlined">local_fire_department</span>
                  </div>
                  <div>
                    <h5 className="font-label-md">LOCALIZED SCORCHING</h5>
                    <p className="font-body-md">Circular brown spots that look 'burnt' are typical of water droplets acting as magnifying glasses under direct sun.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="scorching-images-col">
              <div 
                className="scorching-img-1" 
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDYK0r2QJktZFbmLT3dCDyjAj5BxnD70ASm9cRDAdUIbxKoYtZ3KlEfiIloqIfl9ROXeuQHgw_Pu46ikzfTxe9CHS0vUDxlH9uykTm2NCdhp5h75fRzA4OETpsOPcGyUvC-QHjrBMR1-Ptn6_sC7KOl1dtvRSgT1Yzu6lsL2JbvUhTTGzeyitdj99sanxFEFraZhvKG9bUq-gHZYexMsAOl_EhN3PXeOUOUaNCezo7cPErUm1KeMuTyLeVyk5vqzG5iddzra2n8NjPl')" }}
                title="Sun-bleached Calathea leaf close-up"
              ></div>
              <div className="scorching-img-2-wrapper">
                <div 
                  className="scorching-img-2" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBEGMaf3x9v9wM2uv9x_uBtfeqYRrW0w_EkB-NB2MM7GVre5rrwKBUqxPdboAu3JYOC33tyNxDxavxyL1kDGwyALl62dZM5_nyKUiABLebvTQlEA62Ka2QrH0oQojJmRKRMSRgLPvHFayepLPadLMNmutLW3a111jxzy9dieB4vS6iVjSWs35ZhfOHnOWK1WsTntrFk5xGl2e8kUdDmL2eaP0uc8-8_loRvkvXfpwDwM3jcSXrXDdapNoHExGOmKkE6EnBvn69kPMdr')" }}
                  title="Monstera leaf with crispy edges"
                ></div>
                <div className="pro-tip-card">
                  <span className="material-symbols-outlined">science</span>
                  <h4>Pro Tip: The Back-of-Hand Test</h4>
                  <p>Place your hand where the plant sits. If the sun feels warm on your skin after 60 seconds, it's too hot for most tropicals.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Masterclass CTA */}
        <section className="masterclass-cta fade-in-section">
          <div className="masterclass-cta-container">
            <div className="cta-badge-outer">
              <div className="cta-badge-inner">MASTERCLASS SERIES</div>
            </div>
            <h2 className="font-display-lg">The Science of Indoor Gardening</h2>
            <p className="font-body-lg">
              Take the next step in your botanical journey. Our 8-part Masterclass series covers everything from advanced light dynamics to complex substrate engineering.
            </p>
            <div className="cta-buttons">
              <button className="enroll-btn font-label-md">
                ENROLL IN MASTERCLASS
                <span className="material-symbols-outlined">school</span>
              </button>
              <button className="explore-btn font-label-md">
                EXPLORE ALL GUIDES
                <span className="material-symbols-outlined">auto_stories</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Up Next Section */}
      <section className="next-guide-section fade-in-section">
        <Link to="/care/repotting" className="next-guide-link">
          <div>
            <span className="font-label-md" style={{ color: 'var(--terracotta-accent)' }}>Up Next</span>
            <h3 className="font-headline-lg" style={{ marginTop: '8px' }}>Repotting Basics: Room to Breathe</h3>
          </div>
          <div className="next-guide-arrow">
            <span className="material-symbols-outlined">east</span>
          </div>
        </Link>
      </section>
    </div>
  );
}

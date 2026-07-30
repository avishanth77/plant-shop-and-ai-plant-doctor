import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../styles/WateringGuide.css';

export default function WateringGuide() {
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
    <div className="watering-layout">
      {/* Back Button */}
      <Link to="/care" className="back-to-care">
        <span className="material-symbols-outlined">arrow_back</span>
        Back to Care Guides
      </Link>

      {/* Hero Section */}
      <section className="watering-hero">
        <div className="watering-hero-bg">
          <img 
            className="watering-hero-img" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnIMGYb_O4ZHBrHjLO0ic61aHv9ai3NvK-pKwl5CDcqWN75-LwjZtiXohc1iMDOo4INM6YD3hK3fzY2L925l_0g0Id2rR0GikMx_j0JdY3oWQZLQ2RgbaiMKmBrPKkDdYQcVkTDQJn8FTBbvvZ7peZ4b6D0sSt_IrdT-Iw5RVTlr7Q03GHhMW6d-dN6rHh9Q_UVjNTQxmV4xUkvxupIrXEtWC77Mzrf-alfNiZs4na6wo9F08mffRSYY8lyOLM1xk-z_pl2uLKKTjs" 
            alt="Cinematic close-up of a Monstera Deliciosa leaf with water droplets" 
          />
          <div className="watering-hero-overlay"></div>
        </div>
        <div className="watering-hero-content">
          <span className="watering-hero-kicker">Fundamental Care Series</span>
          <h1 className="font-display-lg">Watering 101:<br />The Soak & Dry Method</h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="watering-intro fade-in-section">
        <h2>The Philosophy of Balanced Hydration</h2>
        <div>
          <p className="font-body-lg">
            Watering is often treated as a chore, but in the botanical world, it is the fundamental rhythm of life. The Soak & Dry method mimics the natural tropical rainfall cycles—periods of intense hydration followed by a restorative drying phase. This approach ensures oxygen reaches the roots while providing ample moisture for cellular growth.
          </p>
          <div className="explore-science-btn">
            <span>Explore the science</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </div>
        </div>
      </section>

      {/* Module 01: The Basics */}
      <section className="watering-module-1 fade-in-section">
        <div className="watering-module-1-container">
          <div className="module-1-card">
            <img 
              className="module-1-img" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnoo1ruXb3hDxWpRYJiV-LHWcOhWI487LQ1y5HeaLwM-OfVFSZ2KYljch_7Bk9gswfZYImqNUtGn_Nvtp7f5nHUjcAG_6VUsg_L-iYE1qTktR3SLgSDDg3pUUX2vNa39oW8EtHtiOhB9LIStPy1ITM-fj9Z7YG2JXAgEmhTYN_owAnTN7Lni1ZD74RWQWgE1_aqsOssZp2vgNZ6RiupjFTAibh61LZjNOlvFUvjQs8OcYJw4PNkav0x6mxCI9mgE7gMgmVrrb23T15" 
              alt="Testing moisture in rich potting soil" 
            />
            <h3 className="font-headline-md">Module 01: The Basics</h3>
            <p className="font-body-md">Before you reach for the watering can, you must understand the two pillars of hydration: soil porosity and drainage capability.</p>
            <ul className="module-1-list">
              <li>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span>Soil should feel like a wrung-out sponge, never mud.</span>
              </li>
              <li>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span>Always use pots with drainage holes to prevent root rot.</span>
              </li>
            </ul>
          </div>
          <div className="module-1-details">
            <div className="module-1-detail-item">
              <h4 className="font-label-md">Substrate Health</h4>
              <p className="font-body-md">Standard potting soil often compacts over time. We recommend a mix of coco coir, pumice, and orchid bark for maximum airflow.</p>
            </div>
            <div className="module-1-detail-item">
              <h4 className="font-label-md">The Finger Test</h4>
              <p className="font-body-md">Insert your finger two inches deep. If it comes out dry, it's time to soak. If damp soil clings to your skin, wait 48 hours.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Module 02: The Technique (Bento Style) */}
      <section className="watering-module-2 fade-in-section">
        <div className="module-2-header">
          <span className="module-2-kicker font-label-md">Module 02</span>
          <h2 className="font-headline-lg">The Technique</h2>
        </div>
        <div className="module-2-grid">
          {/* Step 1 */}
          <div className="module-2-step-1">
            <div className="step-1-img-wrapper">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxXRnRyvMB1iqLkM8OOJgPKLpJxnL7xtEAp-B0aZ2OCzR8wFHMl2IucT3NrnfTD7J_N6H3U4EUMQh9X7p1IzrFPJXTzbGwPzGUvkt9bmXv3u40_i3jU-mPy8u2d0r01ZioQ9Asjk0Qaxc27KZ7yV8VRlOSMZsdB-xNhW-aROngLPoisusvPHiVs69aQVB_Q3WYUMYne3KHHqn7zvt9X6qMwMXRsC2LIl-7AV5sdCcevmKJnHeAZ2pvApQHyR52Hi9L0xOXrVBsNnxO" 
                alt="Watering a plant until saturated" 
              />
            </div>
            <div className="module-2-step-1-content">
              <span className="step-number font-display-lg">01</span>
              <h3 className="font-headline-md">Soak Thoroughly</h3>
              <p className="font-body-md">Pour water evenly around the base until it flows freely from the drainage holes. This ensures all roots have access to moisture, not just the surface level.</p>
            </div>
          </div>
          {/* Step 2 */}
          <div className="module-2-step-2">
            <div>
              <span className="step-2-number font-display-lg">02</span>
              <h3 className="font-headline-md">Drain Completely</h3>
            </div>
            <p className="font-body-md" style={{ opacity: 0.8 }}>Allow the plant to sit in the sink or a tray for 20 minutes. Never let the pot sit in standing water, as this suffocates the roots.</p>
            <span className="material-symbols-outlined step-2-icon">opacity</span>
          </div>
          {/* Step 3 */}
          <div className="module-2-step-3">
            <div>
              <span className="step-number font-display-lg">03</span>
              <h3 className="font-headline-md">The Dry Cycle</h3>
            </div>
            <p className="font-body-md">This is where the magic happens. As the soil dries, it pulls fresh oxygen down into the root zone. Depending on your home's humidity and light, this cycle can take anywhere from 7 to 21 days. Patience is a gardener's greatest tool.</p>
          </div>
        </div>
      </section>

      {/* Module 03: Warning Signs */}
      <section className="watering-module-3 fade-in-section">
        <div className="watering-module-3-container">
          <h2 className="font-headline-lg">Module 03: Warning Signs</h2>
          <div className="warning-grid">
            <div className="warning-item">
              <div className="warning-img-wrapper">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuApoF7VAJLYz6Lmyi7v34Dd0xU8qxWV7tX66fRJyWqFtN-nt9CzplBU-T5Z3xTAunhsypMX-PbRQAGq8Nl2WjQ4QOF4bd2MPZ_xYHNTs95LS1soSQUbk7lkaOmnlD9lDlH1rlNcw9BfIJhTETL41J08GScQYTpU4-oUH8bkKre_wKPgYwCPEqKgObvMA_cnKv8N7GxIRiBKao6FKTFN_HsgDihhI5iVoG4pULI0CG_haEdDke7C5UHU67ZtrbBRO2WnejYBT6h59xwm" 
                  alt="Overwatered leaves showing yellowing edges" 
                />
                <span className="warning-badge badge-overwatered">Overwatered</span>
              </div>
              <h4>The Drowning Leaf</h4>
              <p className="font-body-md">Yellowing lower leaves, mushy stems, and a lingering damp smell from the soil. If the leaves feel soft and limp despite wet soil, you have an overwatering emergency.</p>
            </div>
            <div className="warning-item">
              <div className="warning-img-wrapper">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzcB2S7-zleaPFt78YxEsn8WxxyPQ7Kp40MZ6C3p3Ct8DWP6vWeD-VkwIZwHng0OG8et_QazkQxM4jTnu6lsl7DZtfLmqV9eaFWWtNaAP4_pySIc-G35aoUIbqRtLI9wpZCejkG93gtAZcL9p2KGuVEzTDv6D_DcfGwuIm96-Hn2PoMerpJ0WjFRSaYHUfMNqQKwiiE9Z-fE-tP3U1kQT946QpVsnsksEfRazcrCDaVoROq2ai-Odq6p05WmjkhzHf-on980cZnYvG" 
                  alt="Underwatered leaves showing dry paper-like edge" 
                />
                <span className="warning-badge badge-underwatered">Underwatered</span>
              </div>
              <h4>The Thirsty Leaf</h4>
              <p className="font-body-md">Crispy brown edges, curling leaves, and soil that has pulled away from the sides of the pot. The plant will feel unusually light when lifted.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Collective */}
      <section className="join-collective fade-in-section">
        <div className="join-card">
          <div className="join-card-blur"></div>
          <h2 className="font-headline-lg">Join the Verdant Collective</h2>
          <p className="font-body-lg">Seasonal care tips, early access to rare plant drops, and a monthly botanical editorial delivered to your inbox.</p>
          <form className="join-form" onSubmit={(e) => { e.preventDefault(); alert('Subscribed!'); }}>
            <input className="join-input" placeholder="Your email address" type="email" required />
            <button className="join-btn font-label-md" type="submit">Subscribe</button>
          </form>
        </div>
      </section>

      {/* Up Next Section */}
      <section className="next-guide-section fade-in-section">
        <Link to="/care/soil" className="next-guide-link">
          <div>
            <span className="font-label-md" style={{ color: 'var(--terracotta-accent)' }}>Up Next</span>
            <h3 className="font-headline-lg" style={{ marginTop: '8px' }}>Soil Science: The Invisible Foundation</h3>
          </div>
          <div className="next-guide-arrow">
            <span className="material-symbols-outlined">east</span>
          </div>
        </Link>
      </section>
    </div>
  );
}

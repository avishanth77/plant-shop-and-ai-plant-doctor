import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../styles/PropagationGuide.css';

export default function PropagationGuide() {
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
    <div className="propagation-layout">
      {/* Back Button */}
      <Link to="/care" className="back-to-care">
        <span className="material-symbols-outlined">arrow_back</span>
        Back to Care Guides
      </Link>

      {/* Hero Section */}
      <section className="propagation-hero">
        <div className="propagation-hero-bg" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBg3hd6ejEzeU-MdSNnsLHrxlVn2EpSf9tuB28iPF-R7-IKeRU7B_kwvALqP4KYaiNYrZeJtiVGs45dd20pDWd2S8X2pV1QzeE4LdxE1yJQjr5JKfTnorJzPi4KBaS2dOpbrF14CTJodS0X1X6zMR4SztSc_ilFbs0Q3eLpGqdaoBTtf0NrnAvU8adSPUO9rJIzZya_3Aa4PkhgUWF2oH-zC2VGNJtt2uqrkSYigx452kjlbBpyX-N6XsgdpgovmMI2FQdhqeccyANW')" }}></div>
        <div className="propagation-hero-overlay"></div>
        <div className="propagation-hero-content">
          <span className="font-label-md uppercase tracking-widest" style={{ display: 'block', marginBottom: '16px', opacity: 0.9 }}>Botanical Reproduction</span>
          <h1 className="font-display-lg">Propagation:<br />Multiplying Your Collection</h1>
          <p className="font-body-lg italic" style={{ color: 'var(--surface-cream)', opacity: 0.9, marginTop: '24px' }}>Multiply your botanical companions and expand your indoor jungle for free.</p>
        </div>
        <div className="propagation-hero-bounce-arrow">
          <span className="material-symbols-outlined" style={{ fontSize: '36px' }}>keyboard_double_arrow_down</span>
        </div>
      </section>

      {/* Intro Section */}
      <section className="propagation-intro fade-in-section">
        <div className="propagation-intro-content">
          <h2 className="font-headline-lg" style={{ marginBottom: '24px' }}>Unlocking Nature's Blueprint</h2>
          <p className="font-body-lg">
            Every houseplant contains the genetic instructions to clone itself. Propagation is the art of tapping into this regenerative potential. By taking a simple cutting or dividing a dense clump, you can trigger hormonal changes that stimulate root growth, resulting in an entirely new, self-sustaining plant.
          </p>
        </div>
      </section>

      {/* Module 01: Water Propagation */}
      <section className="propagation-module-1 fade-in-section">
        <div className="propagation-module-1-header">
          <span className="font-label-md text-label-md" style={{ color: 'var(--terracotta-accent)', display: 'block', marginBottom: '8px' }}>Module 01</span>
          <h2 className="font-headline-lg">Water Propagation</h2>
        </div>
        <div className="propagation-bento-grid">
          {/* Featured Item */}
          <div className="propagation-bento-item propagation-bento-featured">
            <div className="propagation-bento-img-wrapper">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFVfvdRniT9DoEcqEAygDsMzK01X7-ZuVvA7WcUs9GhiGhgN-aN2xpgQA1zP1u03_8pR4nhb_XzchWYU0LmytM15hcH3S6luoSP3DIf7rtP96RoRwKQdcJYl1YOqEvLAQKxK0TVPRvcnv976EtO_ueOud5-fp04Aj5NsWA9OQeWLbD3zw_GuqmD5KF1dEdjAGctatVCAOEZlf01-i6jwy_VIcv7dcyxoKDnNLMiD9pWPOztWcInGBW-VHNMFHmpJlAhj0mDAMefRpk" 
                alt="Green stem cuttings in clear glass jars on a windowsill" 
              />
            </div>
            <div className="propagation-bento-featured-content">
              <span className="aroid-badge font-label-md">Easiest Method</span>
              <h3 className="font-headline-md" style={{ color: 'var(--deep-forest)', marginBottom: '16px' }}>The Stem Cutting</h3>
              <p className="font-body-md" style={{ marginBottom: '24px' }}>Water propagation is visually rewarding because you can watch the roots develop in real time. It is highly successful for trailing plants like Pothos, Philodendrons, and Monsteras.</p>
              <ul className="aroid-mix-list">
                <li><span></span> Find a node (the bump where leaves attach to the stem)</li>
                <li><span></span> Cut 1/4 inch below the node using clean shears</li>
                <li><span></span> Submerge the node in clean, filtered water</li>
              </ul>
            </div>
          </div>
          {/* Secondary Column */}
          <div className="propagation-bento-secondary-col">
            <div className="propagation-bento-item propagation-bento-small-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span className="material-symbols-outlined">waves</span>
                <span className="font-label-md" style={{ color: 'var(--on-surface-variant)', fontSize: '10px' }}>MAINTENANCE</span>
              </div>
              <div>
                <h3 className="font-headline-md" style={{ fontSize: '24px', marginBottom: '8px' }}>Refresh Weekly</h3>
                <p className="font-body-md">Change the water every 5–7 days to prevent bacterial buildup and replenish dissolved oxygen levels, which roots need to breathe.</p>
              </div>
            </div>
            <div className="propagation-bento-item propagation-bento-small-card propagation-bento-small-card-dark">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span className="material-symbols-outlined">wb_sunny</span>
                <span className="font-label-md" style={{ color: 'var(--surface-variant)', fontSize: '10px' }}>PLACEMENT</span>
              </div>
              <div>
                <h3 className="font-headline-md" style={{ fontSize: '24px', marginBottom: '8px' }}>Indirect Light</h3>
                <p className="font-body-md" style={{ opacity: 0.8 }}>Place your propagation vessel in bright, indirect light. Direct sunlight will overheat the water and encourage algae growth.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Module 02: Soil Propagation */}
      <section className="propagation-module-2 fade-in-section">
        <div className="propagation-module-2-container">
          <div className="propagation-module-2-grid">
            <div className="drainage-retention-content">
              <span className="font-label-md text-label-md" style={{ color: 'var(--terracotta-accent)', display: 'block', marginBottom: '8px' }}>Module 02</span>
              <h2 className="font-headline-lg">Soil & Leaf Propagation</h2>
              <p className="font-body-lg">Some plants root more vigorously when placed directly in soil or moss. This is the preferred method for succulents, snake plants, and begonias.</p>
              <div className="drainage-retention-list">
                <div className="drainage-retention-item drainage-retention-item-high">
                  <h4 className="font-headline-md" style={{ fontSize: '24px', marginBottom: '8px' }}>Sphagnum Moss Method</h4>
                  <p className="font-body-md">Damp sphagnum moss provides excellent aeration and humidity, speeding up rooting for delicate tropical nodes.</p>
                </div>
                <div className="drainage-retention-item drainage-retention-item-retention">
                  <h4 className="font-headline-md" style={{ fontSize: '24px', marginBottom: '8px' }}>Succulent Leaf Callousing</h4>
                  <p className="font-body-md">Let succulent leaves dry for 2–3 days to callous over before laying them on dry soil. Mist lightly once roots start searching.</p>
                </div>
              </div>
            </div>
            <div className="propagation-module-2-img-card">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiFTGMxFkA8ZSExp21yFv9RgKPfm-g-sWNxIjkKIcXJJCA3lz9TM9l6tdCjtwioauL6Nbkzn82tN5FhDfgquqZsnlJBfsMZYJ2mpTmr7pTerf2NdFKBVRQ-oJgkTrLfxwfZfaauJcf8OIz6IdGA9IVpuB2qvexR4aI6OA3ZYw8TWVnNQwXIDSaVBpCHbOHMB_wayAAoFRFTEqmKMGMhBqj3VZRkL-EIZL1bEvKTnYey_ChNmIxtiidcc6XheynfrLYkxqZKRc3Z3DZ" 
                alt="Mini green plant cuttings growing in a grid seed starter tray" 
              />
              <div className="propagation-module-2-overlay"></div>
              <div className="propagation-module-2-quote">"High humidity is the secret. Use a clear plastic dome or bag to trap moisture."</div>
            </div>
          </div>
        </div>
      </section>

      {/* Module 03: The Division Technique */}
      <section className="propagation-module-3 fade-in-section">
        <div className="propagation-module-3-header">
          <span className="font-label-md text-label-md" style={{ color: 'var(--terracotta-accent)', display: 'block', marginBottom: '8px' }}>Module 03</span>
          <h2 className="font-headline-lg">The Division Technique</h2>
          <p className="font-body-lg">For plants that grow in multi-stemmed clusters, division is the fastest way to get fully mature new plants instantly.</p>
        </div>
        <div className="fertilizer-grid">
          <div className="fertilizer-card">
            <div className="fertilizer-number-badge">01</div>
            <h3>Unpot the Plant</h3>
            <p className="font-body-md">Gently slide the parent plant out of its pot. Shake away loose soil to expose the root network and individual plant crowns.</p>
          </div>
          <div className="fertilizer-card">
            <div className="fertilizer-number-badge">02</div>
            <h3>Tease & Separate</h3>
            <p className="font-body-md">Identify natural separation points between shoots. Carefully tease the roots apart, using a sterilized knife only if roots are tightly bound.</p>
          </div>
          <div className="fertilizer-card">
            <div className="fertilizer-number-badge">03</div>
            <h3>Repot Separately</h3>
            <p className="font-body-md">Plant each divided section into its own pot filled with fresh potting mix. Water thoroughly and place in moderate, shaded light.</p>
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
      <section className="propagation-next-section fade-in-section">
        <div className="propagation-next-container">
          <div className="propagation-next-card-text" style={{ textAlign: 'left' }}>
            <span className="font-label-md">Next in Care Guides</span>
            <h3 className="font-headline-lg" style={{ marginTop: '8px' }}>Repotting Basics: Transitioning Safely</h3>
          </div>
          <Link to="/care/repotting" className="propagation-next-card">
            <div className="propagation-next-card-text">
              <span>READ NEXT</span>
              <span>ISSUE NO. 03</span>
            </div>
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

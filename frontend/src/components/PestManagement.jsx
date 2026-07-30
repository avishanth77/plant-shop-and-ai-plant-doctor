import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../styles/PestManagement.css';

export default function PestManagement() {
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
    <div className="pest-layout">
      {/* Back Button */}
      <Link to="/care" className="back-to-care">
        <span className="material-symbols-outlined">arrow_back</span>
        Back to Care Guides
      </Link>

      {/* Hero Section */}
      <section className="pest-hero">
        <div className="pest-hero-bg" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA99ZGzgyuY8PjSCz0VdLBxgAxILN7DGa9cHQ2voT-Z75Tv4wY1ZhRc3bM1C2Zhh7t4vYbLP_VO832rYaFna4i3qqEpgpo1Bip11tu-1CBoFe2kfq0tVUhAOy_pv9AOtyByF20lscwGIFcS_SEh_A7ZxCzlMeLthPTGGIanajd-MXy91brx0Ej6mkqPNJ6wKwlURXWAYJEX7PMqgp3yb4oIbMErn2ZGLxqo50m45hwpSAM-u9R40-Jno-ytacLXiBFeaQdzRre-iE_e')" }}></div>
        <div className="pest-hero-overlay"></div>
        <div className="pest-hero-content">
          <span className="font-label-md uppercase tracking-widest" style={{ display: 'block', marginBottom: '16px', opacity: 0.9 }}>Botanical Masterclass</span>
          <h1 className="font-display-lg">Pest Management:<br />A Natural Approach</h1>
          <p className="font-body-lg italic" style={{ color: 'var(--surface-cream)', opacity: 0.9, marginTop: '24px' }}>Restore the balance of your indoor jungle without the use of harsh chemicals. Discover the art of ethical botanical preservation.</p>
        </div>
        <div className="pest-hero-bounce-arrow">
          <span className="material-symbols-outlined" style={{ fontSize: '36px' }}>keyboard_double_arrow_down</span>
        </div>
      </section>

      {/* Intro Text */}
      <section className="pest-intro fade-in-section">
        <div className="pest-intro-content">
          <h2 className="font-headline-lg" style={{ marginBottom: '24px' }}>Cultivating Harmony</h2>
          <p className="font-body-lg">
            Pests are an inevitable part of the botanical journey, yet their presence needn't be a catastrophe. At Verdant, we believe in management through observation and organic intervention. By understanding the lifecycle of common indoor intruders, we can maintain a thriving ecosystem that respects the delicate biology of our plants.
          </p>
        </div>
      </section>

      {/* Module 01: Identifying Common Pests */}
      <section className="pest-module-1 fade-in-section">
        <div className="pest-module-1-header">
          <span className="font-label-md text-label-md" style={{ color: 'var(--terracotta-accent)', display: 'block', marginBottom: '8px' }}>Module 01</span>
          <h2 className="font-headline-lg">Identifying Common Pests</h2>
        </div>
        <div className="pest-bento-grid">
          {/* Featured Item */}
          <div className="pest-bento-item pest-bento-featured">
            <div className="pest-bento-img-wrapper">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH3t3GSzGMa2pN4-a1fuHy48-AHqoGsVq_Bd8X8TN85aEXDipscGQ3r7iA6TOlIj1gBhixCjTNjQ2wN4GNRc9RWBA0c73Qa2ILFmr9OhNvTHKbCC4mefkb3LsTpqrUY0kAQxqZk17dt0YQ18X2qu_vZGUCvN3kjGo7SP3J-Qi0UWmWWHounJvJxz7KBc37tN5eosUe2BGYkJje6OBWVPrPBxKdh9FXLla5_64RKi9GI6dlSNzyGNDSTzr0YTvo9aD8gmm1KeM2He-L" 
                alt="Spider Mites on the underside of a leaf" 
              />
            </div>
            <div className="pest-bento-featured-content">
              <span className="pest-badge font-label-md">Frequent Intruder</span>
              <h3 className="font-headline-md" style={{ color: 'var(--deep-forest)', marginBottom: '16px' }}>Spider Mites</h3>
              <p className="font-body-md" style={{ marginBottom: '24px' }}>The masters of disguise, these microscopic arachnids leave fine webbing and dusty speckles under leaves. Early detection is vital for the survival of thin-leaved species.</p>
              <a href="#treatment" className="view-treatment-link font-label-md">
                VIEW TREATMENT GUIDE <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>
          </div>
          {/* Secondary Items */}
          <div className="pest-bento-secondary-col">
            <div className="pest-bento-item pest-bento-small-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span className="material-symbols-outlined">bug_report</span>
                <span className="font-label-md" style={{ color: 'var(--on-surface-variant)', fontSize: '10px' }}>EASY FIX</span>
              </div>
              <div>
                <h3 className="font-headline-md" style={{ fontSize: '24px', marginBottom: '8px' }}>Fungus Gnats</h3>
                <p className="font-body-md">Small, fly-like insects attracted to damp soil. Usually a sign of overwatering or decaying organic matter.</p>
              </div>
            </div>
            <div className="pest-bento-item pest-bento-small-card pest-bento-small-card-dark">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span className="material-symbols-outlined">nature</span>
                <span className="font-label-md" style={{ color: 'var(--surface-variant)', fontSize: '10px' }}>THREAT LEVEL: HIGH</span>
              </div>
              <div>
                <h3 className="font-headline-md" style={{ fontSize: '24px', marginBottom: '8px' }}>Mealybugs</h3>
                <p className="font-body-md" style={{ opacity: 0.8 }}>White, cottony clusters found in leaf axils. They sap vitality and require manual removal with high precision.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Module 02: Neem Oil Treatment */}
      <section className="pest-module-2 fade-in-section" id="treatment">
        <div className="pest-module-2-container">
          <div className="pest-module-2-grid">
            <div className="neem-content">
              <span className="font-label-md text-label-md" style={{ color: 'var(--terracotta-accent)', display: 'block', marginBottom: '8px' }}>Module 02</span>
              <h2 className="font-headline-lg">Neem Oil: Nature's Architect of Defense</h2>
              <div className="font-body-lg">
                <p style={{ marginBottom: '16px' }}>Cold-pressed Neem oil is the cornerstone of organic pest management. Derived from the seeds of the Indian Neem tree, it acts as both a repellent and a growth disruptor for over 200 species of pests.</p>
                <p className="recipe-title" style={{ fontWeight: 600, color: 'var(--deep-forest)' }}>Verdant's Signature Recipe:</p>
                <ul className="recipe-list" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><span style={{ width: '6px', height: '6px', backgroundColor: 'var(--terracotta-accent)', borderRadius: '50%' }}></span> 1L Warm Distilled Water</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><span style={{ width: '6px', height: '6px', backgroundColor: 'var(--terracotta-accent)', borderRadius: '50%' }}></span> 1 tsp Pure Organic Neem Oil</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><span style={{ width: '6px', height: '6px', backgroundColor: 'var(--terracotta-accent)', borderRadius: '50%' }}></span> 3 drops Gentle Castile Soap</li>
                </ul>
              </div>
              <button className="neem-btn font-label-md">PURCHASE THE KIT</button>
            </div>
            <div className="pest-module-2-img-card">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUR1iInJcdQDqRvbFDuh4lft_djdmw9ZIQh4gJ6UBGCbF5eI_EFsqR_ILZ12GdKj34JCDVi26dLgZx-MrVT4AJqbep1vQU4tYhM30oomuWW8p0ctfi4AIiqw8d0Ywt6GNFY0989kYqssZhZlxlhJowUIush4YjVUKjCH0CRTr9uVA5hJlTkz3sijyD_mK83Um-kY4YDpT9-gBA9MA7AWJjtxluiF6uazQClvLuTpzml76e3OAtAfJeK7wAghY371RuJD5oWYU2YNQW" 
                alt="Amber spray bottle with neem oil" 
              />
              <div className="pest-module-2-overlay"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Module 03: Preventative Care */}
      <section className="pest-module-3 fade-in-section">
        <div className="pest-module-3-header">
          <span className="font-label-md text-label-md" style={{ color: 'var(--terracotta-accent)', display: 'block', marginBottom: '8px' }}>Module 03</span>
          <h2 className="font-headline-lg">Preventative Care</h2>
          <p className="font-body-lg">The best defense is a resilient plant. Cultivate these habits to keep your jungle pest-free.</p>
        </div>
        <div className="preventative-grid">
          <div className="preventative-card">
            <div className="preventative-icon-badge">
              <span className="material-symbols-outlined">verified_user</span>
            </div>
            <h3>Quarantine New Arrivals</h3>
            <p className="font-body-md">Always isolate new plants for 14 days. Pests often hitchhike from nurseries and can infest your entire collection in days.</p>
          </div>
          <div className="preventative-card">
            <div className="preventative-icon-badge">
              <span className="material-symbols-outlined">clean_hands</span>
            </div>
            <h3>Foliage Hygiene</h3>
            <p className="font-body-md">Dusty leaves inhibit photosynthesis and provide cover for mites. Wipe leaves monthly with a damp cloth to maintain vigor.</p>
          </div>
          <div className="preventative-card">
            <div className="preventative-icon-badge">
              <span className="material-symbols-outlined">air</span>
            </div>
            <h3>Air Circulation</h3>
            <p className="font-body-md">Stagnant air encourages fungal growth and gnats. Use small fans or open windows to keep air moving around your plants.</p>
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
      <section className="pest-next-section fade-in-section">
        <div className="pest-next-container">
          <div className="pest-next-card-text" style={{ textAlign: 'left' }}>
            <span className="font-label-md">Next in Care Guides</span>
            <h3 className="font-headline-lg" style={{ marginTop: '8px' }}>Watering 101: The Soak & Dry Method</h3>
          </div>
          <Link to="/care/watering" className="pest-next-card">
            <div className="pest-next-card-text">
              <span>READ NEXT</span>
              <span>ISSUE NO. 01</span>
            </div>
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
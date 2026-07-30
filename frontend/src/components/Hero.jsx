import React from 'react';
import '../styles/hero.css';

export default function Hero() {
  return (
    <div className="hero-page">
    <section className="hero-section">
      <div className="hero-background">
        <video
          className="hero-video"
          src="/hero.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="hero-gradient"></div>
      </div>
      <div className="hero-content">
        <h1 className="hero-title">Bring the Outside <br /><span><i>In</i></span></h1>
        <p className="hero-subtitle">
          Curated botanical beauties to transform your living space into a serene digital sanctuary. Breathe easier, live better.
        </p>
        <a href="/shop" className="hero-btn">
          Shop the Collection
          <span className="material-icons-outlined">arrow_forward</span>
        </a>
      </div>
    </section>
    </div>
  );
}
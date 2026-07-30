// src/pages/OurStory.jsx

import React from "react";
import "./OurStory.css";
import {
  ShoppingBag,
  User,
  Quote,
} from "lucide-react";

export default function OurStory() {
  return (
    <div className="our-story">
      {/* ================= HEADER ================= */}
      <header className="story-header">
        <a href="/" className="logo">
          Verdant
        </a>

        <nav className="nav-links">
          <a href="#">Shop</a>
          <a href="#">Care Guides</a>
          <a href="#" className="active">
            Our Story
          </a>
          <a href="#">Journal</a>
        </nav>

        <div className="header-icons">
          <button>
            <ShoppingBag size={22} />
          </button>
          <button className="desktop-only">
            <User size={22} />
          </button>
        </div>
      </header>

      <main>
        {/* ================= HERO ================= */}
        <section className="hero-section">
          <div className="hero-content">
            <h1>
              Cultivating Calm in a
              <br />
              a Concrete World.
            </h1>

            <p>
              We believe that integrating nature into our daily lives
              is not a luxury, but a necessity for modern wellbeing.
            </p>
          </div>

          <div className="hero-image">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9gpHUmJNhfePBYWoWK9uBZbbn_FCYhNFNlVnsqbEwR8AWiEuLo9DZVIfuSHbUEUukJGfLgjuAoXdMWSWLQBHp0q1vsjbAag2PoH35WxuWLFUWJIc2c78x7BzLUFIUZIMXxgFI3qBB3eKgDxZntc5Wu7XYiHeoNcXYSUyCI66aPl8EehkQcLowJMf2mBIIgNoDxve6wAUSY0glVImckG8WI29RspbnXBXjqHRwmKIJYLIitsp_RxEinBt41hiizeDqp4jz3wKD-9TP"
              alt="Verdant Hero"
            />
          </div>
        </section>

        {/* ================= MISSION ================= */}
        <section className="mission-section">
          <div className="mission-grid">
            <div className="mission-image">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrm9YFTJ-kMsvORzLRD19X_hs_2wz_KtzekTULxAiIC2LefdS4L1sn7U4DPIIUMR0NkpURVK2AbUO6SmPcT_HZ1F6o1ItnrBKAoE4RiVzeuHHhJLCGoe6VCfHZg0yV9f54O38gX_uNEttQgH1-48sgTKQnEdTD8h9V7cBJB0SNGRhXJE60EKqPhzp4d_fvMhtP5j0tAGnBsVa5dguCVXz9o-MiwR8Kgy4W90CRNSKm5lNJYllWxMBw7jPry1y7pftatCxsQJAh8Qp8"
                alt="Mission"
              />
            </div>

            <div className="mission-content">
              <span className="section-label">
                OUR MISSION
              </span>

              <h2>Bringing the Outside, In.</h2>

              <p>
                Verdant was born from a simple realization:
                city living often distances us from the
                grounding presence of nature. We set out to
                change that, creating a curated bridge
                between the botanical world and modern
                interiors.
              </p>

              <p>
                We source ethically grown, resilient plant
                varieties suited for indoor environments.
                Our goal is to demystify plant care,
                providing not just the flora, but the
                knowledge and beautiful, functional
                accessories needed to help them—and you—
                thrive.
              </p>
            </div>
          </div>
        </section>

        {/* ================= FOUNDERS ================= */}
        <section className="founders-section">
          <div className="section-title">
            <h2>Meet the Curators</h2>
          </div>

          <div className="founders-grid">
            {/* Founder 1 */}
            <div className="founder-card large">
              <div className="founder-image">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmWftUQDavpgcyJCv4UQEIx-bWBsoMWgvdc9bW0PtG-35wUDpmI0i0lGUSzQpEotP4rqU6OgH6QPP5270OVTaLBeTdyJjE5EeQVWh6hQ6GxuILWoWhdZkE6Q5RLKL7fnusSNAflniXCHbG9IJQhThvs1Nz4spSI6PjOCrK4sdgB8kxRYF0mf_P3EPT3cReRq8MW9C0D4fMc1LHF3WLeueKswfptmopaxdEsQCYoKT-76K0u8I7O4qTNu_l44yAHhYv02ajb3PilatG"
                  alt="Elena"
                />
              </div>

              <div className="founder-content">
                <h3>Elena Rostova</h3>
                <span>
                  Co-Founder & Lead Botanist
                </span>

                <p>
                  With a background in horticulture and a
                  passion for interior styling, Elena
                  ensures every plant we offer is not only
                  beautiful but resilient.
                </p>
              </div>
            </div>

            {/* Quote */}
            <div className="quote-card">
              <Quote size={48} />

              <p>
                "A space without living elements feels
                unfinished. Plants are the ultimate design
                anchor."
              </p>
            </div>

            {/* Plant Image */}
            <div className="plant-card">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQIFS6jDBDWLHC-B5J-Jn5LN4XHQoDq62Wa22VhGC9X-MT9e1hnczjZxDcXodXvNJcQVeWzRMHvTEYyK4YMFzOFjArM2wb97XBXu_Ls1Vy0Z9RMrRrb2WjlO2KgtqfgSsviaRpG6VY5__VYn_tfJakuaJ8AL0XnxzOMXnyvk7fUCnZ2i_3JvMOUm-UsAN4PUFmvXh32DQGHnikUzyo5trJXTqi_zcVTvsTO7igMSQvZUVEsW1mpujqFfVmY7E4g3yHzxdg9aHchK__"
                alt="Plant"
              />
            </div>

            {/* Founder 2 */}
            <div className="founder-card reverse">
              <div className="founder-image">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBwxJRLq4eNob37ZiEBoxgl1qYDudV0w2loB6wlqEwRpNshlSZBcrgRC-f9VaZUKs09IAwjeX00osZX3PtVqMeKdUPRi8kIp3t-46IHnqz49DUhM6shZpu6Mc-3qLQhxSnOY3fmce8etqiZeL8eSTmwzDWJQMpXTzqAY3zP26me9cqKdl_ocL1C_aTa7eEJ9HDE7utYQg8srWn9Z8hPd_yoGgxZugugz8GZLy_ygK63p3yvjeAgFPC6o7Hzm33VOOvx3j4JavAoMqX"
                  alt="Julian"
                />
              </div>

              <div className="founder-content right">
                <h3>Julian Vance</h3>

                <span>
                  Co-Founder & Design Director
                </span>

                <p>
                  Julian focuses on the intersection of
                  product design and the natural world,
                  curating our collection of bespoke
                  ceramics and care tools.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="story-footer">
        <div className="footer-grid">
          <div>
            <h3>Verdant</h3>
            <p>
              © 2024 Verdant Botanical.
              All rights reserved.
            </p>
          </div>

          <div>
            <a href="#">Shipping & Returns</a>
            <a href="#">Sustainability</a>
          </div>

          <div>
            <a href="#">Privacy Policy</a>
            <a href="#">Contact Us</a>
          </div>

          <div>
            <a href="#">Wholesale</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
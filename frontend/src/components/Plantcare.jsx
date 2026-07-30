import React from 'react';
import { Link, Outlet } from "react-router-dom";
import '../styles/Plantcare.css';

const Plantcare = () => {
  return (
    <div className="plantcare-layout">
      {/* Hero Section */}
      <div className="hero">
        <h1 className="hero-title">Plant Care Knowledge Hub</h1>
        <p className="hero-subtitle">
          Everything you need to know to keep your indoor jungle thriving. Curated advice from our botanists.
        </p>
      </div>

      {/* Main Content */}
      <main className="main-content">
        <div className="bento-grid">
          {/* Featured Guide (Large) */}
          <Link to="/care/watering" className="card card-featured card-hover ambient-shadow">
            <div className="card-image-wrapper featured-img-wrapper">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcAhrlK6LiHC0IpQqkhfs6697n17pym6AK4iVsz9wcK9JY0TJ4lXbcJP7-RqSZCmvON4sakORXQPbuQa6SxVO6xRH0bPUI3PPmtk9sWmAeea6epNGpA5BOdOjQaDV-ftiElym8e3hOuJAUhIH5Oz6jKtZcBEn-ukU5eWt2vuxCoIjZVUQ9lJZhBvdHVYjXNIZTaZC_ETT1MGGaOZkpjO8T4gjnkIhl7W1bG0sYQxHjcDeQLS2yggtZK3OiQC3Nhbr9gg722HCYTZbf" 
                alt="Person misting Monstera plant" 
              />
            </div>
            <div className="card-content">
              <div className="badge-wrapper">
                <span className="badge badge-essentials">ESSENTIALS</span>
              </div>
              <h2 className="card-title-lg">Watering 101: The Soak & Dry Method</h2>
              <p className="card-description">
                Master the most crucial skill in plant care. Learn how to read your soil, understand your plant's thirst signals, and avoid the dreaded root rot.
              </p>
              <span className="read-link">
                Read Guide <span className="material-symbols-outlined arrow-icon">arrow_forward</span>
              </span>
            </div>
          </Link>

          {/* Secondary Guide (Tall) */}
          <Link to="/care/propagation" className="card card-tall card-hover ambient-shadow">
            <div className="card-image-wrapper tall-img-wrapper">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg3hd6ejEzeU-MdSNnsLHrxlVn2EpSf9tuB28iPF-R7-IKeRU7B_kwvALqP4KYaiNYrZeJtiVGs45dd20pDWd2S8X2pV1QzeE4LdxE1yJQjr5JKfTnorJzPi4KBaS2dOpbrF14CTJodS0X1X6zMR4SztSc_ilFbs0Q3eLpGqdaoBTtf0NrnAvU8adSPUO9rJIzZya_3Aa4PkhgUWF2oH-zC2VGNJtt2uqrkSYigx452kjlbBpyX-N6XsgdpgovmMI2FQdhqeccyANW" 
                alt="Pothos propagation in water" 
              />
            </div>
            <div className="card-content flex-grow">
              <div className="badge-wrapper">
                <span className="badge badge-propagation">PROPAGATION</span>
              </div>
              <h3 className="card-title-md">Propagating for Beginners</h3>
              <p className="card-description flex-grow">
                Multiply your collection for free. A step-by-step visual guide to water and soil propagation.
              </p>
              <span className="read-link mt-auto">
                Read Guide <span className="material-symbols-outlined arrow-icon">arrow_forward</span>
              </span>
            </div>
          </Link>

          {/* Standard Guides Grid */}
          <Link to="/care/light" className="card card-standard card-hover ambient-shadow">
            <div className="card-image-wrapper standard-img-wrapper">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAR0VoOsitX4p2AgF4uuuF3GAjVfkOUPr0362DqEncOKApbKGXPt7byLVpwnIM7xv9F8-gMe30oaTl-fQRopYUX1vTQtuxd9Oft4IgFOkuiZhyjkly8qSMlTDFpg-eb1BtXgT_eJMxPV2xlW41KkRne7kvwv0rNrpDY97n0uiDN4UAT2VJvQKMK_WxwyWvlbUObxRid2c6H219C-39alBggpN5SB2GmgT2JRY-GN5gQT-I1O1G7q6R5KyoFAP4_TdBQi5zuZE5aqG1d" 
                alt="Houseplants in sunlit living room" 
              />
            </div>
            <div className="card-content">
              <h3 className="card-title-md">Light & Placement</h3>
              <p className="card-description line-clamp">
                Decoding 'bright indirect light' and finding the perfect spot for every species in your home.
              </p>
            </div>
          </Link>

          <Link to="/care/soil" className="card card-standard card-hover ambient-shadow">
            <div className="card-image-wrapper standard-img-wrapper">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuNMO2xWFJuVlUsEvRm3XjHgtc6-cA62TeHsKkdj1YpYLBj2lrgawE4Ndz64psik_nTvl0-K18wvDE7G3B2la1aPQmoLSxGQyS15geNMREoC1dAuj3R-1vhTf_XObLQBYzvj-2koUa87FvK08JPuBp_rCJn_QGtOUij64gy5pMBOJNt7lurxZxV_vJR4DhoWchWACZn_Xi3Y6Tjk2lQD25o0Iadas5kh4_evqVoqIhLeBoWfvte4eHLjix-3OfgB4ZpZLFf3CgtKTS" 
                alt="Potting soil ingredients flat lay" 
              />
            </div>
            <div className="card-content">
              <h3 className="card-title-md">Soil Science</h3>
              <p className="card-description line-clamp">
                Understanding the subterranean ecosystem is the first step toward master-level botanical care.
              </p>
            </div>
          </Link>

          <Link to="/care/repotting" className="card card-standard card-hover ambient-shadow">
            <div className="card-image-wrapper standard-img-wrapper">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTCn5DcfahQAriJWxosmeV3hShIcM860wo0s4CHRrp1ESj9kGf3SE3rH9nhB2ROSCyr6F8ISm3qWcJ07WCdaG2SAfeNP9WY92UZeHc7a5fDpeNjXIyqCfPoAC7QVvD28XT4GCLT17yOTmknGpXyGLi4t0-oI1-NvEQ9WAWT9d3GHUVbmJ06HUWBztSU79OulPMlfQ-qMgqZLFg6kBoTELgHJjDh6Iy9Q_ccxDGXymiRSmkWbkANf0fMCzTmeJDpdIaen8cK92Q4R0F" 
                alt="Repotting a plant hands-on" 
              />
            </div>
            <div className="card-content">
              <h3 className="card-title-md">Repotting Basics</h3>
              <p className="card-description line-clamp">
                When to upgrade their home and how to transition your botanical companions safely.
              </p>
            </div>
          </Link>

          <Link to="/pest" className="card card-standard card-hover ambient-shadow">
            <div className="card-image-wrapper standard-img-wrapper">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrLfbv6jFwhnVuX_EnBygizPN8WHHlRy0hBrcDKudqwtm4ESvPIMOR6vDLQ64qHBTq_6AdLbHKdjoYd0BgqcVFo77rE_e47TolhDx4zk5Glm06Y5Lnw1KqA256ZvdRUACSCs1T0qJ4R9hB4JaYO1a-hBn_HsJqLg8OTfQXHUhvLzJRKyI73oj3IuiCGBMep-Cudj7Bc_3oj0O8anWZyhyWP9paKIoGU0zHxLRzXuzSpA6ncjpuxwlcrKqL6epyXvj3QF999pzmnNvh" 
                alt="Wiping dust off Rubber Plant leaf" 
              />
            </div>
            <div className="card-content">
              <h3 className="card-title-md">Pest Control Basics</h3>
              <p className="card-description line-clamp">
                Identify and naturally treat common indoor plant pests before they take over your jungle.
              </p>
            </div>
          </Link>
        </div>
      </main>

      <Outlet />
    </div>
  );
};

export default Plantcare;
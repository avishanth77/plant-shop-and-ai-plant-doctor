import React from 'react';
import '../styles/quiz.css';

export default function QuizSection() {
  return (
    <section className="quiz-section">
      <div className="quiz-container">
        <div className="quiz-info">
          <span className="badge">Plant Matchmaker</span>
          <h2 className="quiz-heading">Find Your Perfect Plant</h2>
          <p className="quiz-text">Not sure where to start? Take our quick care quiz to find a botanical companion that perfectly fits your space, lighting, and lifestyle.</p>
          <button className="quiz-btn">Take the Quiz</button>
        </div>
        <div className="quiz-bento">
          <div className="bento-card low-light">
            <div className="card-bg" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAFVfvdRniT9DoEcqEAygDsMzK01X7-ZuVvA7WcUs9GhiGhgN-aN2xpgQA1zP1u03_8pR4nhb_XzchWYU0LmytM15hcH3S6luoSP3DIf7rtP96RoRwKQdcJYl1YOqEvLAQKxK0TVPRvcnv976EtO_ueOud5-fp04Aj5NsWA9OQeWLbD3zw_GuqmD5KF1dEdjAGctatVCAOEZlf01-i6jwy_VIcv7dcyxoKDnNLMiD9pWPOztWcInGBW-VHNMFHmpJlAhj0mDAMefRpk')"}}></div>
            <div className="card-overlay"></div>
            <div className="card-tag">
              <span className="material-icons-outlined">dark_mode</span> Low Light Tolerant
            </div>
          </div>
          <div className="bento-subgrid">
            <div className="bento-card pet-friendly">
              <span className="material-icons-outlined icon-lg">pets</span>
              <h3>Pet Friendly</h3>
              <p>Safe for furry friends</p>
            </div>
            <div className="bento-card bright-light">
              <div className="card-bg" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCiFTGMxFkA8ZSExp21yFv9RgKPfm-g-sWNxIjkKIcXJJCA3lz9TM9l6tdCjtwioauL6Nbkzn82tN5FhDfgquqZsnlJBfsMZYJ2mpTmr7pTerf2NdFKBVRQ-oJgkTrLfxwfZfaauJcf8OIz6IdGA9IVpuB2qvexR4aI6OA3ZYw8TWVnNQwXIDSaVBpCHbOHMB_wayAAoFRFTEqmKMGMhBqj3VZRkL-EIZL1bEvKTnYey_ChNmIxtiidcc6XheynfrLYkxqZKRc3Z3DZ')"}}></div>
              <div className="card-overlay"></div>
              <div className="card-tag">
                <span className="material-icons-outlined icon-sun">wb_sunny</span> Bright Light
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
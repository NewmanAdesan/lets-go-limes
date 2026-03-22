import { Link } from 'react-router-dom';
import { heroShowcaseData } from '../../../../data/heroShowcaseData';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-grid"></div>
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-badge"><span className="hero-badge-dot"></span> Event Planning &amp; Coordination</div>
          <h1>Your event, <span className="accent">handled.</span> From first idea to final guest.</h1>
          <p className="hero-desc">We bring structure, creativity and calm coordination to weddings, corporate functions, school programmes, exhibitions and everything in between. You focus on the vision — we make it run.</p>
          <div className="hero-cta">
            <Link to="/contact" className="btn btn-gold btn-gold-lg">
              Start Planning Your Event
              <svg style={{ marginLeft: '8px' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-showcase">
            <div className="hero-showcase-row">
              {heroShowcaseData.filter(c => !c.wide).slice(0, 2).map((card, i) => (
                <div className="showcase-card" key={i}>
                  <div className="showcase-card-icon">{card.icon}</div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              ))}
            </div>
            <div className="hero-showcase-row">
              {heroShowcaseData.filter(c => !c.wide).slice(2, 4).map((card, i) => (
                <div className="showcase-card" key={i}>
                  <div className="showcase-card-icon">{card.icon}</div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              ))}
            </div>
            <div className="hero-showcase-row">
              {heroShowcaseData.filter(c => c.wide).map((card, i) => (
                <div className="showcase-card wide" key={i}>
                  <div className="showcase-card-icon">{card.icon}</div>
                  <div className="showcase-card-text">
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

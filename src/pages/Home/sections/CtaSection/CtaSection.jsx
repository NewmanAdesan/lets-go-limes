import { Link } from 'react-router-dom';
import { useReveal } from '../../../../hooks/useReveal';
import './CtaSection.css';

function CtaSection() {
  const [ref, isVisible] = useReveal();

  return (
    <section className="cta-section">
      <div ref={ref} className={`cta-inner reveal${isVisible ? ' visible' : ''}`}>
        <div className="section-label">Let's Talk</div>
        <h2 className="section-title">Events that run the way they <span className="accent">should</span></h2>
        <div className="cta-gold-line"></div>
        <p className="cta-quote">People remember how an event feels — not just how it looked.</p>
        <p className="cta-sub">From the first conversation to the final guest departure, we focus on flow, timing, atmosphere and organisation so the experience is smooth for everyone involved.</p>
        <Link to="/contact" className="btn btn-primary btn-primary-lg">
          Speak With Our Team
          <svg style={{ marginLeft: '8px' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </Link>
      </div>
    </section>
  );
}

export default CtaSection;

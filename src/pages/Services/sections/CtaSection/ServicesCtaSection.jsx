import { Link } from 'react-router-dom';
import { useReveal } from '../../../../hooks/useReveal';
import './ServicesCtaSection.css';

function ServicesCtaSection() {
  const [ref, isVisible] = useReveal();

  return (
    <section className="cta-section">
      <div ref={ref} className={`cta-inner reveal${isVisible ? ' visible' : ''}`}>
        <div className="section-label">Ready?</div>
        <h2 className="section-title">Let's talk about <span className="accent">your event</span></h2>
        <div className="cta-gold-line"></div>
        <p className="cta-quote">Every successful event begins with a conversation.</p>
        <p className="cta-sub">Tell us what you're planning and we'll explore how we can help make it happen.</p>
        <Link to="/contact" className="btn btn-primary btn-primary-lg">
          Discuss Your Event Plans
          <svg style={{ marginLeft: '8px' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </Link>
      </div>
    </section>
  );
}

export default ServicesCtaSection;

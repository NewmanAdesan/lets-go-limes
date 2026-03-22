import { Link } from 'react-router-dom';
import { useReveal } from '../../../../hooks/useReveal';
import { valuesData } from '../../../../data/valuesData';
import './ValuesSection.css';

function ValuesSection() {
  const [ref, isVisible] = useReveal();
  const [gridRef, gridVisible] = useReveal();
  const [ctaRef, ctaVisible] = useReveal();

  return (
    <section className="values-section">
      <div className="values-inner">
        <div ref={ref} className={`reveal${isVisible ? ' visible' : ''}`}>
          <div className="section-label">What Drives Us</div>
          <h2 className="section-title">The principles behind <span className="accent">every event</span> we touch</h2>
        </div>
        <div ref={gridRef} className={`values-grid reveal reveal-delay-1${gridVisible ? ' visible' : ''}`}>
          {valuesData.map((value, i) => (
            <div className="value-item" key={i}>
              <div className="value-item-icon">{value.icon}</div>
              <span>{value.label}</span>
            </div>
          ))}
        </div>
        <div ref={ctaRef} className={`reveal reveal-delay-2${ctaVisible ? ' visible' : ''}`}>
          <div className="values-divider"></div>
          <p className="values-closing"><strong>Events should feel enjoyable before they even begin.</strong> That's what we work towards with every client — from the first conversation to the final guest departure.</p>
          <Link to="/contact" className="btn btn-primary btn-primary-lg">
            Start Planning With Us
            <svg style={{ marginLeft: '8px' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ValuesSection;

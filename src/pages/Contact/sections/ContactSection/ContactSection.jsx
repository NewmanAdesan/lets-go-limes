import { useReveal } from '../../../../hooks/useReveal';
import { checklistData } from '../../../../data/checklistData';
import './ContactSection.css';

function ContactSection() {
  const [leftRef, leftVisible] = useReveal();
  const [cardRef, cardVisible] = useReveal();

  return (
    <section className="contact-section">
      <div className="contact-inner">

        {/* Left — Checklist */}
        <div ref={leftRef} className={`contact-left reveal${leftVisible ? ' visible' : ''}`}>
          <div className="section-label">What To Include</div>
          <h2 className="section-title">Tell us about <span className="accent">your event</span></h2>
          <p className="contact-left section-desc">When you reach out, sharing a few details helps us understand your needs quickly so we can have a more useful first conversation.</p>

          <div className="contact-checklist">
            {checklistData.map((item, i) => (
              <div className="checklist-item" key={i}>
                <div className="checklist-icon">{item.icon}</div>
                <div className="checklist-text">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="contact-closing">Don't worry if you don't have all the details yet. We're happy to start with just an idea.</p>
        </div>

        {/* Right — Contact Card */}
        <div ref={cardRef} className={`contact-card reveal reveal-delay-2${cardVisible ? ' visible' : ''}`}>
          <div className="contact-card-label">Reach Out</div>
          <h3 className="contact-card-title">We'd love to hear about what you're planning.</h3>

          <div className="contact-actions">
            <a href="mailto:lglimes1528@gmail.com" className="contact-action">
              <div className="contact-action-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <div className="contact-action-text">
                <span>Email</span>
                <span>lglimes1528@gmail.com</span>
              </div>
            </a>
            <a href="tel:+447418639356" className="contact-action">
              <div className="contact-action-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <div className="contact-action-text">
                <span>Phone</span>
                <span>+44 7418 639356</span>
              </div>
            </a>
          </div>

          <div className="contact-response">
            <div className="contact-response-dots">
              <div className="contact-response-dot"></div>
              <div className="contact-response-dot"></div>
              <div className="contact-response-dot"></div>
            </div>
            <span>We respond as soon as possible</span>
          </div>

          <div className="contact-legal">
            <p>LETS GO LIMES LTD<br/>Company Number: 16499139</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default ContactSection;

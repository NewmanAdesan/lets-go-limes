import { useReveal } from '../../../../hooks/useReveal';
import './StorySection.css';

function StorySection() {
  const [ref, isVisible] = useReveal();
  const [bodyRef, bodyVisible] = useReveal();
  const [highlightRef, highlightVisible] = useReveal();

  return (
    <section className="story-section">
      <div className="story-inner">
        <div ref={ref} className={`reveal${isVisible ? ' visible' : ''}`}>
          <div className="section-label">Who We Are</div>
          <h2 className="section-title">Organising events isn't just about <span className="accent">booking services</span></h2>
        </div>
        <div ref={bodyRef} className={`story-body reveal reveal-delay-1${bodyVisible ? ' visible' : ''}`}>
          <p className="story-paragraph"><strong>It's about bringing together people, expectations, schedules and ideas</strong> — often within tight timelines and with plenty of moving parts. That's the reality of event planning. And that's exactly where we step in.</p>
          <p className="story-paragraph">LETS GO LIMES LTD was created to support individuals, families, organisations and schools who want their events to feel properly planned — without the process becoming overwhelming to manage on their own.</p>
          <p className="story-paragraph">We provide <strong>structured planning support</strong> that helps events take shape in a clear and practical way. Some clients come to us at the very beginning of their planning journey. Others already have ideas in place and simply need experienced coordination closer to the event date. <strong>Our role adapts depending on what you need.</strong></p>
        </div>
        <div ref={highlightRef} className={`story-highlight reveal reveal-delay-2${highlightVisible ? ' visible' : ''}`}>
          <p>We don't just plan logistics — we create the <span className="accent">conditions</span> for events that people genuinely enjoy being part of.</p>
        </div>
      </div>
    </section>
  );
}

export default StorySection;

import { useReveal } from '../../../../hooks/useReveal';
import { eventPillsData } from '../../../../data/eventPillsData';
import './EventsSection.css';

function EventsSection() {
  const [ref, isVisible] = useReveal();
  const [pillsRef, pillsVisible] = useReveal();

  return (
    <section className="events-section" id="events">
      <div className="section-inner">
        <div className="events-layout">
          <div ref={ref} className={`reveal${isVisible ? ' visible' : ''}`}>
            <div className="section-label">What We Do</div>
            <h2 className="section-title">Events designed <span className="accent">around you</span></h2>
            <p className="section-desc">Every event has its own purpose. Some celebrate milestones. Some bring communities together. Others represent organisations, causes or achievements.</p>
            <p className="section-desc" style={{ marginTop: '16px' }}>We work closely with clients to shape events that reflect exactly what they want their guests to experience.</p>
            <p className="events-note" style={{ marginTop: '28px' }}>No two events are treated the same — because no two clients are the same.</p>
          </div>
          <div ref={pillsRef} className={`events-pills reveal reveal-delay-2${pillsVisible ? ' visible' : ''}`}>
            {eventPillsData.map((pill, i) => (
              <span className="event-pill" key={i}>
                <span className="event-pill-dot"></span>{pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EventsSection;

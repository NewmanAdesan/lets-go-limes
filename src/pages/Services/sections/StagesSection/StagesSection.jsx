import { useReveal } from '../../../../hooks/useReveal';
import { stagesData } from '../../../../data/stagesData';
import './StagesSection.css';

function StagesSection() {
  const [headerRef, headerVisible] = useReveal();
  const [timelineRef, timelineVisible] = useReveal();

  return (
    <section className="stages-section">
      <div className="section-inner">
        <div ref={headerRef} className={`stages-header reveal${headerVisible ? ' visible' : ''}`}>
          <div className="section-label">When We Help</div>
          <h2 className="section-title" style={{ color: 'white' }}>Support at <span className="accent">every stage</span></h2>
          <p className="section-desc">You decide what level of involvement works best. We're here whether you need us from the start or just before the day itself.</p>
        </div>
        <div ref={timelineRef} className={`stages-timeline reveal reveal-delay-1${timelineVisible ? ' visible' : ''}`}>
          {stagesData.map((stage, i) => (
            <div className="stage-item" key={i}>
              <div className="stage-dot"><div className="stage-dot-inner"></div></div>
              <div className="stage-item-text">
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StagesSection;

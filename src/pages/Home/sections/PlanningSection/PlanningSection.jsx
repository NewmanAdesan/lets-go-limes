import { useReveal } from '../../../../hooks/useReveal';
import { planningStepsData } from '../../../../data/planningStepsData';
import './PlanningSection.css';

function PlanningSection() {
  const [ref, isVisible] = useReveal();
  const [stepsRef, stepsVisible] = useReveal();

  return (
    <section className="planning-section" id="planning">
      <div className="section-inner">
        <div className="planning-layout">
          <div ref={ref} className={`reveal${isVisible ? ' visible' : ''}`}>
            <div className="section-label">How We Work</div>
            <h2 className="section-title">Calm planning. <span className="accent">Smooth delivery.</span></h2>
            <p className="section-desc">Planning an event involves dozens of moving parts. Our role is to make the process feel clear, manageable and enjoyable from the very beginning.</p>
            <p className="planning-note">You stay in control of your vision — we organise how it all comes together.</p>
          </div>
          <div ref={stepsRef} className={`planning-steps reveal reveal-delay-2${stepsVisible ? ' visible' : ''}`}>
            {planningStepsData.map((step, i) => (
              <div className="planning-step" key={i}>
                <div className="planning-step-number">{step.number}</div>
                <div className="planning-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PlanningSection;

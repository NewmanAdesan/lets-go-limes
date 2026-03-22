import { useState } from 'react';
import { useReveal } from '../../../../hooks/useReveal';
import { servicesData } from '../../../../data/servicesData';
import ServiceItem from './ServiceItem';
import './ServicesAccordion.css';

function ServicesAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [ref, isVisible] = useReveal();
  const [accordionRef, accordionVisible] = useReveal();

  const handleClick = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <section className="services-section">
      <div className="section-inner">
        <div className="services-layout">
          <div ref={ref} className={`reveal${isVisible ? ' visible' : ''}`}>
            <div className="section-label">What We Support</div>
            <h2 className="section-title">Six event types. <span className="accent">One process.</span></h2>
            <p className="section-desc">Some clients want full coordination. Others just need help bringing everything together closer to the day. We provide support that matches the level of involvement you're looking for.</p>
            <p className="services-note">Click each event type to see how we help.</p>
          </div>
          <div ref={accordionRef} className={`svc-accordion reveal reveal-delay-1${accordionVisible ? ' visible' : ''}`}>
            {servicesData.map((item, i) => (
              <ServiceItem
                key={i}
                item={item}
                index={i}
                isActive={activeIndex === i}
                onClick={() => handleClick(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesAccordion;

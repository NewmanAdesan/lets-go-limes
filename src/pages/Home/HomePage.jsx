import Hero from './sections/Hero/Hero';
import EventsSection from './sections/EventsSection/EventsSection';
import PlanningSection from './sections/PlanningSection/PlanningSection';
import CtaSection from './sections/CtaSection/CtaSection';
import './HomePage.css';

function HomePage() {
  return (
    <main>
      <Hero />
      <EventsSection />
      <PlanningSection />
      <CtaSection />
    </main>
  );
}

export default HomePage;

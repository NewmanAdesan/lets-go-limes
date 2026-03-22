import PageHero from '../../components/PageHero/PageHero';
import ServicesAccordion from './sections/ServicesAccordion/ServicesAccordion';
import StagesSection from './sections/StagesSection/StagesSection';
import ServicesCtaSection from './sections/CtaSection/ServicesCtaSection';
import './ServicesPage.css';

function ServicesPage() {
  return (
    <main>
      <PageHero
        badge="Events & Services"
        title={<>Planning that fits around <span className="accent">your event</span></>}
        subtitle="Every event starts with an idea. Our job is to help shape that idea into something structured, manageable and enjoyable to deliver."
      />
      <ServicesAccordion />
      <StagesSection />
      <ServicesCtaSection />
    </main>
  );
}

export default ServicesPage;

import PageHero from '../../components/PageHero/PageHero';
import StorySection from './sections/StorySection/StorySection';
import ValuesSection from './sections/ValuesSection/ValuesSection';
import './AboutPage.css';

function AboutPage() {
  return (
    <main>
      <PageHero
        badge="Our Story"
        title={<>Built around <span className="accent">real events</span> and real people</>}
        subtitle="We exist because organising an event shouldn't mean losing sleep over logistics. It should feel exciting — not exhausting."
      />
      <StorySection />
      <ValuesSection />
    </main>
  );
}

export default AboutPage;

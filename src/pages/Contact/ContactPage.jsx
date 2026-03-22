import PageHero from '../../components/PageHero/PageHero';
import ContactSection from './sections/ContactSection/ContactSection';
import './ContactPage.css';

function ContactPage() {
  return (
    <main>
      <PageHero
        badge="Get In Touch"
        title={<>Every great event starts with a <span className="accent">conversation</span></>}
        subtitle="Tell us what you're planning. We'll take it from there."
      />
      <ContactSection />
    </main>
  );
}

export default ContactPage;

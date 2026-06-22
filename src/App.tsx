import { useLanguage } from './i18n/LanguageProvider';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { TrustBar } from './sections/TrustBar';
import { About } from './sections/About';
import { Services } from './sections/Services';
import { Pricing } from './sections/Pricing';
import { HowItWorks } from './sections/HowItWorks';
import { Testimonials } from './sections/Testimonials';
import { LeadMagnet } from './sections/LeadMagnet';
import { Booking } from './sections/Booking';
import { Faq } from './sections/Faq';

export default function App() {
  const { t } = useLanguage();

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-teal-700 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
      >
        {t.nav.skipToContent}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Pricing />
        <HowItWorks />
        <Testimonials />
        <LeadMagnet />
        <Booking />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

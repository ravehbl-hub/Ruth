import { Hero } from '../sections/Hero';
import { TrustBar } from '../sections/TrustBar';
import { About } from '../sections/About';
import { Services } from '../sections/Services';
import { Pricing } from '../sections/Pricing';
import { HowItWorks } from '../sections/HowItWorks';
import { Testimonials } from '../sections/Testimonials';
import { LeadMagnet } from '../sections/LeadMagnet';
import { Faq } from '../sections/Faq';
import { Companies } from '../sections/Companies';

export function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <Pricing />
      <HowItWorks />
      <Testimonials />
      <LeadMagnet />
      <Faq />
      <Companies />
    </>
  );
}

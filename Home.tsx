import Hero from '../components/Hero';
import Ticker from '../components/Ticker';
import AppsSection from '../components/AppsSection';
import BrandBand from '../components/BrandBand';
import StepsSection from '../components/StepsSection';
import FaqSection from '../components/FaqSection';
import CommunityCTA from '../components/CommunityCTA';
import TrustSection from '../components/TrustSection';

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <AppsSection />
      <TrustSection />
      <BrandBand />
      <StepsSection />
      <FaqSection />
      <CommunityCTA />
    </>
  );
}

import { useReveal } from '@/hooks/useReveal';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ServiceSelector from '@/components/ServiceSelector';
import CapabilityStrip from '@/components/CapabilityStrip';
import Services from '@/components/Services';
import Brands from '@/components/Brands';
import Process from '@/components/Process';
import Amc from '@/components/Amc';
import Work from '@/components/Work';
import Coverage from '@/components/Coverage';
import Faq from '@/components/Faq';
import EnquiryForm from '@/components/EnquiryForm';
import FinalCta from '@/components/FinalCta';
import Footer from '@/components/Footer';
import MobileBar from '@/components/MobileBar';

export default function App() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="min-h-screen bg-ink-900 pb-16 lg:pb-0">
      <Navbar />
      <main>
        <Hero />
        <ServiceSelector />
        <CapabilityStrip />
        <Services />
        <Brands />
        <Process />
        <Amc />
        <Work />
        <Coverage />
        <Faq />
        <EnquiryForm />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
    </div>
  );
}

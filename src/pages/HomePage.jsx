import HeroSection from '../components/sections/HeroSection';
import QuickActionsSection from '../components/sections/QuickActionsSection';
import WhyWMJCSection from '../components/sections/WhyWMJCSection';
import StatsSection from '../components/sections/StatsSection';
import ProgramsSection from '../components/sections/ProgramsSection';
import CampusSection from '../components/sections/CampusSection';
import NoticesSection from '../components/sections/NoticesSection';
import EventsSection from '../components/sections/EventsSection';
import PrincipalSection from '../components/sections/PrincipalSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import GallerySection from '../components/sections/GallerySection';
import AdmissionsCTASection from '../components/sections/AdmissionsCTASection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <QuickActionsSection />
      <WhyWMJCSection />
      <StatsSection />
      <ProgramsSection />
      <CampusSection />
      <NoticesSection />
      <EventsSection />
      <PrincipalSection />
      <TestimonialsSection />
      <GallerySection />
      <AdmissionsCTASection />
    </main>
  );
}

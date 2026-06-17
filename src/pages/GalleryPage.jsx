import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Section, Container, SectionHeader } from '../components/ui/Layout';
import AnimatedSection from '../components/ui/AnimatedSection';
import GallerySection from '../components/sections/GallerySection';

function PageHero({ title, subtitle, breadcrumb }) {
  return (
    <div className="relative bg-[#0F172A] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
      <Container>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="flex items-center gap-2 text-slate-500 text-sm font-body mb-6">
            <Link to="/" className="hover:text-[#D4AF37] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-300">{breadcrumb}</span>
          </div>
          <p className="font-body font-semibold text-xs tracking-[0.2em] uppercase text-[#D4AF37] mb-4">{breadcrumb}</p>
          <h1 className="font-heading font-bold text-white text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">{title}</h1>
          {subtitle && <p className="font-body text-slate-300 text-lg leading-relaxed max-w-2xl">{subtitle}</p>}
        </motion.div>
      </Container>
    </div>
  );
}

export default function GalleryPage() {
  return (
    <main>
      <PageHero breadcrumb="Gallery" title="Photo Gallery"
        subtitle="Explore life at Wamanrao Muranjan Junior College through our campus and activity photographs." />
      <GallerySection />
      {/* External gallery links */}
      <Section className="bg-[#0F172A]">
        <Container>
          <AnimatedSection variant="fadeInUp" className="text-center">
            <p className="font-body text-slate-400 mb-6">View our extended photo galleries on the official WMJC photo platforms</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="http://photogallery.wmjc.in/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#0F172A] font-body font-bold px-6 py-3 rounded-xl hover:bg-[#E8C547] transition-colors">
                Gallery 1 – photogallery.wmjc.in
              </a>
              <a href="https://photos.wmjc.in/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-[#D4AF37]/40 hover:border-[#D4AF37] text-[#D4AF37] font-body font-bold px-6 py-3 rounded-xl transition-colors">
                Gallery 2 – photos.wmjc.in
              </a>
            </div>
          </AnimatedSection>
        </Container>
      </Section>
    </main>
  );
}

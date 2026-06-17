import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { Section, Container, SectionHeader } from '../components/ui/Layout';
import AnimatedSection, { AnimatedItem } from '../components/ui/AnimatedSection';
import { facilityList } from '../data/siteData';

function PageHero({ title, subtitle, breadcrumb }) {
  return (
    <div className="relative bg-[#0F172A] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '64px 64px'
      }} />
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

export default function FacilitiesPage() {
  return (
    <main>
      <PageHero
        breadcrumb="Facilities"
        title="Our Facilities"
        subtitle="WMJC provides world-class facilities to support academic learning, physical development, and student well-being across our 75,000 sq.ft. campus."
      />

      <Section className="bg-white">
        <Container>
          <AnimatedSection variant="fadeInUp" className="mb-16 text-center">
            <SectionHeader label="Infrastructure" title="Campus Facilities" center
              subtitle="Every facility at WMJC is designed to support holistic student development." />
          </AnimatedSection>

          <AnimatedSection stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilityList.map((facility, i) => {
              const Icon = LucideIcons[facility.icon] || LucideIcons.Star;
              return (
                <AnimatedItem key={facility.title} variant="fadeInUp">
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="group bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/20 transition-all duration-300"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-[#0F172A] group-hover:bg-[#7F1D1D] flex items-center justify-center mb-6 transition-colors duration-300 shadow-lg">
                      <Icon size={28} className="text-[#D4AF37]" strokeWidth={1.5} />
                    </div>
                    <span className="font-body font-semibold text-xs text-[#7F1D1D] tracking-wider uppercase mb-3 block">
                      Facility {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-heading font-bold text-[#0F172A] text-xl mb-4">{facility.title}</h3>
                    <p className="font-body text-slate-600 text-sm leading-relaxed">{facility.desc}</p>
                  </motion.div>
                </AnimatedItem>
              );
            })}
          </AnimatedSection>
        </Container>
      </Section>

      {/* Campus stats */}
      <Section className="bg-slate-50">
        <Container>
          <AnimatedSection stagger className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { val: '50,000', unit: 'sq.ft.', label: 'Campus Area' },
              { val: '25,000', unit: 'sq.ft.', label: 'Playground' },
              { val: '5+', unit: '', label: 'Laboratories' },
              { val: '10,000+', unit: '', label: 'Library Books' },
            ].map((s) => (
              <AnimatedItem key={s.label} variant="fadeInUp">
                <div className="bg-white rounded-2xl p-8 text-center border border-slate-100 shadow-sm">
                  <p className="font-stats font-bold text-[#0F172A] text-3xl">{s.val}<span className="text-[#D4AF37] text-lg ml-1">{s.unit}</span></p>
                  <p className="font-body text-slate-500 text-sm mt-2">{s.label}</p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedSection>
        </Container>
      </Section>
    </main>
  );
}

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone } from 'lucide-react';
import { Section, Container, SectionHeader } from '../components/ui/Layout';
import AnimatedSection, { AnimatedItem } from '../components/ui/AnimatedSection';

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

const faculty = [
  { name: 'Dr. A. Sharma', department: 'Physics', qualification: 'M.Sc., Ph.D.', initials: 'AS', color: '#1d4ed8' },
  { name: 'Prof. S. Patil', department: 'Chemistry', qualification: 'M.Sc., B.Ed.', initials: 'SP', color: '#0d9488' },
  { name: 'Mrs. R. Desai', department: 'Mathematics', qualification: 'M.Sc., M.Ed.', initials: 'RD', color: '#7c3aed' },
  { name: 'Mr. V. Joshi', department: 'Computer Science', qualification: 'M.C.A., B.Ed.', initials: 'VJ', color: '#ea580c' },
  { name: 'Ms. P. Kulkarni', department: 'Commerce', qualification: 'M.Com., B.Ed.', initials: 'PK', color: '#0891b2' },
  { name: 'Mr. K. Mehta', department: 'Economics', qualification: 'M.A. (Eco.), B.Ed.', initials: 'KM', color: '#92400e' },
  { name: 'Mrs. A. Rane', department: 'Biology', qualification: 'M.Sc. (Botany)', initials: 'AR', color: '#065f46' },
  { name: 'Mr. D. Sawant', department: 'Electronics', qualification: 'B.E. (Electronics)', initials: 'DS', color: '#be185d' },
];

export default function FacultyPage() {
  return (
    <main>
      <PageHero breadcrumb="Faculty" title="Our Faculty"
        subtitle="Dedicated, experienced educators committed to nurturing the next generation of leaders at WMJC." />

      <Section className="bg-white">
        <Container>
          <AnimatedSection variant="fadeInUp" className="mb-16 text-center">
            <SectionHeader label="Our Team" title="Meet the Faculty" center
              subtitle="Our faculty brings together years of academic expertise and a passion for quality education." />
          </AnimatedSection>

          <AnimatedSection stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {faculty.map((f) => (
              <AnimatedItem key={f.name} variant="fadeInUp">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/20 text-center transition-all duration-300"
                >
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center text-white font-heading font-bold text-2xl mx-auto mb-4 shadow-lg"
                    style={{ background: `linear-gradient(135deg, ${f.color}, ${f.color}99)` }}
                  >
                    {f.initials}
                  </div>
                  <h3 className="font-heading font-bold text-[#0F172A] text-lg mb-1">{f.name}</h3>
                  <p className="font-body font-semibold text-sm mb-1" style={{ color: f.color }}>{f.department}</p>
                  <p className="font-body text-slate-400 text-xs">{f.qualification}</p>
                </motion.div>
              </AnimatedItem>
            ))}
          </AnimatedSection>
        </Container>
      </Section>

      {/* PTA Section */}
      <Section id="pta" className="bg-slate-50">
        <Container>
          <AnimatedSection variant="fadeInUp" className="max-w-3xl mx-auto text-center">
            <SectionHeader label="Community" title="Parent Teacher Association" center
              subtitle="The PTA at WMJC fosters a collaborative relationship between parents and teachers to support student growth." />
            <div className="bg-white rounded-3xl p-10 shadow-sm border border-slate-100">
              <div className="w-16 h-16 rounded-full bg-[#0F172A] flex items-center justify-center mx-auto mb-6">
                <GraduationCap size={28} className="text-[#D4AF37]" />
              </div>
              <p className="font-body text-slate-600 leading-relaxed mb-6">
                The Parent Teacher Association at WMJC provides a vital platform for communication between parents and the institution. Regular PTA meetings are held to discuss student progress, academic concerns, and institutional development.
              </p>
              <Link to="/contact"
                className="inline-flex items-center gap-2 bg-[#0F172A] text-white font-body font-semibold px-6 py-3 rounded-xl hover:bg-[#7F1D1D] transition-colors">
                Contact for PTA Meetings
              </Link>
            </div>
          </AnimatedSection>
        </Container>
      </Section>
    </main>
  );
}

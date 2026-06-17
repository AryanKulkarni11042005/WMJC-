import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Briefcase, FileText, Download, Clock } from 'lucide-react';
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

export default function RecruitmentPage() {
  return (
    <main>
      <PageHero breadcrumb="Recruitment" title="Recruitment"
        subtitle="Career opportunities at Wamanrao Muranjan Junior College. Join a team dedicated to academic excellence." />

      <Section className="bg-white">
        <Container>
          <AnimatedSection variant="fadeInUp" className="mb-16 text-center">
            <SectionHeader label="Careers" title="Join Our Team" center
              subtitle="WMJC welcomes applications from qualified, passionate educators and administrative professionals." />
          </AnimatedSection>

          {/* No active openings */}
          <AnimatedSection variant="fadeInUp">
            <div className="max-w-2xl mx-auto text-center bg-slate-50 rounded-3xl p-12 border border-slate-100">
              <div className="w-16 h-16 rounded-full bg-[#0F172A] flex items-center justify-center mx-auto mb-6">
                <Briefcase size={28} className="text-[#D4AF37]" />
              </div>
              <h3 className="font-heading font-bold text-[#0F172A] text-2xl mb-4">No Current Openings</h3>
              <p className="font-body text-slate-600 leading-relaxed mb-8">
                There are no active recruitment positions at this time. Please check back later or send your CV to the college office. We always welcome expressions of interest from qualified educators.
              </p>
              <Link to="/contact"
                className="inline-flex items-center gap-2 bg-[#7F1D1D] text-white font-body font-semibold px-6 py-3 rounded-xl hover:bg-[#991B1B] transition-colors">
                Submit Expression of Interest
              </Link>
            </div>
          </AnimatedSection>

          {/* Requirements note */}
          <AnimatedSection variant="fadeInUp" delay={0.2} className="mt-16 max-w-3xl mx-auto">
            <div className="bg-[#0F172A] text-white rounded-3xl p-10">
              <h3 className="font-heading font-bold text-white text-xl mb-6">General Requirements</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { icon: FileText, title: 'Teaching Staff', desc: 'Relevant subject-matter degrees, B.Ed./M.Ed. qualification, and Maharashtra state eligibility.' },
                  { icon: Clock, title: 'Administrative Staff', desc: 'Graduate degree with relevant experience in educational administration and office management.' },
                ].map((r) => (
                  <div key={r.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 flex items-center justify-center flex-shrink-0">
                      <r.icon size={18} className="text-[#D4AF37]" />
                    </div>
                    <div>
                      <p className="font-body font-bold text-white mb-1">{r.title}</p>
                      <p className="font-body text-slate-400 text-sm">{r.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </Container>
      </Section>
    </main>
  );
}

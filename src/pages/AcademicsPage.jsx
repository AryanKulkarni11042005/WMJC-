import { motion } from 'framer-motion';
import { Atom, TrendingUp, Monitor, Database, Cpu, ArrowRight, CheckCircle, BookOpen, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Section, Container, SectionHeader } from '../components/ui/Layout';
import AnimatedSection, { AnimatedItem } from '../components/ui/AnimatedSection';
import { programs } from '../data/siteData';

const iconMap = { Atom, TrendingUp, Monitor, Database, Cpu };

function PageHero({ title, subtitle, breadcrumb }) {
  return (
    <div className="relative bg-[#0F172A] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px'
        }} />
        <div className="absolute right-0 top-0 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl" />
      </div>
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

const programColors = {
  science: { accent: '#1d4ed8', light: '#dbeafe' },
  commerce: { accent: '#0d9488', light: '#ccfbf1' },
  'computer-science': { accent: '#7c3aed', light: '#ede9fe' },
  'information-technology': { accent: '#0891b2', light: '#cffafe' },
  electronics: { accent: '#ea580c', light: '#ffedd5' },
};

export default function AcademicsPage() {
  return (
    <main>
      <PageHero
        breadcrumb="Academics"
        title="Academic Programs"
        subtitle="WMJC offers five industry-recognized programs across Science, Commerce, and Bifocal streams, preparing students for higher education and professional success."
      />

      {/* Programs */}
      <Section className="bg-white">
        <Container>
          <AnimatedSection variant="fadeInUp" className="mb-16 text-center">
            <SectionHeader label="Courses" title="Our Programs" center />
          </AnimatedSection>

          <div className="flex flex-col gap-10">
            {programs.map((prog, i) => {
              const Icon = iconMap[prog.icon] || BookOpen;
              const colors = programColors[prog.id];
              return (
                <AnimatedSection key={prog.id} variant={i % 2 === 0 ? 'slideInLeft' : 'slideInRight'}>
                  <div id={prog.id} className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    {/* Color block */}
                    <div className="lg:col-span-1 flex flex-col items-center justify-center p-10"
                      style={{ background: `linear-gradient(135deg, ${colors.accent}22, ${colors.accent}08)`, borderRight: `4px solid ${colors.accent}` }}>
                      <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg"
                        style={{ background: colors.light }}>
                        <Icon size={36} strokeWidth={1.5} style={{ color: colors.accent }} />
                      </div>
                      <span className="inline-flex font-body font-bold text-xs px-3 py-1.5 rounded-full mb-4"
                        style={{ background: colors.light, color: colors.accent }}>
                        {prog.stream} · {prog.board}
                      </span>
                      <h2 className="font-heading font-bold text-[#0F172A] text-2xl text-center">{prog.name}</h2>
                    </div>

                    {/* Details */}
                    <div className="lg:col-span-2 p-10">
                      <p className="font-body text-slate-600 text-base leading-relaxed mb-8">{prog.description}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                        <div>
                          <h3 className="font-body font-bold text-[#0F172A] text-sm uppercase tracking-wider mb-4">Subjects</h3>
                          <ul className="flex flex-col gap-2">
                            {prog.subjects.map((s) => (
                              <li key={s} className="flex items-center gap-3 font-body text-slate-600 text-sm">
                                <CheckCircle size={14} style={{ color: colors.accent }} />
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="font-body font-bold text-[#0F172A] text-sm uppercase tracking-wider mb-4">Details</h3>
                          <div className="flex flex-col gap-2">
                            {[
                              { label: 'Board', val: prog.board },
                              { label: 'Stream', val: prog.stream },
                              { label: 'Available Seats', val: `${prog.seats} seats` },
                            ].map(({ label, val }) => (
                              <div key={label} className="flex gap-2 text-sm font-body">
                                <span className="text-slate-400 min-w-[120px]">{label}:</span>
                                <span className="text-[#0F172A] font-semibold">{val}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <Link to="/admissions"
                        className="inline-flex items-center gap-2 font-body font-semibold text-sm px-6 py-3 rounded-xl text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                        style={{ background: colors.accent }}>
                        Apply for {prog.name}
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Results & Exams */}
      <Section id="exams" className="bg-slate-50">
        <Container>
          <AnimatedSection variant="fadeInUp" className="text-center mb-16">
            <SectionHeader label="Examinations" title="Exams & Results" center
              subtitle="WMJC follows examination schedules as prescribed by MSBSHSE for HSC and MSBTE for bifocal programs." />
          </AnimatedSection>
          <AnimatedSection stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: BookOpen, title: 'HSC Board Exams', desc: 'Annual HSC examinations conducted as per MSBSHSE, Pune schedule. Students appear for theory and practical examinations.' },
              { icon: Award, title: 'Internal Assessments', desc: 'Regular unit tests, term exams, and practicals form the continuous internal assessment for all programs.' },
              { icon: CheckCircle, title: 'Results', desc: 'HSC results declared by MSBSHSE. Students can check results on the official Maharashtra board website or the college notice board.' },
            ].map((item) => (
              <AnimatedItem key={item.title} variant="fadeInUp">
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 h-full">
                  <div className="w-12 h-12 rounded-xl bg-[#0F172A] flex items-center justify-center mb-5">
                    <item.icon size={22} className="text-[#D4AF37]" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-heading font-bold text-[#0F172A] text-xl mb-4">{item.title}</h3>
                  <p className="font-body text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedSection>
        </Container>
      </Section>
    </main>
  );
}

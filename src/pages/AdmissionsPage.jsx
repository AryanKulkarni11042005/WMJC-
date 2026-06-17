import { motion } from 'framer-motion';
import { CheckCircle, FileText, Upload, Star, Download, AlertCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Section, Container, SectionHeader } from '../components/ui/Layout';
import AnimatedSection, { AnimatedItem } from '../components/ui/AnimatedSection';
import { admissionProcess, programs } from '../data/siteData';

const iconMap = { CheckCircle, FileText, Upload, Star };

function PageHero({ title, subtitle, breadcrumb }) {
  return (
    <div className="relative bg-[#0F172A] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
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

export default function AdmissionsPage() {
  return (
    <main>
      <PageHero
        breadcrumb="Admissions"
        title="Admissions"
        subtitle="Join the WMJC family. Applications open for HSC Science, Commerce, and all Bifocal programs for the 2024–25 academic year."
      />

      {/* Important Notice */}
      <Section className="bg-[#FEF3C7] py-8">
        <Container>
          <div className="flex items-start gap-4">
            <AlertCircle size={22} className="text-[#92400E] flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-body font-bold text-[#92400E]">Admissions Open 2024–25</p>
              <p className="font-body text-[#78350F] text-sm mt-1">
                Applications are now being accepted for all programs. Contact the college office for form availability and submission deadlines. Admission is subject to merit and seat availability.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Process */}
      <Section id="process" className="bg-white">
        <Container>
          <AnimatedSection variant="fadeInUp" className="mb-16 text-center">
            <SectionHeader label="How to Apply" title="Admission Process" center
              subtitle="Follow these four steps to secure your place at WMJC." />
          </AnimatedSection>

          <AnimatedSection stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {admissionProcess.map((step) => {
              const Icon = iconMap[step.icon] || CheckCircle;
              return (
                <AnimatedItem key={step.step} variant="fadeInUp">
                  <div className="group relative bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/30 transition-all duration-300 text-center">
                    {/* Step number */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center shadow-lg">
                      <span className="font-stats font-bold text-[#0F172A] text-sm">{step.step}</span>
                    </div>
                    <div className="w-14 h-14 rounded-xl bg-[#0F172A] group-hover:bg-[#7F1D1D] flex items-center justify-center mx-auto mt-4 mb-5 transition-colors duration-300">
                      <Icon size={24} className="text-[#D4AF37]" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-heading font-bold text-[#0F172A] text-lg mb-3">{step.title}</h3>
                    <p className="font-body text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </AnimatedItem>
              );
            })}
          </AnimatedSection>
        </Container>
      </Section>

      {/* Eligibility */}
      <Section id="eligibility" className="bg-slate-50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <AnimatedSection variant="slideInLeft">
              <SectionHeader label="Requirements" title="Eligibility Criteria" />
              <div className="flex flex-col gap-4">
                {[
                  'SSC (10th) pass from any recognised board',
                  'Minimum 35% marks in aggregate (general category)',
                  'For Science: Mathematics and Science as core subjects in SSC',
                  'For Bifocal (CS/IT/Electronics): Physics and Mathematics required',
                  'Leaving Certificate from previous institution',
                  'Valid Caste/Category Certificate if applying under reserved category',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 bg-white rounded-xl p-4 border border-slate-100">
                    <CheckCircle size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <p className="font-body text-slate-700 text-sm leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection variant="slideInRight">
              <SectionHeader label="Documents" title="Required Documents" />
              <div className="flex flex-col gap-3">
                {[
                  'SSC Marksheet (Original + 2 copies)',
                  'Leaving Certificate / Transfer Certificate',
                  'Aadhar Card / Photo ID',
                  '4 recent passport-size photographs',
                  'Caste Certificate (for reserved categories)',
                  'Income Certificate (for EBC scholarship)',
                  'Domicile Certificate',
                ].map((doc, i) => (
                  <div key={doc} className="flex items-center gap-3 bg-white rounded-xl p-4 border border-slate-100">
                    <span className="w-7 h-7 rounded-lg bg-[#0F172A] text-white flex items-center justify-center font-stats font-bold text-xs flex-shrink-0">
                      {i + 1}
                    </span>
                    <p className="font-body text-slate-700 text-sm">{doc}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </Section>

      {/* Programs overview */}
      <Section id="guidelines" className="bg-white">
        <Container>
          <AnimatedSection variant="fadeInUp" className="mb-12 text-center">
            <SectionHeader label="Programs" title="Available Programs" center />
          </AnimatedSection>
          <AnimatedSection stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {programs.map((p) => (
              <AnimatedItem key={p.id} variant="fadeInUp">
                <div className="bg-slate-50 hover:bg-[#0F172A] group rounded-2xl p-6 text-center border border-slate-200 hover:border-[#D4AF37]/30 transition-all duration-300 cursor-pointer h-full flex flex-col items-center justify-center gap-3">
                  <p className="font-heading font-bold text-[#0F172A] group-hover:text-white text-base transition-colors">{p.name}</p>
                  <span className="font-body text-xs text-slate-500 group-hover:text-slate-400 transition-colors">{p.board} · {p.seats} seats</span>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedSection>

          <AnimatedSection variant="fadeInUp" delay={0.3} className="text-center mt-10">
            <Link to="/academics"
              className="inline-flex items-center gap-2 font-body font-semibold text-[#7F1D1D] hover:text-[#991B1B] group transition-colors">
              View full academic details
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="bg-[#7F1D1D]">
        <Container>
          <AnimatedSection variant="fadeInUp" className="text-center">
            <h2 className="font-heading font-bold text-white text-4xl mb-6">Ready to Apply?</h2>
            <p className="font-body text-white/80 text-lg mb-10 max-w-xl mx-auto">
              Visit the college office or contact us for admission forms and further guidance. We're here to help.
            </p>
            <Link to="/contact"
              className="inline-flex items-center gap-2 bg-white text-[#7F1D1D] hover:bg-[#D4AF37] hover:text-[#0F172A] font-body font-bold text-base px-8 py-4 rounded-xl transition-all duration-300">
              Contact the Admissions Office
              <ArrowRight size={18} />
            </Link>
          </AnimatedSection>
        </Container>
      </Section>
    </main>
  );
}

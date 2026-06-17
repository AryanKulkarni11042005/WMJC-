import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Section, Container } from '../ui/Layout';
import AnimatedSection from '../ui/AnimatedSection';

const highlights = [
  'Science, Commerce & Bifocal programs',
  'MSBSHSE & MSBTE recognized',
  'Merit-based fair admission process',
  'Scholarship support for eligible students',
];

export default function AdmissionsCTASection() {
  return (
    <Section className="bg-[#7F1D1D] relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-black/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-px bg-white/10" />
      </div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <AnimatedSection variant="slideInLeft">
            <p className="font-body font-semibold text-xs tracking-[0.2em] uppercase text-white/60 mb-4">
              Admissions Open 2024–25
            </p>
            <h2 className="font-heading font-bold text-white leading-tight mb-6"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              Begin Your Journey at WMJC
            </h2>
            <p className="font-body text-white/80 text-lg leading-relaxed mb-8">
              Applications are now open for HSC Science, Commerce, and Bifocal programs. Join a community committed to academic excellence and holistic growth.
            </p>

            {/* Highlights */}
            <div className="flex flex-col gap-3 mb-10">
              {highlights.map((h) => (
                <div key={h} className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-[#D4AF37] flex-shrink-0" />
                  <span className="font-body text-white/90 text-sm">{h}</span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 bg-white text-[#7F1D1D] hover:bg-[#D4AF37] hover:text-[#0F172A] font-body font-bold text-base px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-0.5"
              >
                <GraduationCap size={20} />
                Apply Now
              </Link>
              <Link
                to="/academics"
                className="inline-flex items-center gap-2 bg-transparent border-2 border-white/30 hover:border-white text-white font-body font-semibold text-base px-8 py-4 rounded-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                Explore Programs
                <ArrowRight size={18} />
              </Link>
            </div>
          </AnimatedSection>

          {/* Right: Stats cards */}
          <AnimatedSection variant="slideInRight">
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: '2008', label: 'Established', icon: '🏛️' },
                { val: '5', label: 'Programs', icon: '📚' },
                { val: '800+', label: 'Students', icon: '🎓' },
                { val: '100%', label: 'Commitment', icon: '⭐' },
              ].map((s) => (
                <motion.div
                  key={s.label}
                  whileHover={{ scale: 1.04 }}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition-all duration-200"
                >
                  <div className="text-3xl mb-3">{s.icon}</div>
                  <p className="font-stats font-bold text-white text-2xl mb-1">{s.val}</p>
                  <p className="font-body text-white/60 text-sm">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </Section>
  );
}

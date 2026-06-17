import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Building } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Section, Container } from '../ui/Layout';
import AnimatedSection from '../ui/AnimatedSection';

export default function CampusSection() {
  return (
    <Section className="bg-slate-50 overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Images */}
          <AnimatedSection variant="slideInLeft">
            <div className="relative">
              {/* Main image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img
                  src="/images/campus1.jpg"
                  alt="WMJC Main Campus Building"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.parentNode.classList.add('bg-gradient-to-br', 'from-slate-800', 'to-slate-900');
                    e.target.style.display = 'none';
                  }}
                />
                {/* Image overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                {/* Campus tag */}
                <div className="absolute bottom-5 left-5">
                  <div className="glass rounded-xl px-4 py-2.5 flex items-center gap-2">
                    <MapPin size={14} className="text-[#D4AF37]" />
                    <span className="font-body text-white text-sm font-medium">Neelam Nagar, Mulund (E)</span>
                  </div>
                </div>
              </div>

              {/* Secondary image overlay */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -bottom-8 -right-8 w-48 h-36 lg:w-56 lg:h-44 rounded-2xl overflow-hidden border-4 border-white shadow-xl"
              >
                <img
                  src="/images/campus2.jpg"
                  alt="Sharada Nilayam Complex"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.parentNode.classList.add('bg-gradient-to-br', 'from-[#7F1D1D]', 'to-[#991B1B]');
                    e.target.style.display = 'none';
                  }}
                />
              </motion.div>

              {/* Campus size badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="absolute -top-6 -left-6 bg-[#0F172A] text-white rounded-2xl p-5 shadow-xl"
              >
                <Building size={24} className="text-[#D4AF37] mb-2" />
                <p className="font-stats font-bold text-2xl text-white">75K+</p>
                <p className="font-body text-slate-400 text-xs">Sq.ft. Campus</p>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Right: Content */}
          <AnimatedSection variant="slideInRight">
            <div>
              <p className="font-body font-semibold text-xs tracking-[0.2em] uppercase text-[#7F1D1D] mb-4">
                Our Campus
              </p>
              <h2 className="font-heading font-bold text-[#0F172A] text-4xl lg:text-5xl leading-tight mb-6">
                A Campus Built for{' '}
                <span className="text-[#7F1D1D] italic">Excellence</span>
              </h2>
              <div className="section-divider mb-8" />

              <p className="font-body text-slate-600 text-lg leading-relaxed mb-6">
                The Wamanrao Muranjan Junior College is housed in the <strong className="text-[#0F172A]">Sharada Nilayam Complex</strong> — a sprawling 50,000 sq.ft. campus with 25,000 sq.ft. of dedicated playground, located in the northeastern suburb of Mumbai.
              </p>
              <p className="font-body text-slate-600 leading-relaxed mb-10">
                The overall environment in the college is invigorating with a focus on the overall development of students, who join the college from a variety of socio-economic backgrounds. The student is admitted into an atmosphere of learning and encouragement.
              </p>

              {/* Feature bullets */}
              <div className="grid grid-cols-2 gap-4 mb-10">
                {[
                  'Modern Science Labs',
                  'Well-Stocked Library',
                  '25K Sq.ft. Playground',
                  'Gymnasium & Gymkhana',
                  'Hygienic Canteen',
                  'Safe Campus Environment',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                    </div>
                    <span className="font-body text-slate-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/facilities"
                className="inline-flex items-center gap-2 font-body font-semibold text-[#7F1D1D] hover:text-[#991B1B] group transition-colors"
              >
                Explore all facilities
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </Section>
  );
}

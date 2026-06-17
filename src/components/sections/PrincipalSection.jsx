import { motion } from 'framer-motion';
import { Quote, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Section, Container } from '../ui/Layout';
import AnimatedSection from '../ui/AnimatedSection';

export default function PrincipalSection() {
  return (
    <Section className="bg-[#0F172A] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-full opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, #D4AF37 0%, transparent 50%), radial-gradient(circle at 80% 50%, #7F1D1D 0%, transparent 50%)'
          }}
        />
      </div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <AnimatedSection variant="slideInLeft">
            <div className="relative max-w-sm mx-auto lg:mx-0">
              {/* Frame decoration */}
              <div className="absolute -inset-3 rounded-3xl border border-[#D4AF37]/20" />
              <div className="absolute -inset-6 rounded-3xl border border-[#D4AF37]/10" />

              {/* Photo */}
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-slate-800">
                <img
                  src="/images/principal.jpg"
                  alt="Vice Principal, WMJC"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    // Show placeholder
                  }}
                />
                {/* Placeholder when no photo */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-700">
                  <div className="w-24 h-24 rounded-full bg-slate-600 flex items-center justify-center mb-4">
                    <span className="font-heading text-3xl text-slate-400">VP</span>
                  </div>
                  <p className="font-body text-slate-400 text-sm">Vice Principal</p>
                  <p className="font-body text-slate-500 text-xs">WMJC</p>
                </div>
              </div>

              {/* Name card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute -bottom-6 left-8 right-8 bg-[#D4AF37] rounded-xl p-4 text-center shadow-xl"
              >
                <p className="font-heading font-bold text-[#0F172A] text-base">Vice Principal's Desk</p>
                <p className="font-body text-[#7c2d12] text-xs mt-0.5">Wamanrao Muranjan Junior College</p>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection variant="slideInRight" className="lg:pt-0 pt-12">
            <p className="font-body font-semibold text-xs tracking-[0.2em] uppercase text-[#D4AF37] mb-4">
              Leadership
            </p>
            <h2 className="font-heading font-bold text-white text-4xl lg:text-5xl leading-tight mb-8">
              A Message from{' '}
              <span className="text-[#D4AF37] italic">Leadership</span>
            </h2>

            {/* Quote */}
            <div className="relative mb-8">
              <Quote size={48} className="text-[#D4AF37]/20 absolute -top-4 -left-2" />
              <div className="pl-6 border-l-2 border-[#D4AF37]/40">
                <p className="font-heading text-slate-300 text-xl leading-relaxed italic mb-4">
                  "The student is admitted into an atmosphere of learning and encouragement by a process of interaction, which provides for sharing of information and exchange of ideas, thereby supporting the overall learning process."
                </p>
                <p className="font-body text-slate-400 leading-relaxed">
                  At WMJC, we believe that education is not merely about academic achievement, but about nurturing well-rounded individuals who are prepared to face the challenges of the modern world with confidence and integrity.
                </p>
              </div>
            </div>

            <Link
              to="/about#principal"
              className="inline-flex items-center gap-2 font-body font-semibold text-[#D4AF37] hover:text-[#E8C547] group transition-colors"
            >
              Read full message
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </Container>
    </Section>
  );
}

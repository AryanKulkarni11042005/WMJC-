import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { Section, Container, SectionHeader } from '../ui/Layout';
import AnimatedSection, { AnimatedItem } from '../ui/AnimatedSection';
import { whyWMJC } from '../../data/siteData';

export default function WhyWMJCSection() {
  return (
    <Section className="bg-slate-50">
      <Container>
        <AnimatedSection variant="fadeInUp">
          <SectionHeader
            label="Why Choose Us"
            title="The WMJC Advantage"
            subtitle="Discover what sets Wamanrao Muranjan Junior College apart as a premier educational institution in Mumbai."
            center
          />
        </AnimatedSection>

        <AnimatedSection stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyWMJC.map((item, i) => {
            const Icon = LucideIcons[item.icon] || LucideIcons.Star;
            return (
              <AnimatedItem key={item.title} variant="fadeInUp">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl border border-slate-100 hover:border-[#D4AF37]/20 transition-all duration-300 h-full"
                >
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#1E293B] group-hover:from-[#7F1D1D] group-hover:to-[#991B1B] flex items-center justify-center mb-6 transition-all duration-400 shadow-lg">
                    <Icon size={26} className="text-[#D4AF37]" strokeWidth={1.5} />
                  </div>

                  {/* Number accent */}
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="font-heading font-bold text-[#0F172A] text-xl leading-tight group-hover:text-[#7F1D1D] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <span className="font-stats font-bold text-slate-100 text-4xl leading-none -mt-2 -mr-2 select-none">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="font-body text-slate-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>

                  {/* Hover line */}
                  <div className="h-0.5 w-0 group-hover:w-12 bg-gradient-to-r from-[#7F1D1D] to-[#D4AF37] mt-6 transition-all duration-400 rounded-full" />
                </motion.div>
              </AnimatedItem>
            );
          })}
        </AnimatedSection>
      </Container>
    </Section>
  );
}

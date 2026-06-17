import { motion } from 'framer-motion';
import { ClipboardList, Trophy, Bell, Download, Calendar, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Section, Container, SectionHeader } from '../ui/Layout';
import AnimatedSection, { AnimatedItem } from '../ui/AnimatedSection';
import { quickActions } from '../../data/siteData';

const iconMap = { ClipboardList, Trophy, Bell, Download, Calendar, Phone };

const cardColors = [
  { bg: 'from-[#7F1D1D] to-[#991B1B]', shadow: 'hover:shadow-red-900/30' },
  { bg: 'from-[#0F172A] to-[#1E293B]', shadow: 'hover:shadow-slate-900/40' },
  { bg: 'from-[#92400E] to-[#B45309]', shadow: 'hover:shadow-amber-900/30' },
  { bg: 'from-[#1e3a8a] to-[#1d4ed8]', shadow: 'hover:shadow-blue-900/30' },
  { bg: 'from-[#065f46] to-[#0d9488]', shadow: 'hover:shadow-teal-900/30' },
  { bg: 'from-[#4c1d95] to-[#7c3aed]', shadow: 'hover:shadow-purple-900/30' },
];

export default function QuickActionsSection() {
  return (
    <Section className="bg-white -mt-16 relative z-10">
      <Container>
        <AnimatedSection variant="fadeInUp" className="mb-12 text-center">
          <p className="font-body font-semibold text-xs tracking-[0.2em] uppercase text-[#7F1D1D] mb-3">
            Quick Access
          </p>
          <h2 className="font-heading font-bold text-[#0F172A] text-3xl sm:text-4xl">
            Everything You Need
          </h2>
          <div className="section-divider mx-auto mt-5" />
        </AnimatedSection>

        <AnimatedSection stagger className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickActions.map((action, i) => {
            const Icon = iconMap[action.icon];
            const colors = cardColors[i % cardColors.length];
            const isExternal = action.href.startsWith('http') || action.href.startsWith('#');

            return (
              <AnimatedItem key={action.label} variant="fadeInUp">
                {isExternal ? (
                  <a href={action.href} aria-label={action.label}>
                    <QuickCard Icon={Icon} label={action.label} colors={colors} />
                  </a>
                ) : (
                  <Link to={action.href} aria-label={action.label}>
                    <QuickCard Icon={Icon} label={action.label} colors={colors} />
                  </Link>
                )}
              </AnimatedItem>
            );
          })}
        </AnimatedSection>
      </Container>
    </Section>
  );
}

function QuickCard({ Icon, label, colors }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className={`group flex flex-col items-center gap-4 p-6 rounded-2xl bg-gradient-to-br ${colors.bg} text-white shadow-lg hover:shadow-xl ${colors.shadow} transition-shadow duration-300 cursor-pointer`}
    >
      <div className="w-12 h-12 rounded-xl bg-white/15 group-hover:bg-white/25 flex items-center justify-center transition-colors duration-300">
        {Icon && <Icon size={24} strokeWidth={1.5} />}
      </div>
      <span className="font-body font-semibold text-sm text-center leading-tight">{label}</span>
    </motion.div>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Atom, TrendingUp, Monitor, Database, Cpu, ArrowRight, Users, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Section, Container, SectionHeader } from '../ui/Layout';
import AnimatedSection, { AnimatedItem } from '../ui/AnimatedSection';
import { programs } from '../../data/siteData';

const iconMap = { Atom, TrendingUp, Monitor, Database, Cpu };

const programColors = {
  science: { light: '#dbeafe', accent: '#1d4ed8', dark: '#1e3a8a' },
  commerce: { light: '#ccfbf1', accent: '#0d9488', dark: '#065f46' },
  'computer-science': { light: '#ede9fe', accent: '#7c3aed', dark: '#4c1d95' },
  'information-technology': { light: '#cffafe', accent: '#0891b2', dark: '#164e63' },
  electronics: { light: '#ffedd5', accent: '#ea580c', dark: '#7c2d12' },
};

export default function ProgramsSection() {
  const [active, setActive] = useState(null);

  return (
    <Section className="bg-white">
      <Container>
        <AnimatedSection variant="fadeInUp">
          <SectionHeader
            label="Academic Programs"
            title="Programs We Offer"
            subtitle="Five cutting-edge programs recognized by MSBSHSE and MSBTE, designed to prepare students for higher education and career success."
            center
          />
        </AnimatedSection>

        {/* Program Cards */}
        <AnimatedSection stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {programs.map((prog) => {
            const Icon = iconMap[prog.icon] || Atom;
            const colors = programColors[prog.id] || programColors.science;
            const isActive = active === prog.id;

            return (
              <AnimatedItem key={prog.id} variant="scaleIn">
                <motion.div
                  layout
                  onHoverStart={() => setActive(prog.id)}
                  onHoverEnd={() => setActive(null)}
                  className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 ${
                    isActive ? 'shadow-2xl' : 'shadow-md hover:shadow-lg'
                  }`}
                  style={{
                    background: isActive
                      ? `linear-gradient(135deg, ${colors.dark}, ${colors.accent})`
                      : 'white',
                    border: `2px solid ${isActive ? colors.accent : '#f1f5f9'}`,
                  }}
                >
                  <div className="p-7">
                    {/* Icon */}
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300"
                      style={{
                        background: isActive ? 'rgba(255,255,255,0.15)' : colors.light,
                      }}
                    >
                      <Icon
                        size={26}
                        strokeWidth={1.5}
                        style={{ color: isActive ? 'white' : colors.accent }}
                      />
                    </div>

                    {/* Stream badge */}
                    <div
                      className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full mb-4 font-body"
                      style={{
                        background: isActive ? 'rgba(255,255,255,0.15)' : colors.light,
                        color: isActive ? 'white' : colors.accent,
                      }}
                    >
                      {prog.stream}
                    </div>

                    {/* Name */}
                    <h3
                      className="font-heading font-bold text-xl leading-tight mb-3 transition-colors duration-300"
                      style={{ color: isActive ? 'white' : '#0F172A' }}
                    >
                      {prog.name}
                    </h3>

                    {/* Description */}
                    <p
                      className="font-body text-sm leading-relaxed mb-5 transition-colors duration-300"
                      style={{ color: isActive ? 'rgba(255,255,255,0.8)' : '#64748b' }}
                    >
                      {prog.description}
                    </p>

                    {/* Subjects */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mb-5"
                        >
                          <p className="text-xs text-white/60 font-body uppercase tracking-wider mb-2">Subjects</p>
                          <ul className="flex flex-col gap-1">
                            {prog.subjects.map((s) => (
                              <li key={s} className="text-xs text-white/90 font-body flex items-center gap-2">
                                <span className="w-1 h-1 rounded-full bg-white/60" />
                                {s}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Users
                          size={13}
                          style={{ color: isActive ? 'rgba(255,255,255,0.6)' : '#94a3b8' }}
                        />
                        <span
                          className="font-body text-xs"
                          style={{ color: isActive ? 'rgba(255,255,255,0.7)' : '#94a3b8' }}
                        >
                          {prog.seats} seats
                        </span>
                      </div>
                      <Link
                        to={`/academics#${prog.id}`}
                        className="flex items-center gap-1 text-xs font-semibold font-body transition-colors"
                        style={{ color: isActive ? 'white' : colors.accent }}
                      >
                        Learn more <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatedItem>
            );
          })}
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection variant="fadeInUp" delay={0.3} className="text-center mt-12">
          <Link
            to="/academics"
            className="inline-flex items-center gap-2 font-body font-semibold text-[#7F1D1D] hover:text-[#991B1B] text-base group transition-colors"
          >
            View all academic details
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>
      </Container>
    </Section>
  );
}

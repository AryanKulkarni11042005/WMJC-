import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Palette, Trophy, Users, Calendar } from 'lucide-react';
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

const activities = [
  { icon: BookOpen, title: 'Academic Activities', items: ['Science Exhibitions', 'Quiz Competitions', 'Essay Writing', 'Debate Competitions', 'Mathematics Olympiad', 'Project Presentations'], color: '#1d4ed8' },
  { icon: Palette, title: 'Cultural Activities', items: ['Annual Cultural Festival (Tarangini)', 'Dance & Drama', 'Music Competitions', 'Painting & Art', 'Elocution', 'Mono Acting'], color: '#7c3aed' },
  { icon: Trophy, title: 'Sports Activities', items: ['Cricket', 'Football', 'Kabaddi', 'Athletics', 'Table Tennis', 'Badminton'], color: '#0d9488' },
  { icon: Users, title: 'Social Activities', items: ['NCC', 'NSS', 'Blood Donation Camps', 'Tree Plantation', 'Environmental Awareness', 'Community Service'], color: '#ea580c' },
];

export default function ActivitiesPage() {
  return (
    <main>
      <PageHero breadcrumb="Activities" title="Activities"
        subtitle="WMJC fosters holistic development through a rich calendar of academic, cultural, sports, and social activities." />

      <Section className="bg-white">
        <Container>
          <AnimatedSection variant="fadeInUp" className="mb-16 text-center">
            <SectionHeader label="Student Life" title="Beyond the Classroom" center
              subtitle="Our vibrant activity program ensures every student discovers and develops their unique potential." />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activities.map((act) => (
              <AnimatedSection key={act.title} variant="fadeInUp">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl overflow-hidden transition-shadow duration-300"
                >
                  <div className="p-2" style={{ background: `linear-gradient(135deg, ${act.color}15, ${act.color}05)` }}>
                    <div className="p-6 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: act.color }}>
                        <act.icon size={22} className="text-white" strokeWidth={1.5} />
                      </div>
                      <h3 className="font-heading font-bold text-[#0F172A] text-xl">{act.title}</h3>
                    </div>
                  </div>
                  <div className="p-6 pt-0">
                    <ul className="grid grid-cols-2 gap-2">
                      {act.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 font-body text-slate-600 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: act.color }} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}

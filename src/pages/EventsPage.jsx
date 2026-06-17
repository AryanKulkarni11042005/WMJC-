import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { Section, Container, SectionHeader } from '../components/ui/Layout';
import AnimatedSection, { AnimatedItem } from '../components/ui/AnimatedSection';
import { events } from '../data/siteData';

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

const categoryColors = {
  Cultural: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  Academic: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  Sports: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
};

export default function EventsPage() {
  return (
    <main>
      <PageHero breadcrumb="Events" title="Events & Activities"
        subtitle="Stay connected with the vibrant academic and cultural life at Wamanrao Muranjan Junior College." />

      <Section className="bg-white">
        <Container>
          <AnimatedSection variant="fadeInUp" className="mb-16 text-center">
            <SectionHeader label="Calendar" title="Upcoming Events" center />
          </AnimatedSection>

          <AnimatedSection stagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((event) => {
              const date = new Date(event.date);
              const colors = categoryColors[event.category] || { bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-200' };
              return (
                <AnimatedItem key={event.id} variant="fadeInUp">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl overflow-hidden transition-shadow duration-300"
                  >
                    <div className="flex">
                      {/* Date block */}
                      <div className="bg-[#0F172A] text-white p-6 flex flex-col items-center justify-center min-w-[90px]">
                        <p className="font-stats font-bold text-3xl text-[#D4AF37]">{date.getDate()}</p>
                        <p className="font-body text-slate-300 text-sm">{date.toLocaleDateString('en-IN', { month: 'short' })}</p>
                        <p className="font-body text-slate-500 text-xs">{date.getFullYear()}</p>
                      </div>

                      {/* Content */}
                      <div className="p-6 flex-1">
                        <span className={`inline-flex items-center gap-1.5 font-body text-xs font-semibold px-3 py-1 rounded-full border mb-3 ${colors.bg} ${colors.text} ${colors.border}`}>
                          <Sparkles size={10} /> {event.category}
                        </span>
                        <h3 className="font-heading font-bold text-[#0F172A] text-lg mb-2">{event.title}</h3>
                        <p className="font-body text-slate-500 text-sm leading-relaxed mb-4">{event.description}</p>
                        <div className="flex flex-wrap gap-4 text-xs text-slate-400">
                          <span className="flex items-center gap-1.5"><Clock size={12} className="text-[#D4AF37]" />{event.time}</span>
                          <span className="flex items-center gap-1.5"><MapPin size={12} className="text-[#D4AF37]" />{event.venue}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatedItem>
              );
            })}
          </AnimatedSection>
        </Container>
      </Section>
    </main>
  );
}

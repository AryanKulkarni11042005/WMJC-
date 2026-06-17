import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Section, Container, SectionHeader } from '../ui/Layout';
import AnimatedSection, { AnimatedItem } from '../ui/AnimatedSection';
import { events } from '../../data/siteData';

const categoryColors = {
  Cultural: { bg: 'bg-purple-50', text: 'text-purple-700', dot: 'bg-purple-400', border: 'border-purple-200' },
  Academic: { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-400', border: 'border-blue-200' },
  Sports: { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-400', border: 'border-green-200' },
  General: { bg: 'bg-slate-50', text: 'text-slate-700', dot: 'bg-slate-400', border: 'border-slate-200' },
};

export default function EventsSection() {
  return (
    <Section className="bg-slate-50">
      <Container>
        <AnimatedSection variant="fadeInUp">
          <SectionHeader
            label="Upcoming Events"
            title="What's Happening at WMJC"
            subtitle="Stay connected with the vibrant life at Wamanrao Muranjan Junior College."
          />
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#D4AF37]/60 via-[#D4AF37]/20 to-transparent" />

          <AnimatedSection stagger className="flex flex-col gap-10">
            {events.map((event, i) => {
              const colors = categoryColors[event.category] || categoryColors.General;
              const date = new Date(event.date);
              const isLeft = i % 2 === 0;

              return (
                <AnimatedItem key={event.id} variant={isLeft ? 'slideInLeft' : 'slideInRight'}>
                  <div className={`relative flex items-start gap-8 ${
                    isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } flex-col lg:items-center`}>

                    {/* Timeline dot */}
                    <div className="absolute left-8 lg:left-1/2 -translate-x-1/2 z-10 hidden lg:flex flex-col items-center">
                      <div className={`w-4 h-4 rounded-full ${colors.dot} border-4 border-white shadow-lg timeline-dot`} />
                    </div>

                    {/* Date block (desktop) */}
                    <div className={`hidden lg:flex lg:w-5/12 ${isLeft ? 'justify-end pr-12' : 'justify-start pl-12'}`}>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="bg-[#0F172A] text-white rounded-2xl px-6 py-5 text-center shadow-lg min-w-[100px]"
                      >
                        <p className="font-stats font-bold text-3xl text-[#D4AF37] leading-none">
                          {date.getDate()}
                        </p>
                        <p className="font-body text-slate-300 text-sm mt-1">
                          {date.toLocaleDateString('en-IN', { month: 'short' })}
                        </p>
                        <p className="font-body text-slate-500 text-xs">
                          {date.getFullYear()}
                        </p>
                      </motion.div>
                    </div>

                    {/* Event Card */}
                    <div className={`w-full lg:w-5/12 ${isLeft ? 'lg:pl-12' : 'lg:pr-12'} pl-16 lg:pl-0`}>
                      {/* Mobile dot */}
                      <div className="absolute left-6 top-3 lg:hidden">
                        <div className={`w-4 h-4 rounded-full ${colors.dot} border-4 border-white shadow-lg`} />
                      </div>

                      <motion.div
                        whileHover={{ y: -4, boxShadow: '0 16px 48px -8px rgba(15,23,42,0.15)' }}
                        transition={{ duration: 0.25 }}
                        className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 hover:border-[#D4AF37]/20 transition-all duration-300"
                      >
                        {/* Mobile date */}
                        <div className="lg:hidden flex items-center gap-2 mb-3">
                          <Calendar size={14} className="text-[#D4AF37]" />
                          <span className="font-body text-sm text-[#7F1D1D] font-semibold">
                            {date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                          </span>
                        </div>

                        {/* Category */}
                        <span className={`inline-flex items-center gap-1.5 font-body text-xs font-semibold px-3 py-1 rounded-full border mb-4 ${colors.bg} ${colors.text} ${colors.border}`}>
                          <Sparkles size={10} />
                          {event.category}
                        </span>

                        <h3 className="font-heading font-bold text-[#0F172A] text-xl mb-3 leading-tight">
                          {event.title}
                        </h3>
                        <p className="font-body text-slate-500 text-sm leading-relaxed mb-5">
                          {event.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                          <span className="flex items-center gap-1.5">
                            <Clock size={12} className="text-[#D4AF37]" />
                            {event.time}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin size={12} className="text-[#D4AF37]" />
                            {event.venue}
                          </span>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </AnimatedItem>
              );
            })}
          </AnimatedSection>
        </div>

        <AnimatedSection variant="fadeInUp" delay={0.4} className="text-center mt-14">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 font-body font-semibold text-[#7F1D1D] hover:text-[#991B1B] group transition-colors"
          >
            View all events
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>
      </Container>
    </Section>
  );
}

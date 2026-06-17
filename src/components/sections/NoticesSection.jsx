import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Calendar, Tag, ArrowRight, Search, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Section, Container, SectionHeader } from '../ui/Layout';
import AnimatedSection, { AnimatedItem } from '../ui/AnimatedSection';
import { notices } from '../../data/siteData';

const categories = ['All', 'Admissions', 'Examinations', 'Events', 'Scholarships', 'General'];

const categoryColors = {
  Admissions: 'bg-red-100 text-red-700',
  Examinations: 'bg-blue-100 text-blue-700',
  Events: 'bg-green-100 text-green-700',
  Scholarships: 'bg-purple-100 text-purple-700',
  General: 'bg-slate-100 text-slate-700',
};

export default function NoticesSection() {
  const [active, setActive] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = notices.filter((n) => {
    const matchCat = active === 'All' || n.category === active;
    const matchSearch =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <Section id="notices" className="bg-white">
      <Container>
        <AnimatedSection variant="fadeInUp">
          <SectionHeader
            label="Notice Board"
            title="Latest Notices & Announcements"
            subtitle="Stay up to date with important announcements, examination schedules, and institutional notices."
          />
        </AnimatedSection>

        {/* Controls */}
        <AnimatedSection variant="fadeInUp" delay={0.1} className="flex flex-col sm:flex-row gap-4 mb-10">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notices..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 font-body text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30 focus:border-[#D4AF37]/50 transition-all"
            />
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`font-body font-medium text-sm px-4 py-2 rounded-xl border transition-all duration-200 ${
                  active === cat
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#0F172A]/30 hover:text-[#0F172A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Notice Cards */}
        <div className="flex flex-col gap-4">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              <Search size={48} className="mx-auto mb-4 opacity-30" />
              <p className="font-body">No notices found matching your search.</p>
            </div>
          ) : (
            filtered.map((notice, i) => (
              <AnimatedSection key={notice.id} variant="fadeInUp" delay={i * 0.05}>
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                  className="group flex items-start gap-5 p-6 bg-white rounded-2xl border border-slate-100 hover:border-[#D4AF37]/30 hover:shadow-lg transition-all duration-300"
                >
                  {/* Left: icon */}
                  <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                    notice.urgent ? 'bg-red-50' : 'bg-slate-50'
                  }`}>
                    {notice.urgent
                      ? <AlertCircle size={20} className="text-[#7F1D1D]" />
                      : <Bell size={20} className="text-slate-400" />
                    }
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      {notice.urgent && (
                        <span className="font-body font-bold text-xs text-[#7F1D1D] bg-red-50 border border-red-100 px-2 py-0.5 rounded-full uppercase tracking-wide">
                          Urgent
                        </span>
                      )}
                      <span className={`font-body text-xs font-semibold px-2.5 py-0.5 rounded-full ${categoryColors[notice.category] || categoryColors.General}`}>
                        {notice.category}
                      </span>
                      <span className="flex items-center gap-1.5 font-body text-xs text-slate-400">
                        <Calendar size={11} />
                        {new Date(notice.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </span>
                    </div>
                    <h3 className="font-heading font-semibold text-[#0F172A] text-base group-hover:text-[#7F1D1D] transition-colors duration-200 mb-1.5 line-clamp-2">
                      {notice.title}
                    </h3>
                    <p className="font-body text-slate-500 text-sm line-clamp-2">{notice.excerpt}</p>
                  </div>

                  {/* Arrow */}
                  <div className="flex-shrink-0 self-center">
                    <ArrowRight size={18} className="text-slate-300 group-hover:text-[#D4AF37] group-hover:translate-x-1 transition-all duration-200" />
                  </div>
                </motion.div>
              </AnimatedSection>
            ))
          )}
        </div>

        {/* View All */}
        <AnimatedSection variant="fadeInUp" delay={0.3} className="text-center mt-10">
          <Link
            to="/notices"
            className="inline-flex items-center gap-2 font-body font-semibold text-[#7F1D1D] hover:text-[#991B1B] group transition-colors"
          >
            View all notices
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>
      </Container>
    </Section>
  );
}

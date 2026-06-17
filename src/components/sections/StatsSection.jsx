import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { Section, Container } from '../ui/Layout';
import AnimatedSection, { AnimatedItem } from '../ui/AnimatedSection';
import { stats } from '../../data/siteData';

function CountUp({ target, duration = 2200 }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const start = performance.now();
    const frame = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }, [started, target, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

export default function StatsSection() {
  return (
    <Section className="bg-[#0F172A] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-[#7F1D1D]/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl" />
        {/* Grid lines */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '64px 64px'
        }} />
      </div>

      <Container>
        {/* Header */}
        <AnimatedSection variant="fadeInUp" className="text-center mb-16">
          <p className="font-body font-semibold text-xs tracking-[0.2em] uppercase text-[#D4AF37] mb-4">
            By the Numbers
          </p>
          <h2 className="font-heading font-bold text-white text-3xl sm:text-4xl lg:text-5xl leading-tight">
            WMJC at a Glance
          </h2>
          <div className="section-divider mx-auto mt-6" />
        </AnimatedSection>

        {/* Stats Grid */}
        <AnimatedSection stagger className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {stats.map((stat) => {
            const Icon = LucideIcons[stat.icon] || LucideIcons.Star;
            return (
              <AnimatedItem key={stat.label} variant="fadeInUp">
                <div className="group flex flex-col items-center text-center p-6 rounded-2xl border border-white/5 hover:border-[#D4AF37]/20 hover:bg-white/3 transition-all duration-300">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 group-hover:bg-[#D4AF37]/20 flex items-center justify-center mb-6 transition-colors duration-300">
                    <Icon size={22} className="text-[#D4AF37]" strokeWidth={1.5} />
                  </div>

                  {/* Number */}
                  <div className="stat-number font-bold text-white leading-none mb-2" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
                    <CountUp target={stat.value} />
                    <span className="text-[#D4AF37]">{stat.suffix}</span>
                  </div>

                  {/* Label */}
                  <p className="font-body text-slate-400 text-sm leading-tight">{stat.label}</p>

                  {/* Bottom accent */}
                  <div className="h-px w-8 bg-[#D4AF37]/30 group-hover:w-16 group-hover:bg-[#D4AF37] mt-4 transition-all duration-400 rounded-full" />
                </div>
              </AnimatedItem>
            );
          })}
        </AnimatedSection>

        {/* Management note */}
        <AnimatedSection variant="fadeIn" delay={0.5} className="mt-16 text-center">
          <p className="font-body text-slate-500 text-sm">
            Established 2008 · Managed by Raosaheb Balaram Dnyandeo Thakur Vidyamandir, Mulund
          </p>
        </AnimatedSection>
      </Container>
    </Section>
  );
}

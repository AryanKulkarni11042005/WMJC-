import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Section, Container, SectionHeader } from '../ui/Layout';
import AnimatedSection from '../ui/AnimatedSection';

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    program: "HSC Science, Batch 2022",
    quote: "WMJC provided me with the perfect foundation for my engineering entrance preparation. The faculty's dedication and the lab facilities were exceptional. I secured admission to a top engineering college thanks to the rigorous training here.",
    initials: "PS",
    color: "#1d4ed8",
    rating: 5,
  },
  {
    id: 2,
    name: "Rahul Patil",
    program: "Computer Science Bifocal, Batch 2021",
    quote: "The Computer Science bifocal program gave me practical skills that set me apart. The hands-on approach and supportive teachers helped me land my first internship even before completing college.",
    initials: "RP",
    color: "#7c3aed",
    rating: 5,
  },
  {
    id: 3,
    name: "Anjali Desai",
    program: "HSC Commerce, Batch 2023",
    quote: "The commerce faculty at WMJC is incredible. They go beyond textbooks and connect concepts to real-world scenarios. The overall campus environment is welcoming and conducive to learning.",
    initials: "AD",
    color: "#0d9488",
    rating: 5,
  },
  {
    id: 4,
    name: "Siddharth Joshi",
    program: "Electronics Bifocal, Batch 2022",
    quote: "The electronics lab is well-equipped and the practicals gave me confidence in circuit design. WMJC is a place where students are truly supported to grow and succeed.",
    initials: "SJ",
    color: "#ea580c",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef(null);

  const goto = (idx) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent((idx + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timerRef.current);
  }, [current]);

  const t = testimonials[current];

  return (
    <Section className="bg-slate-50">
      <Container>
        <AnimatedSection variant="fadeInUp">
          <SectionHeader
            label="Student Voices"
            title="What Our Alumni Say"
            subtitle="Hear from students who shaped their futures at Wamanrao Muranjan Junior College."
            center
          />
        </AnimatedSection>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={t.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 60 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="bg-white rounded-3xl p-10 lg:p-14 shadow-xl border border-slate-100"
            >
              {/* Quote icon */}
              <Quote size={48} className="text-[#D4AF37]/30 mb-8" />

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="#D4AF37" className="text-[#D4AF37]" />
                ))}
              </div>

              {/* Quote text */}
              <p className="font-heading text-[#0F172A] text-xl lg:text-2xl leading-relaxed italic mb-10">
                "{t.quote}"
              </p>

              {/* Student info */}
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white font-heading font-bold text-lg flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}aa)` }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-body font-bold text-[#0F172A] text-base">{t.name}</p>
                  <p className="font-body text-slate-500 text-sm">{t.program}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goto(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => goto(current - 1)}
                className="w-10 h-10 rounded-full border border-slate-200 hover:border-[#D4AF37] flex items-center justify-center text-slate-500 hover:text-[#D4AF37] transition-all duration-200"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => goto(current + 1)}
                className="w-10 h-10 rounded-full border border-slate-200 hover:border-[#D4AF37] flex items-center justify-center text-slate-500 hover:text-[#D4AF37] transition-all duration-200"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

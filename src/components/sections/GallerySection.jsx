import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { Section, Container, SectionHeader } from '../ui/Layout';
import AnimatedSection, { AnimatedItem } from '../ui/AnimatedSection';

const galleryItems = [
  { id: 1, src: '/images/campus1.jpg', alt: 'WMJC Main Building', category: 'Campus', span: 'row-span-2' },
  { id: 2, src: '/images/activities1.jpg', alt: 'Student Art Activities', category: 'Activities' },
  { id: 3, src: '/images/campus2.jpg', alt: 'Sharada Nilayam', category: 'Campus' },
  { id: 4, src: '/images/activities2.jpg', alt: 'Cultural Programme', category: 'Activities', span: 'row-span-2' },
  { id: 5, src: '/images/campus1.jpg', alt: 'College Grounds', category: 'Campus' },
  { id: 6, src: '/images/activities1.jpg', alt: 'Student Life', category: 'Activities' },
];

const categories = ['All', 'Campus', 'Activities'];

export default function GallerySection() {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = filter === 'All' ? galleryItems : galleryItems.filter((g) => g.category === filter);

  return (
    <Section className="bg-white">
      <Container>
        <AnimatedSection variant="fadeInUp">
          <SectionHeader
            label="Gallery"
            title="Life at WMJC"
            subtitle="Glimpses of academics, cultural activities, and campus life at Wamanrao Muranjan Junior College."
            center
          />
        </AnimatedSection>

        {/* Filter */}
        <AnimatedSection variant="fadeInUp" delay={0.1} className="flex justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`font-body font-medium text-sm px-5 py-2 rounded-full border transition-all duration-200 ${
                filter === cat
                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-[#0F172A]/40 hover:text-[#0F172A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </AnimatedSection>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {filtered.map((img, i) => (
            <AnimatedSection key={img.id} variant="scaleIn" delay={i * 0.07} className="break-inside-avoid mb-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="relative group overflow-hidden rounded-2xl cursor-pointer shadow-sm hover:shadow-xl transition-shadow duration-300"
                onClick={() => setLightbox(img)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto object-cover block"
                  loading="lazy"
                  onError={(e) => {
                    e.target.parentNode.classList.add('bg-gradient-to-br', 'from-slate-200', 'to-slate-300');
                    e.target.style.display = 'none';
                    const ph = document.createElement('div');
                    ph.className = 'w-full h-48 flex items-center justify-center text-slate-400 text-sm';
                    ph.textContent = img.alt;
                    e.target.parentNode.appendChild(ph);
                  }}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#0F172A]/0 group-hover:bg-[#0F172A]/50 flex items-center justify-center transition-all duration-300">
                  <ZoomIn size={28} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-body text-white text-sm font-medium">{img.alt}</p>
                  <p className="font-body text-white/60 text-xs">{img.category}</p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* View Full Gallery */}
        <AnimatedSection variant="fadeInUp" delay={0.4} className="text-center mt-12">
          <a
            href="http://photogallery.wmjc.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body font-semibold text-[#7F1D1D] hover:text-[#991B1B] group transition-colors"
          >
            View full photo gallery
            <ZoomIn size={16} className="group-hover:scale-110 transition-transform" />
          </a>
        </AnimatedSection>
      </Container>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-5 right-5 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>
            <motion.img
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-w-full max-h-[85vh] rounded-xl shadow-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
              <p className="font-body text-white font-medium">{lightbox.alt}</p>
              <p className="font-body text-white/50 text-sm">{lightbox.category}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

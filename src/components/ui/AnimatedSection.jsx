import { motion } from 'framer-motion';

const variants = {
  fadeInUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  slideInLeft: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  },
  slideInRight: {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1 },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

// ── AnimatedSection: wraps children with scroll-triggered animation ──────
export default function AnimatedSection({
  children,
  variant = 'fadeInUp',
  className = '',
  delay = 0,
  stagger = false,
  once = true,
  duration = 0.6,
  ...props
}) {
  const chosen = variants[variant] || variants.fadeInUp;

  if (stagger) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: '-80px' }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={chosen}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-80px' }}
      transition={{ duration, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// ── AnimatedItem: child item inside a stagger container ─────────────────
export function AnimatedItem({
  children,
  variant = 'fadeInUp',
  className = '',
  delay = 0,
  duration = 0.6,
  ...props
}) {
  const chosen = variants[variant] || variants.fadeInUp;
  return (
    <motion.div
      variants={chosen}
      transition={{ duration, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

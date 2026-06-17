import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const baseClass = 'inline-flex items-center justify-center gap-2 font-body font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 cursor-pointer select-none';

const variants = {
  primary: `
    bg-[#7F1D1D] text-white border-2 border-[#7F1D1D]
    hover:bg-[#991B1B] hover:border-[#991B1B]
    focus-visible:ring-[#7F1D1D]
    shadow-md hover:shadow-lg hover:shadow-red-900/30
  `,
  secondary: `
    bg-transparent text-[#0F172A] border-2 border-[#0F172A]
    hover:bg-[#0F172A] hover:text-white
    focus-visible:ring-[#0F172A]
  `,
  ghost: `
    bg-transparent text-[#D4AF37] border-2 border-[#D4AF37]/40
    hover:bg-[#D4AF37]/10 hover:border-[#D4AF37]
    focus-visible:ring-[#D4AF37]
  `,
  'ghost-white': `
    bg-transparent text-white border-2 border-white/30
    hover:bg-white/10 hover:border-white/60
    focus-visible:ring-white
  `,
  gold: `
    bg-[#D4AF37] text-[#0F172A] border-2 border-[#D4AF37]
    hover:bg-[#C9A227] hover:border-[#C9A227]
    focus-visible:ring-[#D4AF37]
    shadow-md hover:shadow-lg hover:shadow-yellow-500/30
  `,
};

const sizes = {
  sm: 'px-4 py-2 text-sm rounded-md',
  md: 'px-6 py-3 text-sm rounded-md',
  lg: 'px-8 py-4 text-base rounded-lg',
  xl: 'px-10 py-5 text-lg rounded-lg',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  to,
  external,
  className = '',
  disabled,
  onClick,
  type = 'button',
  ...props
}) {
  const cls = `${baseClass} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''} ${className}`;

  const motionProps = {
    whileHover: disabled ? {} : { scale: 1.02 },
    whileTap: disabled ? {} : { scale: 0.98 },
    transition: { duration: 0.15 },
  };

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-flex">
        <Link to={to} className={cls} {...props}>{children}</Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={cls}
        {...motionProps}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cls}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.button>
  );
}

// Section wrapper with consistent padding
export function Section({ children, className = '', id, ...props }) {
  return (
    <section
      id={id}
      className={`py-20 lg:py-28 ${className}`}
      {...props}
    >
      {children}
    </section>
  );
}

// Container for max-width and horizontal padding
export function Container({ children, className = '', ...props }) {
  return (
    <div
      className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

// Section header with label, title, divider, subtitle
export function SectionHeader({
  label,
  title,
  subtitle,
  center = false,
  light = false,
  className = '',
}) {
  return (
    <div className={`mb-16 ${center ? 'text-center' : ''} ${className}`}>
      {label && (
        <p
          className={`font-body font-semibold text-xs tracking-[0.2em] uppercase mb-4 ${
            light ? 'text-[#D4AF37]' : 'text-[#7F1D1D]'
          }`}
        >
          {label}
        </p>
      )}
      <h2
        className={`font-heading font-bold leading-tight mb-5 ${
          light ? 'text-white' : 'text-[#0F172A]'
        } text-3xl sm:text-4xl lg:text-5xl`}
      >
        {title}
      </h2>
      <div
        className={`section-divider ${center ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
      {subtitle && (
        <p
          className={`mt-6 font-body leading-relaxed max-w-2xl ${
            center ? 'mx-auto' : ''
          } ${light ? 'text-slate-300' : 'text-slate-600'} text-base sm:text-lg`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

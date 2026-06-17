import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, ChevronDown, Phone, Mail, ExternalLink } from 'lucide-react';
import { navItems } from '../../data/siteData';
import { useScrolled, useClickOutside, useLockBodyScroll } from '../../hooks';

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMenu, setActiveMenu] = useState(null);
  const scrolled = useScrolled(60);
  const location = useLocation();
  const searchRef = useRef(null);
  const megaMenuRef = useRef(null);

  useLockBodyScroll(drawerOpen);

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
    setActiveMenu(null);
  }, [location]);

  useClickOutside(searchRef, () => setSearchOpen(false));
  useClickOutside(megaMenuRef, () => setActiveMenu(null));

  return (
    <>
      {/* Top info bar */}
      <div className="hidden lg:block bg-[#0F172A] text-slate-300 text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <p className="font-body">
            Wamanrao Muranjan Junior College of Science & Commerce, Mulund (E), Mumbai
          </p>
          <div className="flex items-center gap-6">
            <a href="tel:+912225631234" className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors">
              <Phone size={11} /> Contact Office
            </a>
            <a href="mailto:info@wmjc.in" className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors">
              <Mail size={11} /> info@wmjc.in
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <motion.header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0F172A]/98 backdrop-blur-xl shadow-2xl py-3'
            : 'bg-[#0F172A] py-4'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group flex-shrink-0">
              <div className="w-10 h-10 rounded-lg overflow-hidden border-2 border-[#D4AF37]/30 group-hover:border-[#D4AF37] transition-all duration-300">
                <img
                  src="/images/logo.png"
                  alt="WMJC Logo"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden w-full h-full bg-[#7F1D1D] items-center justify-center text-white font-heading font-bold text-sm">W</div>
              </div>
              <div className="hidden sm:block">
                <p className="font-heading font-bold text-white text-lg leading-tight tracking-tight group-hover:text-[#D4AF37] transition-colors duration-300">
                  WMJC
                </p>
                <p className="font-body text-slate-400 text-[10px] leading-tight tracking-wide uppercase">
                  Mulund, Mumbai
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav ref={megaMenuRef} className="hidden xl:flex items-center gap-1" role="navigation" aria-label="Main navigation">
              {navItems.slice(0, 7).map((item) => (
                <div key={item.label} className="relative">
                  {item.children ? (
                    <button
                      className={`flex items-center gap-1 font-body font-medium text-sm px-3 py-2 rounded-md transition-all duration-200 ${
                        activeMenu === item.label
                          ? 'text-[#D4AF37] bg-white/5'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                      onClick={() => setActiveMenu(activeMenu === item.label ? null : item.label)}
                      aria-expanded={activeMenu === item.label}
                      aria-haspopup="true"
                    >
                      {item.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${activeMenu === item.label ? 'rotate-180 text-[#D4AF37]' : ''}`}
                      />
                    </button>
                  ) : (
                    item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 font-body font-medium text-sm px-3 py-2 rounded-md text-slate-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                      >
                        {item.label}
                        <ExternalLink size={11} />
                      </a>
                    ) : (
                      <NavLink
                        to={item.href}
                        className={({ isActive }) =>
                          `font-body font-medium text-sm px-3 py-2 rounded-md transition-all duration-200 ${
                            isActive
                              ? 'text-[#D4AF37] bg-white/5'
                              : 'text-slate-300 hover:text-white hover:bg-white/5'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    )
                  )}

                  {/* Dropdown */}
                  <AnimatePresence>
                    {item.children && activeMenu === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="absolute top-full left-0 mt-2 w-56 bg-[#1E293B] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
                      >
                        {item.children.map((child) => (
                          child.external ? (
                            <a
                              key={child.label}
                              href={child.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between px-4 py-3 font-body text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5 last:border-0"
                              onClick={() => setActiveMenu(null)}
                            >
                              {child.label}
                              <ExternalLink size={12} className="text-slate-500" />
                            </a>
                          ) : (
                            <Link
                              key={child.label}
                              to={child.href}
                              className="block px-4 py-3 font-body text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5 last:border-0"
                              onClick={() => setActiveMenu(null)}
                            >
                              {child.label}
                            </Link>
                          )
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <div ref={searchRef} className="relative">
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                  aria-label="Toggle search"
                >
                  <Search size={18} />
                </button>
                <AnimatePresence>
                  {searchOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-full mt-2 w-72 bg-[#1E293B] border border-white/10 rounded-xl shadow-2xl p-3 z-50"
                    >
                      <input
                        autoFocus
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search programs, notices..."
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Apply Now CTA */}
              <Link
                to="/admissions"
                className="hidden lg:inline-flex items-center gap-2 bg-[#7F1D1D] hover:bg-[#991B1B] text-white font-body font-semibold text-sm px-5 py-2.5 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-red-900/40"
              >
                Apply Now
              </Link>

              {/* Mobile menu button */}
              <button
                onClick={() => setDrawerOpen(!drawerOpen)}
                className="xl:hidden p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={drawerOpen}
              >
                {drawerOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-80 max-w-full bg-[#0F172A] border-l border-white/10 z-50 overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <Link to="/" onClick={() => setDrawerOpen(false)} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#7F1D1D] flex items-center justify-center">
                    <span className="font-heading font-bold text-white text-xs">W</span>
                  </div>
                  <span className="font-heading font-bold text-white">WMJC</span>
                </Link>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Search in drawer */}
              <div className="p-4 border-b border-white/10">
                <input
                  type="search"
                  placeholder="Search..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
                />
              </div>

              {/* Nav Items */}
              <nav className="p-4 flex flex-col gap-1">
                {navItems.map((item) => (
                  <MobileNavItem
                    key={item.label}
                    item={item}
                    onClose={() => setDrawerOpen(false)}
                  />
                ))}
              </nav>

              {/* CTA */}
              <div className="p-4 border-t border-white/10">
                <Link
                  to="/admissions"
                  onClick={() => setDrawerOpen(false)}
                  className="block w-full text-center bg-[#7F1D1D] hover:bg-[#991B1B] text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  Apply Now
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function MobileNavItem({ item, onClose }) {
  const [open, setOpen] = useState(false);

  if (!item.children) {
    return item.external ? (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between px-4 py-3 font-body text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors text-sm"
        onClick={onClose}
      >
        {item.label}
        <ExternalLink size={14} className="text-slate-500" />
      </a>
    ) : (
      <Link
        to={item.href}
        className="block px-4 py-3 font-body text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors text-sm"
        onClick={onClose}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 font-body text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors text-sm"
      >
        {item.label}
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${open ? 'rotate-180 text-[#D4AF37]' : 'text-slate-500'}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden ml-4 border-l border-white/10 pl-4 mt-1 mb-1"
          >
            {item.children.map((child) =>
              child.external ? (
                <a
                  key={child.label}
                  href={child.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 py-2.5 font-body text-slate-400 hover:text-white text-sm transition-colors"
                  onClick={onClose}
                >
                  {child.label}
                  <ExternalLink size={12} />
                </a>
              ) : (
                <Link
                  key={child.label}
                  to={child.href}
                  className="block py-2.5 font-body text-slate-400 hover:text-white text-sm transition-colors"
                  onClick={onClose}
                >
                  {child.label}
                </Link>
              )
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

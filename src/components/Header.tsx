import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  onNavigate: (section: string) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Properties', section: 'properties' },
    { label: 'About', section: 'about' },
    { label: 'Locations', section: 'locations' },
    { label: 'Testimonials', section: 'testimonials' },
    { label: 'Contact', section: 'consultation' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(201,169,110,0.15)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <button
              onClick={() => onNavigate('hero')}
              className="flex items-center gap-3 group"
            >
              <div className={`w-8 h-8 border transition-colors duration-500 ${
                scrolled ? 'border-gold-400' : 'border-white/60'
              } flex items-center justify-center`}>
                <span className={`font-serif text-sm font-semibold transition-colors duration-500 ${
                  scrolled ? 'text-gold-400' : 'text-white'
                }`}>A</span>
              </div>
              <div>
                <span className={`font-serif text-lg tracking-[0.2em] font-medium transition-colors duration-500 ${
                  scrolled ? 'text-charcoal' : 'text-white'
                }`}>
                  AURELIUS
                </span>
                <span className={`block text-[9px] tracking-[0.35em] uppercase transition-colors duration-500 ${
                  scrolled ? 'text-luxury-400' : 'text-white/60'
                }`}>
                  Estates
                </span>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-10">
              {navItems.map((item) => (
                <button
                  key={item.section}
                  onClick={() => onNavigate(item.section)}
                  className={`text-[13px] tracking-[0.15em] uppercase font-medium elegant-underline transition-colors duration-500 ${
                    scrolled ? 'text-charcoal hover:text-gold-400' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* CTA + Mobile Menu */}
            <div className="flex items-center gap-6">
              <button
                onClick={() => onNavigate('consultation')}
                className={`hidden md:block text-[12px] tracking-[0.15em] uppercase font-medium px-6 py-3 border transition-all duration-500 btn-gold ${
                  scrolled
                    ? 'border-charcoal text-charcoal hover:bg-charcoal hover:text-white'
                    : 'border-white/40 text-white hover:bg-white hover:text-charcoal'
                }`}
              >
                Book Consultation
              </button>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileOpen(true)}
                className={`lg:hidden flex flex-col gap-1.5 p-2 transition-colors duration-500 ${
                  scrolled ? 'text-charcoal' : 'text-white'
                }`}
                aria-label="Open menu"
              >
                <span className="w-6 h-[1px] bg-current" />
                <span className="w-4 h-[1px] bg-current ml-auto" />
                <span className="w-6 h-[1px] bg-current" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-charcoal flex flex-col items-center justify-center"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-6 right-6 text-white/60 hover:text-white p-2"
              aria-label="Close menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <nav className="flex flex-col items-center gap-8">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.section}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                  onClick={() => {
                    setMobileOpen(false);
                    setTimeout(() => onNavigate(item.section), 300);
                  }}
                  className="text-white/80 hover:text-gold-400 font-serif text-2xl tracking-[0.1em] transition-colors duration-300"
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                onClick={() => {
                  setMobileOpen(false);
                  setTimeout(() => onNavigate('consultation'), 300);
                }}
                className="mt-4 text-[12px] tracking-[0.2em] uppercase font-medium px-8 py-4 border border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-charcoal transition-all duration-400 btn-gold"
              >
                Book Consultation
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

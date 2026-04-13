import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Footer() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111111] pt-20 pb-10" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Top section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/[0.06]"
        >
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 border border-gold-400 flex items-center justify-center">
                <span className="font-serif text-sm font-semibold text-gold-400">A</span>
              </div>
              <div>
                <span className="font-serif text-lg tracking-[0.2em] text-white font-medium">AURELIUS</span>
                <span className="block text-[9px] tracking-[0.35em] uppercase text-white/30">Estates</span>
              </div>
            </div>
            <p className="text-white/30 text-sm leading-relaxed max-w-[280px]">
              Curating the world's most exceptional properties since 2008. Discretion, expertise, and uncompromising quality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[11px] tracking-[0.3em] uppercase text-gold-400 font-medium mb-6">Explore</h4>
            <ul className="space-y-3">
              {['Featured Properties', 'Prime Locations', 'About Us', 'Testimonials', 'Private Consultation'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/30 text-sm hover:text-white/60 transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-[11px] tracking-[0.3em] uppercase text-gold-400 font-medium mb-6">Offices</h4>
            <ul className="space-y-3">
              {[
                'London, United Kingdom',
                'Monaco, French Riviera',
                'Dubai, United Arab Emirates',
                'Geneva, Switzerland',
                'Singapore',
              ].map((office) => (
                <li key={office}>
                  <span className="text-white/30 text-sm">{office}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[11px] tracking-[0.3em] uppercase text-gold-400 font-medium mb-6">Private Listings</h4>
            <p className="text-white/30 text-sm leading-relaxed mb-4">
              Receive exclusive, off-market property alerts directly to your inbox.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex"
            >
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 bg-white/[0.03] border border-white/10 text-white px-4 py-3 text-sm placeholder-white/20 focus:border-gold-400 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="bg-gold-400 px-5 py-3 hover:bg-gold-500 transition-colors duration-300"
                aria-label="Subscribe"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </form>
          </div>
        </motion.div>

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-white/20 text-xs tracking-wide">
            © {currentYear} Aurelius Estates. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((policy) => (
              <a
                key={policy}
                href="#"
                className="text-white/20 text-xs hover:text-white/40 transition-colors duration-300"
              >
                {policy}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {/* Social icons */}
            {[
              { label: 'Instagram', path: 'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2zm-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z' },
              { label: 'LinkedIn', path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
              { label: 'Facebook', path: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
            ].map((social) => (
              <a
                key={social.label}
                href="#"
                className="w-9 h-9 border border-white/10 flex items-center justify-center hover:border-gold-400 transition-colors duration-300"
                aria-label={social.label}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d={social.path} fill="white" fillOpacity="0.3" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

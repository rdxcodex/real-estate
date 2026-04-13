import { motion } from 'framer-motion';

interface HeroProps {
  onNavigate: (section: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Background Image with slow zoom */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-luxury.jpg"
          alt="Luxury Mediterranean Villa"
          className="w-full h-full object-cover animate-slow-zoom"
          loading="eager"
        />
        {/* Cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60" />
        {/* Subtle gold gradient at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        {/* Decorative line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 60 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="h-[1px] bg-gold-400 mb-10"
        />

        {/* Pre-headline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-[11px] md:text-xs tracking-[0.4em] uppercase text-gold-300 font-medium mb-6"
        >
          Est. 2008 · Luxury Real Estate
        </motion.p>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[82px] text-white leading-[1.1] font-medium max-w-[900px]"
        >
          Exclusive Properties.
          <br />
          <span className="italic font-normal text-gold-300">Exceptional</span> Living.
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-8 text-white/60 text-sm md:text-base tracking-wide max-w-lg leading-relaxed font-light"
        >
          Curating the world's most distinguished properties for discerning clients who accept nothing less than extraordinary.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-12 flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
        >
          <button
            onClick={() => onNavigate('properties')}
            className="px-10 py-4 bg-gold-400 text-white text-[12px] tracking-[0.2em] uppercase font-medium hover:bg-gold-500 transition-all duration-500 btn-gold min-w-[220px]"
          >
            View Properties
          </button>
          <button
            onClick={() => onNavigate('consultation')}
            className="px-10 py-4 border border-white/30 text-white text-[12px] tracking-[0.2em] uppercase font-medium hover:bg-white hover:text-charcoal transition-all duration-500 min-w-[220px]"
          >
            Private Consultation
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[1px] h-8 bg-gradient-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}

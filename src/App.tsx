import { useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedProperties from './components/FeaturedProperties';
import About from './components/About';
import Locations from './components/Locations';
import Testimonials from './components/Testimonials';
import Consultation from './components/Consultation';
import Footer from './components/Footer';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

function TrustBar() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section ref={ref} className="bg-white border-b border-luxury-100">
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
        className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-10 md:py-14 flex flex-wrap items-center justify-center md:justify-between gap-8"
      >
        <div className="flex items-center gap-3">
          <div className="h-[1px] w-8 bg-gold-400" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-luxury-400 font-medium">
            Trusted By
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {['Forbes', 'Financial Times', 'Robb Report', 'Wall Street Journal', 'Bloomberg'].map((brand, i) => (
            <motion.span
              key={brand}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              className="font-serif text-lg md:text-xl text-luxury-300 tracking-wide"
            >
              {brand}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function PhilosophySection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={ref} className="bg-cream py-24 md:py-32">
      <div className="max-w-[900px] mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="h-[1px] w-12 bg-gold-400 mx-auto mb-10" />
          <p className="font-display text-2xl md:text-3xl lg:text-4xl text-charcoal leading-relaxed italic">
            "We do not simply sell properties. We curate lifestyles, protect legacies, and build enduring relationships founded on trust and absolute discretion."
          </p>
          <div className="mt-10">
            <p className="text-luxury-400 text-sm font-medium tracking-wide">Alexander Aurelius</p>
            <p className="text-luxury-300 text-xs tracking-[0.15em] uppercase mt-1">Founder & Chairman</p>
          </div>
          <div className="h-[1px] w-12 bg-gold-400 mx-auto mt-10" />
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={ref} className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/images/property-3.jpg')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 max-w-[800px] mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[11px] tracking-[0.4em] uppercase text-gold-300 font-medium mb-6">
            Off-Market Access
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-6">
            Properties Others{' '}
            <span className="italic text-gold-300">Never See</span>
          </h2>
          <p className="text-white/50 text-sm leading-relaxed max-w-lg mx-auto mb-10">
            Over 40% of our transactions are off-market properties, available exclusively through our private network. Register to access opportunities beyond the public market.
          </p>
          <button
            onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 bg-gold-400 text-white text-[12px] tracking-[0.2em] uppercase font-medium hover:bg-gold-500 transition-all duration-500 btn-gold"
          >
            Request Private Access
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default function App() {
  const handleNavigate = useCallback((section: string) => {
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={handleNavigate} />
      <Hero onNavigate={handleNavigate} />
      <TrustBar />
      <FeaturedProperties />
      <PhilosophySection />
      <About />
      <Locations />
      <Testimonials />
      <CTASection />
      <Consultation />
      <Footer />
    </div>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  title: string;
  location: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Aurelius Estates understood exactly what we were looking for before we could fully articulate it ourselves. The level of discretion and professionalism was unlike anything we've experienced in real estate.",
    name: 'Victoria & Richard Chen',
    title: 'Private Equity Investors',
    location: 'Singapore & London',
  },
  {
    id: 2,
    quote: "Working with Aurelius felt less like a transaction and more like being guided by a trusted advisor. Their knowledge of the Côte d'Azur market is truly unmatched, and the property they found exceeded every expectation.",
    name: 'Maximilian Von Hartmann',
    title: 'Industrialist & Art Collector',
    location: 'Munich & Monaco',
  },
  {
    id: 3,
    quote: "From our first consultation to the final signing, the team demonstrated an extraordinary commitment to excellence. They managed every detail with precision and an unwavering focus on our privacy.",
    name: 'Isabelle & Marc Dubois',
    title: 'Family Office Principals',
    location: 'Geneva & Paris',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [inView]);

  return (
    <section id="testimonials" className="bg-cream py-24 md:py-36" ref={ref}>
      <div className="max-w-[1000px] mx-auto px-6 md:px-12 lg:px-16 text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[11px] tracking-[0.4em] uppercase text-gold-400 font-medium mb-4">
            Client Voices
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal leading-tight mb-4">
            Trusted by the{' '}
            <span className="italic">Exceptional</span>
          </h2>
          <div className="h-[1px] w-12 bg-gold-400 mx-auto mt-6 mb-16 md:mb-20" />
        </motion.div>

        {/* Testimonial */}
        <div className="relative min-h-[280px] md:min-h-[240px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute inset-0"
            >
              {/* Large quote mark */}
              <span className="font-display text-gold-200 text-[80px] md:text-[100px] leading-none block -mb-10">
                "
              </span>
              <p className="font-serif text-xl md:text-2xl text-charcoal leading-relaxed italic max-w-[800px] mx-auto">
                {testimonials[current].quote}
              </p>
              <div className="mt-10">
                <p className="font-medium text-charcoal text-sm tracking-wide">
                  {testimonials[current].name}
                </p>
                <p className="text-luxury-400 text-xs mt-1">
                  {testimonials[current].title}
                </p>
                <p className="text-luxury-300 text-[11px] tracking-[0.15em] uppercase mt-2">
                  {testimonials[current].location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation dots */}
        <div className="flex items-center justify-center gap-3 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-500 ${
                i === current
                  ? 'w-8 h-[2px] bg-gold-400'
                  : 'w-3 h-[2px] bg-luxury-300 hover:bg-luxury-400'
              }`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

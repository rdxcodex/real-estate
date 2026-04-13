import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface Location {
  name: string;
  country: string;
  properties: number;
  image: string;
  description: string;
}

const locations: Location[] = [
  {
    name: 'London',
    country: 'United Kingdom',
    properties: 24,
    image: '/images/location-london.jpg',
    description: 'The world\'s premier financial capital, offering iconic residences in Mayfair, Kensington, and Belgravia.',
  },
  {
    name: 'Dubai',
    country: 'United Arab Emirates',
    properties: 18,
    image: '/images/location-dubai.jpg',
    description: 'A beacon of modern luxury, where architectural ambition meets beachfront living and tax-free investment.',
  },
  {
    name: 'Monaco',
    country: 'French Riviera',
    properties: 12,
    image: '/images/location-monaco.jpg',
    description: 'The epitome of Riviera glamour, offering the most coveted addresses in Mediterranean real estate.',
  },
];

export default function Locations() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="locations" className="bg-warm-white py-24 md:py-36" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[11px] tracking-[0.4em] uppercase text-gold-400 font-medium mb-4"
          >
            Global Presence
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal leading-tight"
          >
            Prime Locations <span className="italic">Worldwide</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 text-luxury-500 text-sm max-w-lg mx-auto leading-relaxed"
          >
            Our global network spans the world's most prestigious addresses, with local expertise in every market we serve.
          </motion.p>
        </div>

        {/* Location Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {locations.map((location, index) => (
            <motion.div
              key={location.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + index * 0.15 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[3/4]">
                <img
                  src={location.image}
                  alt={location.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />
                
                {/* Content overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                  <p className="text-gold-300 text-[10px] tracking-[0.4em] uppercase mb-2">
                    {location.country}
                  </p>
                  <h3 className="font-serif text-2xl md:text-3xl text-white mb-2">
                    {location.name}
                  </h3>
                  <p className="text-white/50 text-xs leading-relaxed mb-4 max-w-[280px]">
                    {location.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40 text-[11px] tracking-wide">
                      {location.properties} Properties
                    </span>
                    <span className="text-gold-300 text-[11px] tracking-[0.2em] uppercase flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:translate-x-0">
                      Explore
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

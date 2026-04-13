import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import PropertyModal from './PropertyModal';

export interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  image: string;
  description: string;
  features: string[];
}

export const properties: Property[] = [
  {
    id: 1,
    title: 'Villa Serenità',
    location: 'Côte d\'Azur, France',
    price: '€12,500,000',
    beds: 6,
    baths: 7,
    sqft: '8,200',
    image: '/images/property-1.jpg',
    description: 'A masterpiece of Mediterranean architecture perched above the shimmering waters of the French Riviera. This extraordinary estate offers panoramic sea views, a private infinity pool, and meticulous Italian craftsmanship throughout. Every detail has been curated to deliver an unparalleled living experience.',
    features: ['Private Infinity Pool', 'Wine Cellar', 'Home Cinema', 'Helipad Access', 'Mediterranean Gardens', 'Smart Home System'],
  },
  {
    id: 2,
    title: 'The Meridian Penthouse',
    location: 'Mayfair, London',
    price: '£18,750,000',
    beds: 4,
    baths: 5,
    sqft: '6,800',
    image: '/images/property-2.jpg',
    description: 'Commanding the top three floors of one of London\'s most prestigious addresses, this penthouse redefines urban luxury. Floor-to-ceiling glass frames the city skyline, while interiors by a world-renowned designer create an atmosphere of quiet sophistication and refined elegance.',
    features: ['360° City Views', 'Private Elevator', 'Concierge Service', 'Rooftop Terrace', 'Spa & Wellness Suite', 'Secure Parking'],
  },
  {
    id: 3,
    title: 'Coral Bay Estate',
    location: 'The Bahamas',
    price: '$24,000,000',
    beds: 8,
    baths: 10,
    sqft: '12,500',
    image: '/images/property-3.jpg',
    description: 'An exceptional waterfront estate offering the ultimate in Caribbean luxury living. With a private dock, pristine beach access, and interiors that blur the line between indoor and outdoor living, this property represents the pinnacle of tropical sophistication.',
    features: ['Private Dock', 'Beachfront', 'Guest House', 'Tennis Court', 'Resort-Style Pool', 'Staff Quarters'],
  },
  {
    id: 4,
    title: 'Alpine Chalet Noëlle',
    location: 'Verbier, Switzerland',
    price: 'CHF 15,900,000',
    beds: 5,
    baths: 6,
    sqft: '7,400',
    image: '/images/property-4.jpg',
    description: 'A ski-in/ski-out chalet of extraordinary quality in the heart of the Swiss Alps. Combining traditional Alpine craftsmanship with contemporary luxury, this residence offers an intimate connection to the mountain landscape with every modern comfort considered.',
    features: ['Ski-in/Ski-out', 'Heated Outdoor Pool', 'Spa & Sauna', 'Cinema Room', 'Wine Library', 'Mountain Panorama'],
  },
];

export default function FeaturedProperties() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="properties" className="bg-warm-white py-24 md:py-36" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 md:mb-24">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-[11px] tracking-[0.4em] uppercase text-gold-400 font-medium mb-4"
            >
              Curated Portfolio
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal leading-tight"
            >
              Featured Properties
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 md:mt-0 text-luxury-500 text-sm max-w-sm leading-relaxed"
          >
            Each residence in our portfolio has been meticulously selected for its exceptional quality, location, and investment potential.
          </motion.p>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + index * 0.15 }}
              className="property-card group cursor-pointer"
              onClick={() => setSelectedProperty(property)}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Price badge */}
                <div className="absolute top-5 left-5 bg-white/95 backdrop-blur-sm px-4 py-2">
                  <span className="text-[11px] tracking-[0.15em] uppercase text-luxury-500">Asking</span>
                  <p className="font-serif text-lg text-charcoal">{property.price}</p>
                </div>

                {/* View button on hover */}
                <div className="absolute bottom-5 left-5 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <span className="text-white text-[11px] tracking-[0.2em] uppercase font-medium flex items-center gap-2">
                    View Details
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="pt-6 pb-2">
                <h3 className="font-serif text-xl md:text-2xl text-charcoal group-hover:text-gold-600 transition-colors duration-300">
                  {property.title}
                </h3>
                <p className="mt-1 text-luxury-500 text-sm tracking-wide flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-400">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {property.location}
                </p>
                <div className="mt-4 flex items-center gap-6 text-luxury-400 text-xs tracking-wide">
                  <span>{property.beds} Bedrooms</span>
                  <span className="w-[3px] h-[3px] rounded-full bg-gold-400" />
                  <span>{property.baths} Bathrooms</span>
                  <span className="w-[3px] h-[3px] rounded-full bg-gold-400" />
                  <span>{property.sqft} sq ft</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Property Modal */}
      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </section>
  );
}

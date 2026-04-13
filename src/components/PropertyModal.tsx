import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Property } from './FeaturedProperties';

interface PropertyModalProps {
  property: Property;
  onClose: () => void;
}

export default function PropertyModal({ property, onClose }: PropertyModalProps) {
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 z-[70] bg-white overflow-y-auto"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="fixed top-6 right-6 z-10 w-12 h-12 flex items-center justify-center bg-charcoal/80 backdrop-blur-sm hover:bg-charcoal transition-colors duration-300"
          aria-label="Close"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Hero Image */}
        <div className="relative h-[50vh] md:h-[65vh] overflow-hidden">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute bottom-8 left-6 md:left-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <p className="text-gold-300 text-[11px] tracking-[0.4em] uppercase mb-3">{property.location}</p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white">{property.title}</h1>
              <p className="mt-4 font-serif text-2xl md:text-3xl text-white/90">{property.price}</p>
            </motion.div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Quick Stats */}
              <div className="flex flex-wrap gap-8 pb-8 mb-8 border-b border-luxury-200">
                {[
                  { label: 'Bedrooms', value: property.beds.toString() },
                  { label: 'Bathrooms', value: property.baths.toString() },
                  { label: 'Square Feet', value: property.sqft },
                  { label: 'Price', value: property.price },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-[10px] tracking-[0.3em] uppercase text-luxury-400 mb-1">{stat.label}</p>
                    <p className="font-serif text-xl text-charcoal">{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="mb-12">
                <h3 className="font-serif text-2xl text-charcoal mb-6">About This Property</h3>
                <p className="text-luxury-600 leading-relaxed text-[15px]">{property.description}</p>
              </div>

              {/* Features */}
              <div className="mb-12">
                <h3 className="font-serif text-2xl text-charcoal mb-6">Features & Amenities</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {property.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="w-[6px] h-[6px] bg-gold-400 rotate-45 shrink-0" />
                      <span className="text-luxury-600 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interior Image */}
              <div className="relative overflow-hidden aspect-[16/9] mb-12">
                <img
                  src="/images/property-interior.jpg"
                  alt="Interior view"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/10" />
                <div className="absolute bottom-6 left-6">
                  <span className="text-white/60 text-[11px] tracking-[0.2em] uppercase">Interior Detail</span>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                {/* Schedule Viewing */}
                <div className="bg-charcoal p-8 mb-6">
                  <h4 className="font-serif text-xl text-white mb-3">Private Viewing</h4>
                  <p className="text-luxury-400 text-sm leading-relaxed mb-6">
                    Arrange an exclusive, private tour of this exceptional property with our senior consultant.
                  </p>
                  {!showForm ? (
                    <button
                      onClick={() => setShowForm(true)}
                      className="w-full py-4 bg-gold-400 text-white text-[12px] tracking-[0.2em] uppercase font-medium hover:bg-gold-500 transition-colors duration-300 btn-gold"
                    >
                      Schedule Viewing
                    </button>
                  ) : (
                    <form onSubmit={(e) => { e.preventDefault(); setShowForm(false); }} className="space-y-4">
                      <input
                        type="text"
                        placeholder="Full Name"
                        className="w-full bg-transparent border border-white/20 text-white px-4 py-3 text-sm placeholder-white/40 focus:border-gold-400 focus:outline-none transition-colors"
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full bg-transparent border border-white/20 text-white px-4 py-3 text-sm placeholder-white/40 focus:border-gold-400 focus:outline-none transition-colors"
                      />
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        className="w-full bg-transparent border border-white/20 text-white px-4 py-3 text-sm placeholder-white/40 focus:border-gold-400 focus:outline-none transition-colors"
                      />
                      <button
                        type="submit"
                        className="w-full py-4 bg-gold-400 text-white text-[12px] tracking-[0.2em] uppercase font-medium hover:bg-gold-500 transition-colors duration-300"
                      >
                        Confirm Request
                      </button>
                    </form>
                  )}
                </div>

                {/* Consultant */}
                <div className="border border-luxury-200 p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-luxury-100 flex items-center justify-center">
                      <span className="font-serif text-gold-400 text-lg">JH</span>
                    </div>
                    <div>
                      <p className="font-serif text-charcoal">James Harrington</p>
                      <p className="text-luxury-400 text-xs">Senior Property Consultant</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-luxury-100">
                    <p className="text-luxury-400 text-xs">
                      Available for private consultations Monday – Saturday, 9:00 – 18:00 GMT
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

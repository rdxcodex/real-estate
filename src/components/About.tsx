import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  const stats = [
    { value: '$4.2B+', label: 'Portfolio Value' },
    { value: '850+', label: 'Properties Sold' },
    { value: '17', label: 'Years of Excellence' },
    { value: '42', label: 'Countries Served' },
  ];

  const awards = [
    'European Luxury Real Estate Award 2024',
    'Best Boutique Agency — Wealth & Property',
    'Top 10 Luxury Brokerages — Forbes',
    'International Property Awards — 5 Star',
  ];

  return (
    <section id="about" className="bg-charcoal py-24 md:py-36" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[11px] tracking-[0.4em] uppercase text-gold-400 font-medium mb-4"
          >
            Our Legacy
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-white leading-tight"
          >
            A Tradition of{' '}
            <span className="italic text-gold-300">Distinction</span>
          </motion.h2>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20 md:mb-28">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative overflow-hidden aspect-[3/4]">
              <img
                src="/images/about-founder.jpg"
                alt="Alexander Aurelius, Founder"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-4 md:right-8 bg-white p-6 md:p-8 max-w-[260px]">
              <p className="font-serif text-lg text-charcoal italic leading-snug">
                "Every property tells a story. We find the ones worth telling."
              </p>
              <p className="mt-4 text-luxury-400 text-xs tracking-wide">
                — Alexander Aurelius, Founder
              </p>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col justify-center"
          >
            <div className="h-[1px] w-12 bg-gold-400 mb-8" />
            <p className="text-white/60 leading-relaxed text-[15px] mb-6">
              Founded in 2008 by Alexander Aurelius, our agency was built on a singular conviction: that the world's most exceptional properties deserve representation of equal caliber. What began as a private advisory for ultra-high-net-worth individuals has evolved into one of the most respected names in luxury real estate.
            </p>
            <p className="text-white/60 leading-relaxed text-[15px] mb-6">
              We operate not as a volume business, but as a curated practice — accepting only properties and clients that align with our uncompromising standards of quality, discretion, and long-term value.
            </p>
            <p className="text-white/60 leading-relaxed text-[15px] mb-10">
              Our team of seasoned professionals brings together decades of experience in luxury property markets, private wealth management, and architectural design, ensuring every transaction is handled with the expertise and confidentiality our clients expect.
            </p>

            {/* Awards */}
            <div>
              <p className="text-gold-400 text-[11px] tracking-[0.3em] uppercase font-medium mb-4">Recognition</p>
              <div className="space-y-3">
                {awards.map((award) => (
                  <div key={award} className="flex items-center gap-3">
                    <div className="w-[4px] h-[4px] bg-gold-400 rotate-45 shrink-0" />
                    <span className="text-white/40 text-sm">{award}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pt-16 border-t border-white/10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }}
              className="text-center"
            >
              <p className="font-serif text-3xl md:text-4xl text-gold-400 mb-2">{stat.value}</p>
              <p className="text-white/40 text-xs tracking-[0.15em] uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

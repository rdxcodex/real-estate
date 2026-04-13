import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Consultation() {
  const [submitted, setSubmitted] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section id="consultation" className="relative py-24 md:py-36 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-charcoal" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A96E' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <p className="text-[11px] tracking-[0.4em] uppercase text-gold-400 font-medium mb-4">
              Private Consultation
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-8">
              Begin Your Search{' '}
              <span className="italic text-gold-300">With Us</span>
            </h2>
            <div className="h-[1px] w-12 bg-gold-400 mb-8" />
            <p className="text-white/50 leading-relaxed text-[15px] mb-6">
              Whether you're seeking a primary residence, a strategic investment, or a private retreat, our advisory team provides bespoke guidance tailored to your unique requirements.
            </p>
            <p className="text-white/50 leading-relaxed text-[15px] mb-10">
              Every consultation is conducted in strict confidence, with no obligation. We believe the finest properties are discovered through patience, expertise, and a deep understanding of our clients' aspirations.
            </p>

            {/* Contact details */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-white/10 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <path d="M22 6l-10 7L2 6" />
                  </svg>
                </div>
                <span className="text-white/40 text-sm">enquiries@aurelius-estates.com</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-white/10 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <span className="text-white/40 text-sm">+44 (0) 20 7946 0958</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-white/[0.03] border border-white/[0.06] p-8 md:p-12">
              {!submitted ? (
                <>
                  <h3 className="font-serif text-xl text-white mb-2">Request a Consultation</h3>
                  <p className="text-white/30 text-xs tracking-wide mb-10">
                    All inquiries are treated with absolute confidentiality.
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="text-white/30 text-[10px] tracking-[0.2em] uppercase block mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full bg-transparent border-b border-white/15 text-white py-3 text-sm placeholder-white/20 focus:border-gold-400 focus:outline-none transition-colors duration-300"
                          placeholder="Enter first name"
                        />
                      </div>
                      <div>
                        <label className="text-white/30 text-[10px] tracking-[0.2em] uppercase block mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full bg-transparent border-b border-white/15 text-white py-3 text-sm placeholder-white/20 focus:border-gold-400 focus:outline-none transition-colors duration-300"
                          placeholder="Enter last name"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-white/30 text-[10px] tracking-[0.2em] uppercase block mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full bg-transparent border-b border-white/15 text-white py-3 text-sm placeholder-white/20 focus:border-gold-400 focus:outline-none transition-colors duration-300"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label className="text-white/30 text-[10px] tracking-[0.2em] uppercase block mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        className="w-full bg-transparent border-b border-white/15 text-white py-3 text-sm placeholder-white/20 focus:border-gold-400 focus:outline-none transition-colors duration-300"
                        placeholder="+44 (0) XXXX XXXXXX"
                      />
                    </div>

                    <div>
                      <label className="text-white/30 text-[10px] tracking-[0.2em] uppercase block mb-2">
                        Property Interest
                      </label>
                      <select
                        className="w-full bg-transparent border-b border-white/15 text-white/60 py-3 text-sm focus:border-gold-400 focus:outline-none transition-colors duration-300 appearance-none cursor-pointer"
                        style={{ backgroundImage: 'none' }}
                      >
                        <option value="" className="bg-charcoal">Select interest</option>
                        <option value="buying" className="bg-charcoal">Buying a Property</option>
                        <option value="selling" className="bg-charcoal">Selling a Property</option>
                        <option value="investment" className="bg-charcoal">Investment Advisory</option>
                        <option value="rental" className="bg-charcoal">Premium Rental</option>
                        <option value="other" className="bg-charcoal">Other Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-white/30 text-[10px] tracking-[0.2em] uppercase block mb-2">
                        Budget Range
                      </label>
                      <select
                        className="w-full bg-transparent border-b border-white/15 text-white/60 py-3 text-sm focus:border-gold-400 focus:outline-none transition-colors duration-300 appearance-none cursor-pointer"
                        style={{ backgroundImage: 'none' }}
                      >
                        <option value="" className="bg-charcoal">Select range</option>
                        <option value="5-10" className="bg-charcoal">$5M – $10M</option>
                        <option value="10-25" className="bg-charcoal">$10M – $25M</option>
                        <option value="25-50" className="bg-charcoal">$25M – $50M</option>
                        <option value="50+" className="bg-charcoal">$50M+</option>
                        <option value="discreet" className="bg-charcoal">Prefer Not to Say</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-white/30 text-[10px] tracking-[0.2em] uppercase block mb-2">
                        Additional Details
                      </label>
                      <textarea
                        rows={3}
                        className="w-full bg-transparent border-b border-white/15 text-white py-3 text-sm placeholder-white/20 focus:border-gold-400 focus:outline-none transition-colors duration-300 resize-none"
                        placeholder="Tell us about your ideal property..."
                      />
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        className="w-full py-4 bg-gold-400 text-white text-[12px] tracking-[0.2em] uppercase font-medium hover:bg-gold-500 transition-colors duration-500 btn-gold"
                      >
                        Submit Inquiry
                      </button>
                    </div>

                    <p className="text-white/20 text-[11px] text-center leading-relaxed">
                      By submitting, you agree to our privacy policy. We will never share your information with third parties.
                    </p>
                  </form>
                </>
              ) : (
                <div className="text-center py-16">
                  <div className="w-16 h-16 mx-auto mb-8 border border-gold-400 flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-2xl text-white mb-4">Thank You</h3>
                  <p className="text-white/40 text-sm leading-relaxed max-w-sm mx-auto">
                    Your inquiry has been received. A senior consultant will be in touch within 24 hours to arrange your private consultation.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-gold-400 text-xs tracking-[0.15em] uppercase hover:text-gold-300 transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

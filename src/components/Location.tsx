import { motion } from 'motion/react';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-24 md:py-32 bg-midnight relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-gold tracking-[0.2em] uppercase text-sm mb-4">Visit Us</h3>
            <h2 className="font-serif text-4xl md:text-5xl text-cream mb-12">Location & Contact</h2>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-midnight-light flex items-center justify-center shrink-0 border border-gold/20">
                  <MapPin className="text-gold" size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-xl text-cream mb-2">Address</h4>
                  <p className="text-sand font-light">Abdullah Bin Jassim St<br />Doha, Qatar</p>
                  <a 
                    href="https://share.google/LvOE8h6kiCaXXOOUp" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-gold text-sm uppercase tracking-wider hover:underline"
                  >
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-midnight-light flex items-center justify-center shrink-0 border border-gold/20">
                  <Phone className="text-gold" size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-xl text-cream mb-2">Reservations</h4>
                  <p className="text-sand font-light">5525 9646</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-midnight-light flex items-center justify-center shrink-0 border border-gold/20">
                  <Clock className="text-gold" size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-xl text-cream mb-2">Opening Hours</h4>
                  <p className="text-sand font-light">
                    Monday - Sunday<br />
                    12:00 PM - 11:30 PM
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[400px] lg:h-auto min-h-[400px] rounded-lg overflow-hidden border border-gold/20 grayscale hover:grayscale-0 transition-all duration-700"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.728956976935!2d51.5305!3d25.2861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45c534ffdce87f%3A0x1cfa88cf812b4032!2sAbdullah%20Bin%20Jassim%20St%2C%20Doha%2C%20Qatar!5e0!3m2!1sen!2sus!4v1715000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Desert Rose Restaurant Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

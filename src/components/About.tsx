import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-midnight relative bg-arabesque">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-t-full relative">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop"
                alt="Desert Rose Culinary Experience"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-2 border-gold/30 rounded-t-full m-4 pointer-events-none"></div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-terracotta/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-gold tracking-[0.2em] uppercase text-sm mb-4">Our Story</h3>
            <h2 className="font-serif text-4xl md:text-5xl text-cream mb-8 leading-tight">
              A Culinary Oasis in the Heart of Doha
            </h2>
            
            <div className="space-y-6 text-sand font-light leading-relaxed">
              <p>
                Inspired by the resilient and intricate beauty of the desert rose, our restaurant is a celebration of Middle Eastern heritage blended with modern culinary artistry. We believe that dining is not just about food, but about the memories created around the table.
              </p>
              <p>
                Located on Abdullah Bin Jassim St, Desert Rose offers a family-friendly atmosphere where every guest is treated like royalty. Our chefs masterfully craft fusion dishes that honor traditional flavors while introducing exciting, contemporary twists.
              </p>
              <p>
                Whether you are joining us for a celebratory family dinner or an intimate evening, our warm ambiance, attentive service, and exquisite flavors promise an unforgettable experience.
              </p>
            </div>

            <div className="mt-10">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Signature_of_John_Hancock.svg/1200px-Signature_of_John_Hancock.svg.png" 
                alt="Chef Signature" 
                className="h-12 opacity-50 invert"
                referrerPolicy="no-referrer"
              />
              <p className="text-sm uppercase tracking-widest text-gold mt-4">Executive Chef</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

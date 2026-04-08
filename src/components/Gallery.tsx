import { motion } from 'motion/react';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop',
    alt: 'Restaurant Interior',
    className: 'col-span-1 md:col-span-2 row-span-2'
  },
  {
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop',
    alt: 'Family Dining',
    className: 'col-span-1 row-span-1'
  },
  {
    src: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop',
    alt: 'Signature Dish',
    className: 'col-span-1 row-span-1'
  },
  {
    src: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2070&auto=format&fit=crop',
    alt: 'Elegant Table Setting',
    className: 'col-span-1 md:col-span-2 row-span-1'
  },
  {
    src: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1974&auto=format&fit=crop',
    alt: 'Chef Preparing Food',
    className: 'col-span-1 row-span-2'
  },
  {
    src: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?q=80&w=1974&auto=format&fit=crop',
    alt: 'Cozy Corner',
    className: 'col-span-1 row-span-1'
  },
  {
    src: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=2129&auto=format&fit=crop',
    alt: 'Dessert Selection',
    className: 'col-span-1 row-span-1'
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-midnight relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-gold tracking-[0.2em] uppercase text-sm mb-4">Atmosphere</h3>
          <h2 className="font-serif text-4xl md:text-5xl text-cream">The Experience</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[200px] gap-4">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-lg group ${img.className}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-midnight/20 group-hover:bg-transparent transition-colors duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

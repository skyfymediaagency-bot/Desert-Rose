import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const menuCategories = ['Starters', 'Mains', 'Desserts', 'Drinks'];

const menuData = {
  Starters: [
    {
      name: 'Smoked Hummus & Truffle',
      description: 'Traditional chickpea blend infused with white truffle oil, served with warm zaatar pita.',
      price: '45 QAR',
      image: 'https://images.unsplash.com/photo-1577906096429-f73c2c312435?q=80&w=2070&auto=format&fit=crop'
    },
    {
      name: 'Wagyu Beef Kibbeh',
      description: 'Crispy bulgur shells stuffed with spiced wagyu beef, pine nuts, and pomegranate molasses.',
      price: '65 QAR',
      image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?q=80&w=2074&auto=format&fit=crop'
    },
    {
      name: 'Rosewater Watermelon Salad',
      description: 'Fresh watermelon, feta cheese, mint, and toasted pistachios with a rosewater vinaigrette.',
      price: '50 QAR',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop'
    }
  ],
  Mains: [
    {
      name: 'Saffron Seafood Risotto',
      description: 'Arborio rice cooked in a rich saffron broth with Gulf prawns, calamari, and mussels.',
      price: '140 QAR',
      image: 'https://images.unsplash.com/photo-1600803907087-f56d462fd26b?q=80&w=2027&auto=format&fit=crop'
    },
    {
      name: 'Desert Rose Lamb Shank',
      description: 'Slow-braised lamb shank with aromatic Middle Eastern spices, served over jeweled rice.',
      price: '165 QAR',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop'
    },
    {
      name: 'Harissa Glazed Salmon',
      description: 'Pan-seared salmon fillet with a mild harissa glaze, accompanied by quinoa tabbouleh.',
      price: '135 QAR',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1974&auto=format&fit=crop'
    },
    {
      name: 'Spiced Eggplant Moussaka',
      description: 'Layers of roasted eggplant, spiced lentil ragout, and creamy béchamel. (Vegetarian)',
      price: '95 QAR',
      image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=2072&auto=format&fit=crop'
    }
  ],
  Desserts: [
    {
      name: 'Pistachio Baklava Cheesecake',
      description: 'Creamy vanilla cheesecake layered with crispy phyllo dough and honey-soaked pistachios.',
      price: '55 QAR',
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=2070&auto=format&fit=crop'
    },
    {
      name: 'Cardamom Chocolate Lava',
      description: 'Warm dark chocolate cake with a molten cardamom-infused center, served with mastic ice cream.',
      price: '60 QAR',
      image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=2070&auto=format&fit=crop'
    }
  ],
  Drinks: [
    {
      name: 'Oasis Mint Lemonade',
      description: 'Freshly squeezed lemon juice blended with fresh mint and a touch of agave.',
      price: '35 QAR',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1974&auto=format&fit=crop'
    },
    {
      name: 'Smoked Hibiscus Tea',
      description: 'Cold-brewed hibiscus tea infused with subtle wood smoke and mixed berries.',
      price: '40 QAR',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=1964&auto=format&fit=crop'
    }
  ]
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Starters');

  return (
    <section id="menu" className="py-24 md:py-32 bg-midnight-light relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-gold tracking-[0.2em] uppercase text-sm mb-4">Discover</h3>
          <h2 className="font-serif text-4xl md:text-5xl text-cream">Our Menu</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-8"></div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
          {menuCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`text-sm md:text-base uppercase tracking-widest pb-2 border-b-2 transition-colors duration-300 ${
                activeCategory === category
                  ? 'border-gold text-gold'
                  : 'border-transparent text-sand hover:text-cream'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
            >
              {menuData[activeCategory as keyof typeof menuData].map((item, index) => (
                <div key={index} className="flex flex-col sm:flex-row gap-6 group">
                  <div className="w-full sm:w-32 h-48 sm:h-32 shrink-0 overflow-hidden rounded-lg">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="flex justify-between items-baseline mb-2 border-b border-gold/20 pb-2">
                      <h4 className="font-serif text-xl text-cream">{item.name}</h4>
                      <span className="text-gold font-medium ml-4">{item.price}</span>
                    </div>
                    <p className="text-sand font-light text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

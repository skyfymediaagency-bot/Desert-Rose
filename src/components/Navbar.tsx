import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-midnight/95 backdrop-blur-md py-4 shadow-lg shadow-black/20' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex flex-col items-center group">
          <span className="font-serif text-2xl md:text-3xl text-gold tracking-widest uppercase group-hover:text-cream transition-colors duration-300">
            Desert Rose
          </span>
          <span className="text-[10px] tracking-[0.3em] text-sand uppercase mt-1">Restaurant</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm uppercase tracking-widest text-cream hover:text-gold transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#reservations"
            className="px-6 py-2 border border-gold text-gold hover:bg-gold hover:text-midnight transition-colors duration-300 uppercase tracking-widest text-sm font-medium"
          >
            Reserve
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-cream hover:text-gold transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-midnight-light border-t border-gold/20 p-6 flex flex-col gap-6 shadow-2xl md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg uppercase tracking-widest text-cream hover:text-gold transition-colors duration-300 text-center"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#reservations"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-6 py-3 bg-gold text-midnight text-center uppercase tracking-widest text-sm font-semibold"
            >
              Reserve a Table
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

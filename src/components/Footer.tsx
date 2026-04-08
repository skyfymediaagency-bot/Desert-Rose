import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-midnight-light pt-20 pb-10 border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 text-center md:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <a href="#" className="flex flex-col items-center md:items-start group mb-6">
              <span className="font-serif text-2xl text-gold tracking-widest uppercase group-hover:text-cream transition-colors duration-300">
                Desert Rose
              </span>
              <span className="text-[10px] tracking-[0.3em] text-sand uppercase mt-1">Restaurant</span>
            </a>
            <p className="text-sand font-light text-sm max-w-xs">
              A family-friendly dining destination blending Middle Eastern cultural richness with contemporary sophistication.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-serif text-lg text-cream mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['About', 'Menu', 'Gallery', 'Reservations'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sand hover:text-gold transition-colors text-sm uppercase tracking-wider">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-serif text-lg text-cream mb-6">Connect</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-sand hover:text-gold hover:border-gold transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-sand hover:text-gold hover:border-gold transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-sand hover:text-gold hover:border-gold transition-colors">
                <Twitter size={18} />
              </a>
            </div>
            <p className="text-sand font-light text-sm">
              Abdullah Bin Jassim St, Doha<br />
              Call: 5525 9646
            </p>
          </div>
        </div>

        <div className="border-t border-gold/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sand/60 text-xs tracking-wider">
            &copy; {new Date().getFullYear()} Desert Rose Restaurant. All rights reserved.
          </p>
          <div className="flex gap-6 text-sand/60 text-xs tracking-wider">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

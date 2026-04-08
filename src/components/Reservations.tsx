import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';

export default function Reservations() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="reservations" className="py-24 md:py-32 bg-midnight-light relative bg-arabesque">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-midnight p-8 md:p-16 rounded-2xl shadow-2xl border border-gold/10 relative overflow-hidden"
        >
          {/* Decorative corners */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-gold/30 m-6"></div>
          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-gold/30 m-6"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-gold/30 m-6"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-gold/30 m-6"></div>

          <div className="text-center mb-12 relative z-10">
            <h3 className="text-gold tracking-[0.2em] uppercase text-sm mb-4">Join Us</h3>
            <h2 className="font-serif text-4xl md:text-5xl text-cream">Reserve a Table</h2>
          </div>

          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 relative z-10"
            >
              <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-serif text-3xl text-cream mb-4">Reservation Requested</h3>
              <p className="text-sand font-light">
                Thank you! We will contact you shortly to confirm your booking.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs uppercase tracking-widest text-sand mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full bg-midnight-light border border-gold/20 rounded-none px-4 py-3 text-cream focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs uppercase tracking-widest text-sand mb-2">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    className="w-full bg-midnight-light border border-gold/20 rounded-none px-4 py-3 text-cream focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="date" className="block text-xs uppercase tracking-widest text-sand mb-2">Date</label>
                  <input
                    type="date"
                    id="date"
                    required
                    className="w-full bg-midnight-light border border-gold/20 rounded-none px-4 py-3 text-cream focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="time" className="block text-xs uppercase tracking-widest text-sand mb-2">Time</label>
                  <input
                    type="time"
                    id="time"
                    required
                    className="w-full bg-midnight-light border border-gold/20 rounded-none px-4 py-3 text-cream focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="guests" className="block text-xs uppercase tracking-widest text-sand mb-2">Number of Guests</label>
                  <select
                    id="guests"
                    className="w-full bg-midnight-light border border-gold/20 rounded-none px-4 py-3 text-cream focus:outline-none focus:border-gold transition-colors appearance-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="pt-6 text-center">
                <button
                  type="submit"
                  className="px-12 py-4 bg-gold text-midnight hover:bg-cream transition-colors duration-300 uppercase tracking-widest text-sm font-semibold w-full md:w-auto"
                >
                  Book Now
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

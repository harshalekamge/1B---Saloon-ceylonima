
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <a href="#" className="text-3xl font-serif font-bold tracking-tighter text-white mb-6 block">
              SALOON CEYLONIMA
            </a>
            <p className="text-stone-400 font-light leading-relaxed mb-8">
              Experience the pinnacle of luxury grooming. Our world-class artisans are dedicated to your aesthetic journey.
            </p>
            <div className="flex gap-4">
              {['FB', 'IG', 'TW', 'YT'].map(social => (
                <a key={social} href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-gold hover:border-gold transition-all">
                  <span className="text-xs font-bold">{social}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif mb-6">Explore</h4>
            <ul className="space-y-4 text-stone-400 text-sm font-light">
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#booking" className="hover:text-white transition-colors">Reservations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif mb-6">Location</h4>
            <ul className="space-y-4 text-stone-400 text-sm font-light">
              <li>146A Professor Nandadasa Kodagoda Road,<br />Colombo 00700, Sri Lanka</li>
              <li><a href="tel:+94788763948" className="hover:text-white transition-colors">+94 78 876 3948</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif mb-6">Newsletter</h4>
            <p className="text-xs text-stone-400 mb-4 uppercase tracking-widest">Join our elite circle</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-6 text-sm focus:outline-none focus:border-gold transition-all"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gold font-bold text-xs uppercase hover:text-white transition-colors">
                JOIN
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] text-stone-500 tracking-[0.2em] uppercase">
          <p>&copy; 2025 Saloon Ceylonima Luxury. All Rights Reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-all">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-all">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

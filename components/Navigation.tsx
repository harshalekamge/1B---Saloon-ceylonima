
import React from 'react';

const Navigation: React.FC = () => {
  return (
    <nav aria-label="Main" className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md py-4 shadow-md border-b border-stone-100">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#top" className="text-xl md:text-2xl font-serif font-bold tracking-tighter text-stone-900 flex items-center gap-2 group">
          <span className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-gold inline-block group-hover:scale-110 transition-transform" aria-hidden="true"></span>
          SALOON CEYLONIMA
        </a>
        
        <div className="hidden md:flex items-center gap-8 text-[11px] font-bold tracking-[0.2em] text-stone-600 uppercase">
          <a href="#services" className="py-2 hover:text-gold-ink transition-colors">Services</a>
          <a href="#about" className="py-2 hover:text-gold-ink transition-colors">Our Story</a>
          <a href="#contact" className="py-2 hover:text-gold-ink transition-colors">Contact</a>
        </div>

        <a 
          href="#booking" 
          className="bg-stone-900 text-white px-5 py-3 md:px-6 md:py-3 rounded-full text-[10px] font-bold tracking-widest hover:bg-gold hover:text-stone-900 transition-all uppercase inline-block shadow-lg shadow-stone-200"
        >
          BOOK NOW
        </a>
      </div>
    </nav>
  );
};

export default Navigation;


import React, { useState, useEffect } from 'react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const textColorClass = isScrolled ? 'text-stone-900' : 'text-white';
  const linkColorClass = isScrolled ? 'text-stone-600' : 'text-white/90';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className={`text-2xl font-serif font-bold tracking-tighter flex items-center gap-2 transition-colors duration-300 ${textColorClass}`}>
          <span className="w-8 h-8 rounded-full bg-gold inline-block"></span>
          SALOON CEYLONIMA
        </a>
        
        <div className={`hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase transition-colors duration-300 ${linkColorClass}`}>
          <a href="#services" className="hover:text-gold transition-colors">Services</a>
          <a href="#about" className="hover:text-gold transition-colors">Our Story</a>
          <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
        </div>

        <button className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest transition-all duration-300 ${
          isScrolled 
            ? 'bg-stone-900 text-white hover:bg-gold' 
            : 'bg-white text-stone-900 hover:bg-gold hover:text-white'
        }`}>
          BOOK NOW
        </button>
      </div>
    </nav>
  );
};

export default Navigation;

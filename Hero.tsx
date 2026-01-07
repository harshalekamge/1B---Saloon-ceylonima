
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background with parallax effect simulation */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=2000" 
          alt="Salon Background" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl">
          <span className="text-gold font-bold tracking-[0.3em] uppercase text-sm mb-4 block animate-fade-in">Redefining Elegance</span>
          <h1 className="text-6xl md:text-8xl text-white font-serif mb-6 leading-tight">
            Where Beauty <br />
            <span className="italic text-gold/90">Meets Mastery</span>
          </h1>
          <p className="text-stone-300 text-lg md:text-xl mb-8 font-light max-w-lg leading-relaxed">
            Experience the finest grooming and wellness sanctuary in the heart of the city. We blend ancient traditions with modern innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-gold text-white px-8 py-4 rounded-full font-bold tracking-widest hover:bg-white hover:text-stone-900 transition-all text-sm uppercase shadow-lg shadow-gold/20">
              Explore Services
            </button>
            <button className="border border-white/30 text-white px-8 py-4 rounded-full font-bold tracking-widest hover:bg-white/10 transition-all text-sm uppercase backdrop-blur-sm">
              Our Portfolio
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

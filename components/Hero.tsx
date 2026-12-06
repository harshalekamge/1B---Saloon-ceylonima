
import React from 'react';
import { imgUrl, imgSrcSet } from '../imageSrc';

const HERO = 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=2000';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background with parallax effect simulation */}
      <div className="absolute inset-0 z-0">
        <img
          src={imgUrl(HERO, 1080)}
          srcSet={imgSrcSet(HERO, [640, 1080, 1600, 2000])}
          sizes="100vw"
          width={2000}
          height={1333}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl">
          <span className="text-gold font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Redefining Elegance</span>
          <h1 className="text-6xl md:text-8xl text-white font-serif mb-6 leading-tight">
            Where Beauty <br />
            <span className="italic">Meets Mastery</span>
          </h1>
          <p className="text-stone-300 text-lg md:text-xl mb-8 font-light max-w-lg leading-relaxed">
            Experience the finest grooming and wellness sanctuary in the heart of the city. We blend ancient traditions with modern innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#services" className="bg-gold text-stone-900 text-center px-8 py-4 rounded-full font-bold tracking-widest hover:bg-white transition-all text-sm uppercase">
              Explore Services
            </a>
            <a href="tel:+94788763948" className="border border-white/30 text-white text-center px-8 py-4 rounded-full font-bold tracking-widest hover:bg-white/10 transition-all text-sm uppercase backdrop-blur-sm">
              Call to Book
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

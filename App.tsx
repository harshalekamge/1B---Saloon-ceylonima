
import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { imgUrl, imgSrcSet } from './imageSrc';

const INTERIOR = 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1000';
const CTA_BG = 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=2000';

function App() {
  return (
    <div id="top" className="min-h-screen bg-stone-50">
      <Navigation />
      
      <main>
        <Hero />
        
        {/* Intro Section */}
        <section id="about" className="py-32 bg-white overflow-hidden scroll-mt-20">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              <div className="lg:w-1/2 relative">
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl group">
                  <img
                    src={imgUrl(INTERIOR, 800)}
                    srcSet={imgSrcSet(INTERIOR, [480, 800, 1000])}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    width={1000}
                    height={1300}
                    loading="lazy"
                    decoding="async"
                    alt="Styling chairs and mirrors inside Saloon Ceylonima"
                    className="w-full h-[650px] object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
                <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-gold rounded-2xl -z-10 hidden md:block opacity-5"></div>
                <div className="absolute top-1/2 -left-12 -translate-y-1/2 bg-white p-10 rounded-2xl shadow-2xl hidden md:block z-20 border border-stone-50">
                  <p className="text-5xl font-serif text-stone-900 mb-1">15+</p>
                  <p className="text-[11px] text-stone-500 font-bold uppercase tracking-[0.3em]">Years of Mastery</p>
                </div>
              </div>
              <div className="lg:w-1/2">
                <span className="text-gold-ink font-bold tracking-[0.4em] uppercase text-xs mb-6 block">The Heritage</span>
                <h2 className="text-5xl md:text-6xl font-serif text-stone-900 mb-10 leading-tight">Crafting Beauty with Passion & Precision</h2>
                <div className="space-y-8 text-stone-600 font-light leading-relaxed text-lg">
                  <p>
                    Since its inception, <span className="text-stone-900 font-medium">Ceylonima</span> has been synonymous with luxury and refined beauty. We believe that true beauty is an extension of one's personality, and our mission is to bring that essence to the forefront.
                  </p>
                  <p>
                    Our salon is more than just a place for grooming; it is a sanctuary where tradition meets technology. We ensure every guest leaves feeling transformed, revitalized, and empowered.
                  </p>
                </div>
                <div className="mt-16 grid grid-cols-2 gap-12 border-t border-stone-200 pt-12">
                  <div>
                    <h3 className="text-xl font-serif text-stone-900 mb-3 italic">Vision</h3>
                    <p className="text-sm text-stone-500 font-light leading-relaxed">To be the global benchmark for sustainable luxury beauty services and artistic innovation.</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-serif text-stone-900 mb-3 italic">Values</h3>
                    <p className="text-sm text-stone-500 font-light leading-relaxed">Integrity, artistic excellence, and uncompromising dedication to guest satisfaction.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="scroll-mt-20">
          <Services />
        </div>
        
        {/* Testimonials */}
        <section aria-label="Guest experiences" className="py-32 bg-stone-50">
          <div className="container mx-auto px-6 text-center">
            <span className="text-gold-ink font-bold tracking-[0.3em] uppercase text-[10px] mb-6 block">Guest Experiences</span>
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                <span aria-hidden="true" className="text-9xl text-stone-200/50 font-serif absolute -top-16 left-0 z-0 select-none">“</span>
                <div className="relative z-10">
                  <p className="text-2xl md:text-4xl font-serif text-stone-800 italic leading-relaxed mb-12">
                    "The ambiance at Ceylonima is like stepping into another world. It's not just a service; it's a sensory journey that leaves you refreshed and confident."
                  </p>
                  <div className="flex flex-col items-center gap-4">
                    <img src="https://picsum.photos/seed/user1/120/120" alt="" width={64} height={64} loading="lazy" decoding="async" className="w-16 h-16 rounded-full object-cover ring-4 ring-white shadow-xl" />
                    <div className="text-center">
                      <p className="text-base font-bold text-stone-900 tracking-wider">Alexandra Montgomery</p>
                      <p className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em] mt-1">Fashion Designer</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Contact />

        {/* Call to Action / Booking Section */}
        <section id="booking" className="py-32 relative overflow-hidden bg-stone-900 scroll-mt-20">
           <div className="absolute inset-0 opacity-20 grayscale">
              <img src={imgUrl(CTA_BG, 1080)} srcSet={imgSrcSet(CTA_BG, [640, 1080, 1600])} sizes="100vw" alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
           </div>
           <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/80 to-stone-900"></div>
           <div className="container mx-auto px-6 relative z-10 text-center">
             <span className="text-gold font-bold tracking-[0.5em] uppercase text-xs mb-8 block">Limited Availability</span>
             <h2 className="text-5xl md:text-7xl font-serif text-white mb-10">Your Transformation Awaits</h2>
             <p className="text-stone-300 max-w-xl mx-auto mb-16 font-light text-lg leading-relaxed">Reserve your experience today and discover the Ceylonima difference. We are currently accepting bookings for bridal consultations and high-end styling sessions.</p>
             <a href="tel:+94788763948" className="inline-block bg-gold text-stone-900 px-16 py-6 rounded-full font-bold tracking-[0.3em] uppercase text-[11px] hover:scale-105 transition-all shadow-2xl shadow-gold/20 active:scale-95">
               Book An Appointment
             </a>
           </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;

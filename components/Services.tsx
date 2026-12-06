
import React from 'react';
import { SERVICES } from '../constants';
import { imgUrl, imgSrcSet } from '../imageSrc';

const TEXTURE = 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=2000';

const Services: React.FC = () => {
  const categories = ['Hair', 'Skin', 'Makeup', 'Packages'];

  return (
    <section id="services" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <span className="text-gold-ink font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Our Expertise</span>
          <h2 className="text-5xl md:text-7xl font-serif text-stone-900 mb-6">The Art of Care</h2>
          <p className="text-stone-500 max-w-2xl mx-auto font-light leading-relaxed">
            Every service at Ceylonima is a curated experience, blending innovative science with classical artistry. Select a category to explore our offerings.
          </p>
        </div>

        {categories.map((category) => (
          <div key={category} className="mb-32 last:mb-0">
            <div className="flex items-center gap-8 mb-16">
              <h3 className="text-3xl md:text-4xl font-serif text-stone-900 whitespace-nowrap">
                {category} <span className="text-gold-ink italic font-light">Artistry</span>
              </h3>
              <div className="h-[1px] w-full bg-stone-100"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
              {SERVICES.filter(s => s.category === category).map((service) => (
                <div key={service.id} className="group flex flex-col">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-6 bg-stone-50">
                    <img
                      src={imgUrl(service.image, 600)}
                      srcSet={imgSrcSet(service.image, [400, 600, 800])}
                      sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      width={600}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      alt={service.name}
                      className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/20 transition-colors duration-700"></div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-white/95 backdrop-blur-sm text-stone-900 px-5 py-2 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase shadow-sm border border-stone-50">
                        {service.price}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-serif text-stone-900 mb-3 group-hover:text-gold-ink transition-colors duration-300">
                      {service.name}
                    </h4>
                    <p className="text-stone-500 text-sm font-light leading-relaxed mb-6 border-l-2 border-gold/20 pl-4">
                      {service.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-5 border-t border-stone-100 mt-auto">
                    <div className="flex items-center gap-2 text-[10px] text-stone-500 font-bold tracking-[0.2em] uppercase">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-gold-ink" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {service.duration}
                    </div>
                    <a href="#booking" aria-label={`Book Service: ${service.name}`} className="text-gold-ink font-bold text-[10px] tracking-widest uppercase hover:text-stone-900 transition-all flex items-center gap-2 py-2 group/btn">
                      Book Service
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 transform group-hover/btn:translate-x-1 transition-transform" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-24 p-16 bg-stone-900 rounded-3xl text-center border border-white/5 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <img src={imgUrl(TEXTURE, 1080)} srcSet={imgSrcSet(TEXTURE, [640, 1080, 1600])} sizes="100vw" alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
          </div>
          <div className="relative z-10">
            <h3 className="text-3xl font-serif text-white mb-4">Unsure which ritual is right for you?</h3>
            <p className="text-stone-300 max-w-xl mx-auto mb-10 font-light">Our aesthetic consultants are available for private consultations to design a bespoke beauty roadmap just for you.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="#contact" className="bg-gold text-stone-900 px-12 py-5 rounded-full font-bold tracking-[0.2em] uppercase text-[10px] hover:bg-white hover:text-stone-900 transition-all shadow-xl shadow-gold/10">
                Request Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

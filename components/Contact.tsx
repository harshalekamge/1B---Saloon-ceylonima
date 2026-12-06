
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 bg-white scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Left Side: Contact Info */}
          <div className="lg:w-1/3">
            <span className="text-gold-ink font-bold tracking-[0.4em] uppercase text-[10px] mb-6 block">Inquiries</span>
            <h2 className="text-5xl font-serif text-stone-900 mb-8">Reach Out to Us</h2>
            <p className="text-stone-500 font-light leading-relaxed mb-12">
              Whether you're looking for a transformation or have questions about our specialized rituals, our concierge team is here to assist.
            </p>

            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center shrink-0 border border-stone-100">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gold-ink" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-sans text-sm font-bold tracking-widest uppercase text-stone-900 mb-2">Our Sanctuary</h3>
                  <p className="text-stone-500 text-sm font-light leading-relaxed">
                    146A Professor Nandadasa Kodagoda Road,<br />
                    Colombo 00700, Sri Lanka
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center shrink-0 border border-stone-100">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gold-ink" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-sans text-sm font-bold tracking-widest uppercase text-stone-900 mb-2">Concierge</h3>
                  <p className="text-stone-500 text-sm font-light leading-relaxed">
                    <a href="tel:+94788763948" className="inline-block py-2 hover:text-gold-ink transition-colors">+94 78 876 3948</a>
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center shrink-0 border border-stone-100">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gold-ink" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-sans text-sm font-bold tracking-widest uppercase text-stone-900 mb-2">Hours of Operation</h3>
                  <ul className="text-stone-500 text-sm font-light space-y-1">
                    <li className="flex justify-between w-48"><span>Mon - Fri:</span> <span>9:00 - 20:00</span></li>
                    <li className="flex justify-between w-48"><span>Sat:</span> <span>10:00 - 18:00</span></li>
                    <li className="flex justify-between w-48 text-gold-ink italic"><span>Sun:</span> <span>By Appointment</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:w-2/3">
            <div className="bg-stone-50 p-10 md:p-16 rounded-3xl border border-stone-100 shadow-sm relative overflow-hidden">
              {formState === 'success' ? (
                <div className="text-center py-20 animate-fade-in">
                  <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-serif text-stone-900 mb-4">Message Received</h3>
                  <p className="text-stone-500 font-light">Our concierge will contact you shortly to confirm your request.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-600 block ml-1">Full Name</label>
                      <input
                        id="contact-name"
                        name="name"
                        autoComplete="name"
                        required
                        type="text" 
                        placeholder="E.g. Alexander Pierce"
                        className="w-full bg-white border-b-2 border-stone-200 focus:border-gold py-4 px-1 text-stone-900 outline-none transition-all placeholder:text-stone-400 font-light"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="contact-phone" className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-600 block ml-1">Phone Number</label>
                      <input
                        id="contact-phone"
                        name="phone"
                        autoComplete="tel"
                        required
                        type="tel" 
                        placeholder="+94 77 123 4567"
                        className="w-full bg-white border-b-2 border-stone-200 focus:border-gold py-4 px-1 text-stone-900 outline-none transition-all placeholder:text-stone-400 font-light"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="contact-interest" className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-600 block ml-1">Interest</label>
                    <select id="contact-interest" name="interest" className="w-full bg-white border-b-2 border-stone-200 focus:border-gold py-4 px-1 text-stone-900 outline-none transition-all font-light appearance-none cursor-pointer">
                      <option>General Inquiry</option>
                      <option>Bridal Consultation</option>
                      <option>Private Styling Session</option>
                      <option>Feedback & Experience</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-600 block ml-1">Your Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4} 
                      placeholder="How can we assist your aesthetic journey?"
                      className="w-full bg-white border-b-2 border-stone-200 focus:border-gold py-4 px-1 text-stone-900 outline-none transition-all placeholder:text-stone-400 font-light resize-none"
                    ></textarea>
                  </div>

                  <button 
                    disabled={formState === 'submitting'}
                    type="submit" 
                    className="bg-stone-900 text-white px-12 py-5 rounded-full font-bold tracking-[0.3em] uppercase text-[10px] hover:bg-gold transition-all shadow-xl shadow-stone-200 w-full md:w-auto disabled:opacity-50"
                  >
                    {formState === 'submitting' ? 'SENDING...' : 'SEND MESSAGE'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

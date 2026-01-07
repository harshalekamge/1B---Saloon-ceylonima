
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { getStyleAdvice, generateStyleInspiration } from '../services/geminiService';

const AIStylist: React.FC = () => {
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [inspirationImage, setInspirationImage] = useState<string | null>(null);
  const [generatingImg, setGeneratingImg] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    const newHistory = [...history, userMsg];
    setHistory(newHistory);
    setInput('');
    setIsLoading(true);

    try {
      const advice = await getStyleAdvice(newHistory);
      setHistory([...newHistory, { role: 'model', text: advice || "I'm sorry, I couldn't process that. How else can I help?" }]);
    } catch (error) {
      console.error(error);
      setHistory([...newHistory, { role: 'model', text: "Service temporarily unavailable. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateInspiration = async () => {
    if (!input.trim() || generatingImg) return;
    setGeneratingImg(true);
    setInspirationImage(null);
    try {
      const img = await generateStyleInspiration(input);
      setInspirationImage(img);
    } catch (error) {
      console.error(error);
    } finally {
      setGeneratingImg(false);
    }
  };

  return (
    <section id="consultant" className="py-24 bg-stone-100">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row h-[700px]">
          {/* Chat Side */}
          <div className="flex-1 flex flex-col p-8 border-r border-stone-100">
            <div className="mb-6">
              <h2 className="text-3xl font-serif text-stone-900 mb-2">AI Style Visionary</h2>
              <p className="text-stone-500 text-sm">Describe your desired look or ask for expert advice.</p>
            </div>

            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto space-y-4 mb-6 pr-2 scrollbar-thin scrollbar-thumb-stone-200"
            >
              {history.length === 0 && (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-stone-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">✨</span>
                  </div>
                  <p className="text-stone-400 text-sm italic">"Try asking: What haircut suits an oval face?"</p>
                </div>
              )}
              {history.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-stone-900 text-white rounded-tr-none' 
                      : 'bg-stone-50 text-stone-700 rounded-tl-none border border-stone-200'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-stone-50 rounded-2xl px-4 py-3 text-stone-400 text-sm animate-pulse">
                    Consultant is thinking...
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask our AI expert..."
                className="w-full bg-stone-50 border border-stone-200 rounded-full py-4 px-6 pr-24 focus:outline-none focus:ring-2 focus:ring-gold/30 transition-all text-sm"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                <button 
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="bg-stone-900 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-gold transition-all disabled:opacity-50"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Visualization Side */}
          <div className="w-full md:w-80 bg-stone-50 p-8 flex flex-col justify-center items-center text-center">
            <h3 className="text-lg font-serif mb-4">Visualize Style</h3>
            <div className="w-full aspect-[3/4] bg-white rounded-2xl border-2 border-dashed border-stone-200 mb-6 flex items-center justify-center overflow-hidden relative">
              {inspirationImage ? (
                <img src={inspirationImage} alt="Inspiration" className="w-full h-full object-cover" />
              ) : generatingImg ? (
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 border-4 border-gold border-t-transparent rounded-full animate-spin mb-2"></div>
                  <span className="text-xs text-stone-400">Rendering inspiration...</span>
                </div>
              ) : (
                <span className="text-xs text-stone-400 px-8">Inspiration will appear here after generation</span>
              )}
            </div>
            <button 
              onClick={handleGenerateInspiration}
              disabled={generatingImg || !input.trim()}
              className="w-full bg-gold text-white py-3 rounded-xl font-bold text-xs tracking-widest hover:shadow-lg transition-all disabled:opacity-50"
            >
              GENERATE IMAGE
            </button>
            <p className="mt-4 text-[10px] text-stone-400 uppercase tracking-tighter">AI-Powered by Gemini</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIStylist;

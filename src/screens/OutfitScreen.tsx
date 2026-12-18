import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { getOutfitSuggestions } from '../lib/outfitEngine';
import { OutfitModel } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

export function OutfitScreen() {
  const { currentWeather } = useStore();
  const [style, setStyle] = useState<'Casual' | 'Formal' | 'Sporty' | 'Smart Casual' | 'Rainy Day Casual' | 'Sporty Active'>('Casual');
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState<OutfitModel | null>(null);

  if (!currentWeather) {
    return <div className="flex h-full items-center justify-center text-primary font-headline-md tracking-widest mt-20">No weather data available.</div>;
  }

  const baseRecommendation: OutfitModel = getOutfitSuggestions(currentWeather, style);
  const recommendation = aiRecommendation || baseRecommendation;

  const handleAiSubmit = async () => {
    if (!aiPrompt.trim()) return;
    
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const systemPrompt = `You are an AI Stylist. You help adapt winter/summer/rainy day outfits based on the user's situation.
The current weather is: ${JSON.stringify(currentWeather)}.
The selected style is: ${style}.
The base recommendation is: ${JSON.stringify(baseRecommendation)}.

The user's request is: "${aiPrompt}"

Provide a new outfit recommendation in JSON format matching this schema:
{
  "title": "String - Short title of the outfit",
  "description": "String - Description explaining why this outfit works for the request and weather",
  "items": [
    { 
      "id": "String - unique id", 
      "name": "String - item name", 
      "type": "Outfit | Top | Bottom | Shoes | Accessory | Outerwear | Underwear", 
      "reason": "String - very short reason", 
      "icon": "String - standard material-symbols-outlined icon name, eg apparel, face, snowshoeing, dry_cleaning" 
    }
  ]
}

Return ONLY valid JSON without Markdown blocks.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: systemPrompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.7,
        }
      });

      const responseText = response.text || "{}";
      const data = JSON.parse(responseText);
      
      if (data) {
        // Keep weatherDesc from base or generate one
        data.weatherDesc = baseRecommendation.weatherDesc;
        setAiRecommendation(data);
        setIsAiOpen(false);
        setAiPrompt("");
      } else {
        alert("Failed to get AI recommendation.");
      }
    } catch (error) {
      console.error(error);
      alert("Error calling AI Stylist. Check console for details.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="flex flex-col pb-24 md:pb-0 fade-in px-4 md:px-0">
      {/* Header Section */}
      <section className="flex flex-col gap-4 mb-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold text-on-surface leading-tight tracking-tight">
            Today's Styling
          </h1>
          <button 
            onClick={() => setIsAiOpen(!isAiOpen)}
            className="flex items-center gap-2 bg-[#4FC3F7]/10 text-[#4FC3F7] px-4 py-2 rounded-full border border-[#4FC3F7]/20 hover:bg-[#4FC3F7]/20 transition-all shadow-sm"
          >
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              {isAiOpen ? 'close' : 'smart_toy'}
            </span>
            <span className="font-label-caps text-xs tracking-wider">AI Stylist</span>
          </button>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-data-mono text-sm text-on-surface-variant bg-transparent px-4 py-1.5 rounded-full border border-white/20 shadow-sm">
            {Math.round(currentWeather.temperature)}°C
          </span>
          <span className="font-body-md text-on-surface-variant opacity-90 text-[15px]">
            {recommendation.weatherDesc}
          </span>
        </div>

        {/* Style Segmented Control */}
        <div className="mt-2 flex">
          <div className="glass-card rounded-full p-1.5 flex overflow-x-auto no-scrollbar max-w-full gap-1 border border-white/5">
            {(['Casual', 'Formal', 'Sporty Active', 'Rainy Day Casual'] as const).map((s) => (
              <button
                key={s}
                onClick={() => { setStyle(s); setAiRecommendation(null); }}
                className={`px-5 py-2.5 rounded-full font-body-md text-sm transition-all whitespace-nowrap ${
                  style === s
                    ? 'text-on-surface bg-white/[0.08] shadow-sm font-medium'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-white/[0.03]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Outfit Recommendation Bento Grid */}
      <div className="flex flex-col gap-4">
        
        {/* Hero Outfit Card */}
        <motion.div 
          key={`hero-${style}-${recommendation.title}`}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full bg-[#1C1F22] rounded-2xl overflow-hidden relative min-h-[460px] md:min-h-[560px] flex flex-col justify-end p-6 border border-white/5 shadow-md"
        >
          {recommendation.imageUrl && (
            <img 
              src={recommendation.imageUrl} 
              alt="Outfit Suggestion" 
              className="absolute inset-0 w-full h-full object-cover object-top mix-blend-lighten opacity-95 transition-all duration-700"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141315] via-[#141315]/40 to-transparent z-10"></div>
          {!recommendation.imageUrl && (
            <div className="absolute inset-0 flex items-center justify-center text-on-surface-variant opacity-10">
               <span className="material-symbols-outlined text-[200px]">checkroom</span>
            </div>
          )}
          <div className="relative z-20 pt-16">
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-[26px] font-semibold text-on-surface mb-3 leading-tight tracking-tight drop-shadow-md"
            >
              {recommendation.title}
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="font-body-md text-on-surface-variant/90 text-[15px] max-w-md drop-shadow-md leading-relaxed"
            >
              {recommendation.description}
            </motion.p>
          </div>
        </motion.div>

        {/* Elements Grid */}
        <div className="grid grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {recommendation.items.map((item, index) => (
              <motion.div 
                key={`${item.id || item.name}-${style}-${index}`} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
                className="bg-[#1C1F22] rounded-2xl p-3.5 flex items-center gap-3 border border-white/5 shadow-sm"
              >
                <div className="w-14 h-14 rounded-xl bg-[#141315]/60 overflow-hidden shrink-0 flex items-center justify-center relative shadow-inner">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover mix-blend-lighten scale-110" />
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[26px] text-[#EBEBF5]/90 z-10" style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}>{item.icon}</span>
                    </>
                  )}
                </div>
                <div className="flex flex-col pr-1">
                  <h3 className="text-[14px] font-medium text-[#EBEBF5] leading-snug">{item.name}</h3>
                  <p className="font-data-mono text-[11px] text-[#EBEBF5]/60 mt-1 leading-snug tracking-wide">{item.reason}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* AI Assistant Modal */}
      <AnimatePresence>
        {isAiOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[150px] right-margin-mobile md:right-margin-desktop z-50 w-[300px] bg-[#1C1F22] border border-white/10 rounded-2xl p-4 shadow-xl flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
                <h3 className="font-semibold text-sm">AI Stylist</h3>
              </div>
              <button onClick={() => setIsAiOpen(false)} className="text-on-surface-variant hover:text-on-surface">
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            {process.env.GEMINI_API_KEY ? (
              <>
                <p className="text-sm text-on-surface-variant">
                  Describe where you are going or what look you want, and I'll adjust today's recommendation!
                </p>
                <div className="flex bg-[#141315] rounded-xl border border-white/5 p-1 mt-1">
                  <input 
                    type="text" 
                    placeholder="Going to a dinner..." 
                    className="bg-transparent border-none flex-1 outline-none px-3 text-sm text-on-surface"
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAiSubmit()}
                    disabled={isAiLoading}
                  />
                  <button 
                    onClick={handleAiSubmit}
                    disabled={isAiLoading}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      isAiLoading ? 'bg-surface text-on-surface-variant' : 'bg-primary/20 text-primary hover:bg-primary hover:text-[#141315]'
                    }`}
                    title="Send"
                  >
                    {isAiLoading ? (
                      <span className="material-symbols-outlined text-[18px] animate-spin">progress_activity</span>
                    ) : (
                      <span className="material-symbols-outlined text-[18px]">send</span>
                    )}
                  </button>
                </div>
              </>
            ) : (
              <div className="py-4 flex flex-col items-center justify-center gap-2">
                <span className="material-symbols-outlined text-primary/60 text-[28px] animate-pulse">auto_awesome</span>
                <p className="text-sm text-on-surface font-medium text-center tracking-wide">
                  AI Stylist is coming soon....
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

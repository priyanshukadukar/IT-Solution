
import React, { useState } from 'react';
import { PACKAGES } from '../constants';
import { Check, X, ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const PricingSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'website' | 'mobile' | 'marketing'>('website');

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="slide-up" className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 font-display">Package Overviews</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg mb-12">
            Transparent pricing models tailored for every stage of your business growth.
          </p>
          
          <div className="inline-flex p-1 bg-slate-100 rounded-2xl mb-16">
            {(['website', 'mobile', 'marketing'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 rounded-xl text-sm font-bold uppercase tracking-widest transition-all ${
                  activeTab === tab 
                    ? 'bg-white text-indigo-600 shadow-md' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {tab === 'website' ? 'Websites' : tab === 'mobile' ? 'Mobile Apps' : 'Marketing'}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PACKAGES[activeTab].map((pkg, i) => (
            <ScrollReveal key={i} variant="slide-up" className={`delay-${i * 100}`}>
              <div className={`relative h-full p-8 rounded-[3rem] border transition-all duration-500 ${
                i === 1 ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xl shadow-indigo-200 scale-105 z-10' : 'bg-white text-slate-900 border-slate-100 hover:border-indigo-200'
              }`}>
                {i === 1 && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-full shadow-sm">
                    Most Popular
                  </div>
                )}
                
                <div className="mb-8">
                  <h3 className="text-2xl font-bold font-display mb-2">{pkg.name}</h3>
                  <p className={`text-sm ${i === 1 ? 'text-indigo-100' : 'text-slate-400'} mb-6 uppercase font-bold tracking-widest`}>
                    Best For: {pkg.bestFor}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black font-display">{pkg.price}</span>
                    {activeTab === 'marketing' && <span className="text-sm opacity-60">/month</span>}
                  </div>
                </div>

                <div className="space-y-4 mb-10">
                  {pkg.features.map((f, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm">
                      <div className={`p-1 rounded-full ${i === 1 ? 'bg-indigo-400/30' : 'bg-emerald-50 text-emerald-500'}`}>
                        <Check className="w-3 h-3" />
                      </div>
                      <span className={i === 1 ? 'text-indigo-50' : 'text-slate-600'}>{f}</span>
                    </div>
                  ))}
                  {pkg.misses.map((f, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm opacity-40">
                      <div className="p-1 rounded-full bg-slate-100 text-slate-400">
                        <X className="w-3 h-3" />
                      </div>
                      <span className={i === 1 ? 'text-indigo-100' : 'text-slate-500'}>{f}</span>
                    </div>
                  ))}
                </div>

                <button className={`w-full py-4 rounded-2xl text-sm font-black uppercase tracking-widest transition-all ${
                  i === 1 
                    ? 'bg-white text-indigo-600 hover:bg-indigo-50' 
                    : 'bg-slate-900 text-white hover:bg-indigo-600'
                }`}>
                  Select Plan
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

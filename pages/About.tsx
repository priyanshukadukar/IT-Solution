
import React from 'react';
// Fix: Added Link import from react-router-dom to resolve the 'Cannot find name Link' error on lines 78 and 80
import { Link } from 'react-router-dom';
import { COMPANY_DETAILS } from '../constants';
import { Users, Target, ShieldCheck, Zap, ArrowDown } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="slide-up">
          <div className="max-w-4xl mx-auto text-center mb-32">
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 mb-10 leading-tight font-display">
              Where Strategy Meets <span className="text-indigo-600">Digital Execution.</span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto">
              {COMPANY_DETAILS.name} was born from a simple belief: that technology should empower, not complicate. We're a team of designers and engineers committed to high-quality craftsmanship.
            </p>
            <div className="mt-12 flex justify-center">
               <ArrowDown className="w-6 h-6 text-slate-300 animate-bounce" />
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-32">
          <ScrollReveal variant="slide-left" className="h-full">
            <div className="p-12 bg-slate-50 rounded-[3rem] border border-slate-100 h-full flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">Our Philosophy</h2>
              <p className="text-slate-500 leading-relaxed text-lg">
                We don't just build features; we build experiences. By focusing on the "why" before the "how," we ensure every project delivers tangible business results.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal variant="slide-right" className="h-full">
            <div className="p-12 bg-indigo-600 rounded-[3rem] text-white h-full flex flex-col justify-center shadow-2xl shadow-indigo-100">
              <h2 className="text-3xl font-bold mb-6 font-display">Our Commitment</h2>
              <p className="text-indigo-100 leading-relaxed text-lg">
                To provide unwavering quality, transparent communication, and technical excellence in every partnership we embark upon.
              </p>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal variant="slide-up">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 py-20 border-y border-slate-50">
            {[
              { icon: <Users />, title: 'Partnership', text: 'Working as an extension of your team.' },
              { icon: <ShieldCheck />, title: 'Security', text: 'Safety-first coding standards.' },
              { icon: <Zap />, title: 'Speed', text: 'Optimized for modern performance requirements.' },
              { icon: <Target />, title: 'Precision', text: 'Meticulous attention to every UI detail.' },
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className="inline-flex p-4 bg-slate-50 rounded-3xl text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 uppercase tracking-wider">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Local Connection */}
        <div className="mt-32">
          <ScrollReveal variant="fade">
            <div className="relative rounded-[4rem] overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
                alt="Studio"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end">
                <div className="p-16 text-white max-w-3xl">
                  <h2 className="text-4xl md:text-5xl font-black mb-6 font-display">Based in Beeville, TX</h2>
                  <p className="text-lg text-slate-200 mb-8">
                    We're proud of our roots at {COMPANY_DETAILS.address}. From our studio here, we help businesses across the globe reach their full digital potential.
                  </p>
                  <Link to="/contact" className="px-8 py-4 bg-white text-slate-900 font-bold rounded-full hover:bg-indigo-50 transition-colors">
                    Visit Our Studio
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};

export default About;

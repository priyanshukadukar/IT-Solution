
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, WORKFLOW_STEPS } from '../constants';
import { CheckCircle, ArrowRight } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import PricingSection from '../components/PricingSection';

const Services: React.FC = () => {
  const serviceImages = [
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80", // Web
    "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80", // App
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"  // Marketing
  ];

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="slide-up">
          <div className="text-center mb-32 max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 mb-8 font-display leading-[0.9]">Expert <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-8">Solutions</span></h1>
            <p className="text-xl text-slate-500 leading-relaxed">
              We offer a suite of technical services designed to help modern brands navigate the digital world with confidence.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-48">
          {SERVICES.map((service, i) => (
            <div key={i} className={`flex flex-col ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-20 items-center`}>
              <ScrollReveal variant={i % 2 === 1 ? 'slide-right' : 'slide-left'} className="flex-1 w-full">
                <div className="relative group">
                   <div className="absolute -inset-4 bg-indigo-50 rounded-[3rem] -z-10 opacity-0 group-hover:opacity-100 transition-all duration-700 blur-2xl" />
                   <img
                    src={serviceImages[i]}
                    alt={service.title}
                    className="rounded-[3rem] shadow-2xl w-full h-[500px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </ScrollReveal>
              
              <ScrollReveal variant={i % 2 === 1 ? 'slide-left' : 'slide-right'} className="flex-1 w-full">
                <div className="p-2">
                  <div className="mb-10 p-5 bg-slate-50 rounded-3xl w-fit text-indigo-600 shadow-sm">
                    {service.icon}
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 font-display">{service.title}</h2>
                  <p className="text-slate-500 text-lg mb-10 leading-relaxed">
                    {service.description} We leverage modern engineering patterns to build products that are fast, secure, and ready for future growth.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                    {[
                      'Custom UX Design',
                      'Enterprise Infrastructure',
                      'Rigorous Testing',
                      'Post-Launch Support'
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3 text-slate-700 font-medium">
                        <CheckCircle className="w-5 h-5 text-indigo-500" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/contact" className="flex items-center space-x-2 text-indigo-600 font-black uppercase text-sm tracking-widest hover:translate-x-2 transition-transform">
                    <span>Inquire about {service.title}</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>

        {/* Pricing Table Section - FROM PDF DATA */}
        <PricingSection />

        {/* Workflow Section - FROM PDF DATA */}
        <section className="py-32 border-t border-slate-100 bg-slate-50/30 rounded-[4rem]">
          <div className="max-w-7xl mx-auto px-10">
            <ScrollReveal variant="slide-up" className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 font-display">Our Development Workflow</h2>
              <p className="text-slate-500 text-lg">A structured approach from first call to final launch.</p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {WORKFLOW_STEPS.map((step, idx) => (
                <ScrollReveal key={step.id} variant="slide-up" className={`delay-${idx * 100}`}>
                  <div className="relative group">
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0 w-14 h-14 bg-white border border-slate-100 rounded-2xl shadow-sm flex items-center justify-center text-2xl font-black text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                        {step.id}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                        <p className="text-slate-500 leading-relaxed text-sm">{step.desc}</p>
                      </div>
                    </div>
                    {idx < WORKFLOW_STEPS.length - 1 && (
                      <div className="hidden lg:block absolute -right-6 top-7 w-12 h-px bg-slate-100" />
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Premium CTA */}
        <ScrollReveal variant="fade" className="mt-48">
          <div className="p-20 bg-slate-900 rounded-[4rem] text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 opacity-20 blur-3xl -z-0" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-black mb-8 font-display">Let's craft your next <br />digital masterpiece.</h2>
              <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
                Our experts are ready to turn your complex problems into elegant software.
              </p>
              <Link
                to="/contact"
                className="inline-block px-12 py-5 bg-indigo-600 text-white font-black text-lg rounded-full hover:bg-white hover:text-slate-900 transition-all shadow-2xl"
              >
                Start Consultation
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default Services;

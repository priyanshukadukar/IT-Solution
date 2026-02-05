
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe, Cpu, BarChart3, ExternalLink } from 'lucide-react';
import Hero3D from '../components/Hero3D';
import ScrollReveal from '../components/ScrollReveal';
import { SERVICES, COMPANY_DETAILS } from '../constants';

const Home: React.FC = () => {
  const projects = [
    {
      title: "NexGen Dashboard",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Skyline Mobile",
      category: "App Development",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Pulse Analytics",
      category: "Digital Marketing",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    }
  ];

  return (
    <div className="relative pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal variant="slide-right">
              <div className="text-left">
                <div className="inline-flex items-center px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-widest mb-8 border border-indigo-100">
                  <span className="relative flex h-2 w-2 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                  </span>
                  Texas's Premier IT Agency
                </div>
                <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 leading-[1.05] font-display">
                  Best IT <br />
                  <span className="text-indigo-600">Solution Texas</span>
                </h1>
                <p className="text-lg text-slate-500 mb-12 max-w-lg leading-relaxed">
                  Powering American businesses with bespoke web design, custom mobile apps, and elite digital marketing strategies from our Beeville, Texas studio.
                </p>
                <div className="flex flex-col sm:flex-row gap-5">
                  <Link
                    to="/services"
                    className="group inline-flex items-center justify-center px-10 py-4 text-base font-bold text-white bg-slate-900 rounded-full hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200"
                  >
                    Our USA Services
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center px-10 py-4 text-base font-bold text-slate-700 bg-white rounded-full hover:bg-slate-50 transition-all border border-slate-200"
                  >
                    Consult Our TX Team
                  </Link>
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal variant="fade" className="h-[500px] lg:h-[600px]">
              <Hero3D />
            </ScrollReveal>
          </div>
        </div>
        
        {/* Subtle decorative elements */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-50 -z-10" />
      </section>

      {/* Market Focus */}
      <section className="py-20 border-y border-slate-100 bg-slate-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: 'Nationwide Support', icon: <Globe className="w-5 h-5 mx-auto mb-2 text-indigo-400" /> },
              { label: 'Fortune 500 Standards', icon: <Cpu className="w-5 h-5 mx-auto mb-2 text-indigo-400" /> },
              { label: 'ROI Focused', icon: <BarChart3 className="w-5 h-5 mx-auto mb-2 text-indigo-400" /> },
              { label: 'Texas Heart', icon: <CheckCircle2 className="w-5 h-5 mx-auto mb-2 text-indigo-400" /> },
            ].map((item, i) => (
              <ScrollReveal key={i} variant="slide-up">
                <div className="group">
                  {item.icon}
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest group-hover:text-slate-900 transition-colors">{item.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Works */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="slide-up" className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 font-display">Selected Works</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">A glimpse into the digital transformations we've spearheaded for US enterprises.</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <ScrollReveal key={i} variant="slide-up" className={`delay-${i * 100}`}>
                <div className="group relative overflow-hidden rounded-[2.5rem] aspect-[4/5] bg-slate-100">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                    <p className="text-indigo-400 text-xs font-black uppercase tracking-widest mb-2">{project.category}</p>
                    <h3 className="text-white text-3xl font-bold font-display mb-6">{project.title}</h3>
                    <Link to="/contact" className="inline-flex items-center text-white font-bold group/link">
                      View Project <ExternalLink className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-slate-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <ScrollReveal variant="slide-left" className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 font-display">Specialized US Tech Services</h2>
              <p className="text-lg text-slate-500 leading-relaxed">
                We don't just build software; we build the digital infrastructure for the next generation of American industry.
              </p>
            </ScrollReveal>
            <ScrollReveal variant="slide-right">
              <Link to="/services" className="text-indigo-600 font-bold flex items-center hover:underline">
                Explore Full Solutions <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {SERVICES.map((service, i) => (
              <ScrollReveal key={i} variant="slide-up" className="h-full">
                <div className="group h-full p-10 bg-white border border-slate-100 rounded-[2.5rem] hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500 hover:-translate-y-2">
                  <div className="mb-8 p-4 bg-indigo-50 w-fit rounded-2xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 font-display">{service.title}</h3>
                  <p className="text-slate-500 leading-relaxed mb-8">{service.description}</p>
                  <div className="pt-6 border-t border-slate-50 flex items-center text-sm font-bold text-slate-400 group-hover:text-indigo-600 transition-colors">
                    Texas Quality <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <ScrollReveal variant="slide-right">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
                  alt="US Collaboration"
                  className="rounded-[3rem] shadow-2xl z-10 relative"
                />
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-indigo-600 rounded-3xl -z-0 opacity-10 animate-pulse" />
              </div>
            </ScrollReveal>
            
            <ScrollReveal variant="slide-left">
              <div>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 font-display">The {COMPANY_DETAILS.name} Edge</h2>
                <div className="space-y-10">
                  {[
                    { title: 'USA Compliance & Security', desc: 'Adhering to strict US data protection and accessibility standards (ADA/HIPAA).' },
                    { title: 'Conversion-First Design', desc: 'Crafted to resonate with American consumers and drive measurable business growth.' },
                    { title: 'Native English Support', desc: 'Seamless communication with our localized team in Beeville, TX.' }
                  ].map((feat, i) => (
                    <div key={i} className="flex gap-6">
                      <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center text-indigo-600 font-bold">
                        0{i + 1}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-slate-900 mb-2">{feat.title}</h4>
                        <p className="text-slate-500">{feat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Minimal CTA */}
      <section className="py-32">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <ScrollReveal variant="slide-up">
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-10 font-display">Scale your US Brand today.</h2>
            <Link
              to="/contact"
              className="inline-flex px-12 py-5 bg-indigo-600 text-white font-black text-lg rounded-full hover:bg-slate-900 transition-all shadow-2xl shadow-indigo-200"
            >
              Start Free USA Consultation
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Home;

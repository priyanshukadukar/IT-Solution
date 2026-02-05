
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, ArrowRight } from 'lucide-react';
import { COMPANY_DETAILS } from '../constants';
import ScrollReveal from '../components/ScrollReveal';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="slide-up">
          <div className="text-center mb-24 max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 mb-8 font-display">Say <span className="text-indigo-600">Hello.</span></h1>
            <p className="text-xl text-slate-500 leading-relaxed">
              We're excited to learn more about your vision. Fill out the form below or reach out directly via our contact channels.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Info Column */}
          <div className="lg:col-span-5 space-y-12">
            <ScrollReveal variant="slide-left">
              <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100">
                <h2 className="text-2xl font-black text-slate-900 mb-10 font-display">Contact Info</h2>
                
                <div className="space-y-10">
                  <div className="flex items-start space-x-6">
                    <div className="p-4 bg-white rounded-2xl text-indigo-600 shadow-sm">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-slate-900 font-bold mb-1">HQ Address</h3>
                      <p className="text-slate-500 text-sm leading-relaxed">{COMPANY_DETAILS.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-6">
                    <div className="p-4 bg-white rounded-2xl text-indigo-600 shadow-sm">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-slate-900 font-bold mb-1">Direct Line</h3>
                      <p className="text-slate-500 text-sm">{COMPANY_DETAILS.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-6">
                    <div className="p-4 bg-white rounded-2xl text-indigo-600 shadow-sm">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-slate-900 font-bold mb-1">Inquiries</h3>
                      <p className="text-slate-500 text-sm">{COMPANY_DETAILS.email}</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="slide-left" className="delay-100">
              <div className="p-10 bg-indigo-600 rounded-[3rem] text-white shadow-2xl shadow-indigo-100">
                <div className="flex items-center space-x-4 mb-6">
                   <div className="p-2 bg-white/20 rounded-full">
                     <MessageSquare className="w-5 h-5" />
                   </div>
                   <h3 className="text-xl font-bold font-display">Client Support</h3>
                </div>
                <p className="text-indigo-100 mb-8">Existing clients can access priority support 24/7 through our dedicated portal.</p>
                <button className="flex items-center space-x-2 text-white font-black text-xs uppercase tracking-widest hover:translate-x-2 transition-transform">
                  <span>Open Ticket</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </ScrollReveal>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <ScrollReveal variant="slide-right">
              <div className="p-12 md:p-16 bg-white border border-slate-100 rounded-[4rem] shadow-2xl shadow-slate-100">
                {submitted ? (
                  <div className="text-center py-20">
                    <div className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-10 animate-bounce">
                      <Send className="w-10 h-10" />
                    </div>
                    <h2 className="text-4xl font-black text-slate-900 mb-6 font-display">Sent successfully!</h2>
                    <p className="text-slate-500 text-lg">We've received your inquiry. One of our strategy experts will respond within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Full Name</label>
                        <input
                          type="text"
                          required
                          className="w-full bg-slate-50 border-b-2 border-slate-100 px-0 py-4 text-slate-900 focus:outline-none focus:border-indigo-600 transition-all bg-transparent"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Email Address</label>
                        <input
                          type="email"
                          required
                          className="w-full bg-slate-50 border-b-2 border-slate-100 px-0 py-4 text-slate-900 focus:outline-none focus:border-indigo-600 transition-all bg-transparent"
                          placeholder="hello@domain.com"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Subject</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-slate-50 border-b-2 border-slate-100 px-0 py-4 text-slate-900 focus:outline-none focus:border-indigo-600 transition-all bg-transparent"
                        placeholder="What's this about?"
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Your Message</label>
                      <textarea
                        required
                        rows={4}
                        className="w-full bg-slate-50 border-b-2 border-slate-100 px-0 py-4 text-slate-900 focus:outline-none focus:border-indigo-600 transition-all bg-transparent resize-none"
                        placeholder="Tell us about your project..."
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      className="group w-full bg-slate-900 hover:bg-indigo-600 text-white font-black text-lg py-6 rounded-full transition-all shadow-2xl flex items-center justify-center space-x-3"
                    >
                      <span>Send Inquiry</span>
                      <Send className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

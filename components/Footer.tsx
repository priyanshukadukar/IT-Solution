
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ShieldAlert, Instagram, Twitter, Linkedin } from 'lucide-react';
import { COMPANY_DETAILS, NAV_ITEMS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-slate-600 py-24 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-8">
              <ShieldAlert className="w-5 h-5 text-indigo-600" />
              <span className="text-xl font-bold text-slate-900 tracking-tight font-display">
                {COMPANY_DETAILS.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-8 max-w-xs">
              Architecting the next generation of digital tools. Modern solutions for forward-thinking enterprises.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-50 rounded-full hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-50 rounded-full hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-50 rounded-full hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-slate-900 font-bold mb-8 uppercase text-xs tracking-widest">Navigation</h3>
            <ul className="space-y-4 text-sm font-medium">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-indigo-600 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h3 className="text-slate-900 font-bold mb-8 uppercase text-xs tracking-widest">Connect</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span className="text-sm leading-relaxed">{COMPANY_DETAILS.address}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span className="text-sm">{COMPANY_DETAILS.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span className="text-sm">{COMPANY_DETAILS.email}</span>
                </div>
              </div>
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                <p className="text-xs font-bold text-slate-900 mb-2">Subscribe to News</p>
                <div className="flex">
                  <input 
                    type="text" 
                    placeholder="Email" 
                    className="bg-white border border-slate-200 rounded-l-xl px-3 py-2 text-xs w-full focus:outline-none focus:ring-1 focus:ring-indigo-500" 
                  />
                  <button className="bg-slate-900 text-white rounded-r-xl px-4 py-2 text-xs font-bold">Join</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-widest text-slate-400">
          <p>&copy; {new Date().getFullYear()} {COMPANY_DETAILS.name} IT Solutions</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

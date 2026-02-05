
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { COMPANY_DETAILS } from '../constants';

const WhatsAppButton: React.FC = () => {
  // Extract digits only for the link
  const cleanNumber = COMPANY_DETAILS.phone.replace(/\D/g, '');
  const waUrl = `https://wa.me/${cleanNumber}`;

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[60] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all group flex items-center justify-center"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-8 h-8 fill-white" />
      <span className="absolute right-full mr-4 bg-white text-slate-900 px-4 py-2 rounded-xl text-sm font-bold shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-100">
        Chat with us
      </span>
    </a>
  );
};

export default WhatsAppButton;

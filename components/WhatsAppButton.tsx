
import React from 'react';
import { GUIDE_INFO } from '../constants';

const WhatsAppButton: React.FC = () => {
  const handleClick = () => {
    const message = encodeURIComponent("Hello Sunil, I'm interested in booking a tour with you!");
    window.open(`https://wa.me/${GUIDE_INFO.whatsapp.replace(/\+/g, '')}?text=${message}`, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center group"
      aria-label="Contact via WhatsApp"
    >
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.438 9.889-9.886.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.301-.15-1.779-.878-2.053-.978-.275-.099-.475-.15-.675.15-.2.299-.775.978-.95 1.177-.175.199-.351.224-.651.075-.3-.15-1.265-.467-2.41-1.488-.891-.795-1.492-1.776-1.667-2.075-.175-.3-.019-.461.13-.611.135-.134.3-.349.45-.524.15-.175.2-.299.3-.499.1-.2.05-.374-.025-.524-.075-.15-.675-1.623-.925-2.222-.243-.583-.491-.504-.675-.513-.174-.01-.374-.012-.574-.012s-.525.075-.799.374c-.275.3-1.05 1.026-1.05 2.5s1.075 2.895 1.225 3.1c.15.199 2.113 3.227 5.122 4.524.715.308 1.273.493 1.708.631.718.227 1.37.196 1.884.119.574-.086 1.779-.726 2.029-1.424.25-.699.25-1.298.175-1.424-.075-.126-.275-.201-.575-.351z" />
      </svg>
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap ml-0 group-hover:ml-2 font-medium">
        Chat with Sunil
      </span>
    </button>
  );
};

export default WhatsAppButton;

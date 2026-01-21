
import React from 'react';
import { TOUR_PACKAGES, GUIDE_INFO } from '../constants';

const Packages: React.FC = () => {
  const handleBookPackage = (pkgName: string) => {
    const message = encodeURIComponent(`Hi Sunil! I'm interested in the "${pkgName}" tour package. Could you provide more details?`);
    window.open(`https://wa.me/${GUIDE_INFO.whatsapp.replace(/\+/g, '')}?text=${message}`, '_blank');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 md:py-20">
      <div className="container mx-auto px-4">
        <header className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Hand-Picked Tour Packages</h1>
          <p className="text-slate-600 text-lg">
            Each itinerary is carefully designed to offer the best balance between adventure, cultural immersion, and relaxation.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-12 max-w-5xl mx-auto">
          {TOUR_PACKAGES.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-[2rem] overflow-hidden shadow-sm flex flex-col md:flex-row border border-slate-100 group hover:shadow-2xl transition-all duration-500">
              <div className="w-full md:w-2/5 h-64 md:h-auto relative overflow-hidden">
                <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-6 left-6 bg-emerald-600 text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                  {pkg.duration}
                </div>
              </div>
              
              <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900">{pkg.name}</h2>
                  <span className="text-2xl font-bold text-emerald-700">{pkg.price}</span>
                </div>
                
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {pkg.description}
                </p>

                <div className="mb-8">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Destinations Covered</h4>
                  <div className="flex flex-wrap gap-2">
                    {pkg.destinations.map(dest => (
                      <span key={dest} className="bg-slate-100 text-slate-700 px-4 py-1.5 rounded-full text-sm font-medium">
                        {dest}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-10">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">What's Included</h4>
                  <ul className="grid grid-cols-2 gap-y-2">
                    {pkg.included.map(item => (
                      <li key={item} className="flex items-center text-sm text-slate-600">
                        <svg className="w-4 h-4 text-emerald-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6 border-t border-slate-50 flex gap-4">
                  <button
                    onClick={() => handleBookPackage(pkg.name)}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-bold transition-all flex items-center justify-center shadow-lg shadow-emerald-100"
                  >
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.438 9.889-9.886.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.301-.15-1.779-.878-2.053-.978-.275-.099-.475-.15-.675.15-.2.299-.775.978-.95 1.177-.175.199-.351.224-.651.075-.3-.15-1.265-.467-2.41-1.488-.891-.795-1.492-1.776-1.667-2.075-.175-.3-.019-.461.13-.611.135-.134.3-.349.45-.524.15-.175.2-.299.3-.499.1-.2.05-.374-.025-.524-.075-.15-.675-1.623-.925-2.222-.243-.583-.491-.504-.675-.513-.174-.01-.374-.012-.574-.012s-.525.075-.799.374c-.275.3-1.05 1.026-1.05 2.5s1.075 2.895 1.225 3.1c.15.199 2.113 3.227 5.122 4.524.715.308 1.273.493 1.708.631.718.227 1.37.196 1.884.119.574-.086 1.779-.726 2.029-1.424.25-.699.25-1.298.175-1.424-.075-.126-.275-.201-.575-.351z" /></svg>
                    Book on WhatsApp
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Packages;

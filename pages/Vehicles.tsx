
import React from 'react';
import { VEHICLES } from '../constants';

const Vehicles: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12 md:py-20">
      <div className="container mx-auto px-4">
        <header className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-emerald-600 font-bold uppercase tracking-widest text-sm mb-4 block">Travel in Comfort</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Our Fleet</h1>
          <p className="text-slate-600 text-lg">
            We offer modern, air-conditioned vehicles of all sizes to ensure a comfortable journey across the island. All vehicles are regularly maintained and fully insured.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VEHICLES.map((vehicle) => (
            <div key={vehicle.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 flex flex-col">
              <div className="h-64 relative">
                <img src={vehicle.image} alt={vehicle.type} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold">{vehicle.type}</h3>
                  <div className="flex items-center text-sm font-medium opacity-90 mt-1">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    {vehicle.capacity}
                  </div>
                </div>
              </div>
              
              <div className="p-8 flex-grow">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Comfort Features</h4>
                <ul className="space-y-4">
                  {vehicle.features.map(feature => (
                    <li key={feature} className="flex items-center text-slate-600">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="p-6 pt-0">
                <div className="p-4 bg-emerald-50 rounded-2xl flex items-center">
                  <svg className="w-10 h-10 text-emerald-600 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04c-.11.536-.182 1.087-.182 1.652 0 5.011 3.593 9.38 8.441 10.435.58.126 1.18.188 1.785.188s1.205-.062 1.785-.188c4.848-1.055 8.441-5.424 8.441-10.435 0-.565-.072-1.116-.182-1.652z" />
                  </svg>
                  <p className="text-sm text-emerald-800 leading-tight">
                    Full comprehensive insurance for all passengers
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Vehicles;

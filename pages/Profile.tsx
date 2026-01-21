
import React from 'react';
import { GUIDE_INFO } from '../constants';

const Profile: React.FC = () => {
  return (
    <div className="bg-white min-h-screen py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 mb-20">
            <div className="w-full md:w-1/3">
              <div className="sticky top-24">
                <img src={GUIDE_INFO.photo} alt={GUIDE_INFO.name} className="w-full rounded-[2.5rem] shadow-2xl mb-8" />
                <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                  <h3 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Quick Contact</h3>
                  <div className="space-y-4">
                    <div className="flex items-center text-slate-600">
                      <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3 font-bold">W</span>
                      {GUIDE_INFO.whatsapp}
                    </div>
                    <div className="flex items-center text-slate-600">
                      <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3 font-bold">@</span>
                      {GUIDE_INFO.email}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-2/3">
              <span className="text-emerald-600 font-bold uppercase tracking-widest text-sm mb-4 block">National Tour Guide</span>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">{GUIDE_INFO.name}</h1>
              <div className="flex flex-wrap gap-3 mb-8">
                 <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                   {GUIDE_INFO.license}
                 </span>
                 <span className="bg-slate-100 text-slate-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                   {GUIDE_INFO.experience} Experience
                 </span>
              </div>
              
              <div className="prose prose-lg text-slate-600 max-w-none space-y-6">
                <p className="text-xl text-slate-900 font-medium leading-relaxed italic border-l-4 border-emerald-500 pl-6 py-2">
                  "I believe that a tour guide isn't just someone who shows you where to look, but someone who tells you why it matters."
                </p>
                <p>
                  My journey as a guide started over a decade ago when I realized that most tourists were only seeing the surface of my beautiful country. I wanted to create experiences that dive deeper—into our vibrant history, our complex ecosystems, and the everyday lives of the Sri Lankan people.
                </p>
                <p>
                  Whether we are trekking through the misty Knuckles Range, waiting silently for a leopard in Yala, or sampling street food in the bustling markets of Colombo, my goal is to ensure you feel like a welcomed guest, not just a visitor.
                </p>
                
                <h3 className="text-2xl font-serif font-bold text-slate-900 mt-12 mb-6">Why Book with Me?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { title: "Personalized Itineraries", desc: "No cookie-cutter tours. Every trip is tailored to your interests and pace." },
                    { title: "Safety First", desc: "Trained in first aid and safety protocols for all environments." },
                    { title: "Local Connections", desc: "Access to authentic experiences and local spots most tourists miss." },
                    { title: "Reliability", desc: "Punctual, professional, and dedicated to providing a stress-free holiday." }
                  ].map(feat => (
                    <div key={feat.title} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                      <h4 className="font-bold text-slate-900 mb-2">{feat.title}</h4>
                      <p className="text-sm leading-relaxed">{feat.desc}</p>
                    </div>
                  ))}
                </div>

                <h3 className="text-2xl font-serif font-bold text-slate-900 mt-12 mb-6">Languages Spoken</h3>
                <div className="flex gap-4">
                   {GUIDE_INFO.languages.map(lang => (
                     <div key={lang} className="flex items-center bg-white border border-slate-200 px-6 py-3 rounded-2xl shadow-sm">
                       <div className="w-3 h-3 rounded-full bg-emerald-500 mr-3"></div>
                       <span className="font-semibold text-slate-700">{lang}</span>
                     </div>
                   ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

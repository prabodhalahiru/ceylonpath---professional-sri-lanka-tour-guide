
import React from 'react';
import { GUIDE_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="bg-white min-h-screen py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="w-full lg:w-1/2">
              <span className="text-emerald-600 font-bold uppercase tracking-widest text-sm mb-4 block">Get In Touch</span>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-8">Let's Plan Your Perfect Adventure</h1>
              <p className="text-slate-600 text-lg mb-12 leading-relaxed">
                Have questions about visas, weather, or what to pack? I'm here to help. Send me a message and I'll respond as soon as I can.
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mr-6 shrink-0 shadow-sm border border-emerald-100">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">WhatsApp & Phone</h4>
                    <p className="text-slate-600">{GUIDE_INFO.whatsapp}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mr-6 shrink-0 shadow-sm border border-emerald-100">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Email Address</h4>
                    <p className="text-slate-600">{GUIDE_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mr-6 shrink-0 shadow-sm border border-emerald-100">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Office Location</h4>
                    <p className="text-slate-600">Colombo & Galle, Sri Lanka</p>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-900 rounded-[2rem] text-white">
                <h4 className="text-xl font-bold mb-4">Quick WhatsApp Chat</h4>
                <p className="text-slate-400 mb-6">Start a conversation right now. Sunil is usually online!</p>
                <button
                  onClick={() => window.open(`https://wa.me/${GUIDE_INFO.whatsapp.replace(/\+/g, '')}`, '_blank')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-8 rounded-2xl flex items-center justify-center transition-all"
                >
                  Click to Chat
                </button>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <div className="w-full h-[500px] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-slate-50 relative">
                <iframe
                  title="Sri Lanka Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4047250.320490186!2d78.46169542031248!3d7.857650422237976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2593cf65a1e9d%3A0xe1348416995332e!2sSri%20Lanka!5e0!3m2!1sen!2slk!4v1709123456789!5m2!1sen!2slk"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-xl max-w-[250px] border border-slate-100">
                   <p className="text-xs font-bold text-emerald-600 uppercase mb-1">Service Area</p>
                   <p className="text-sm text-slate-900 font-medium">Island-wide tours covering all major cities and natural parks.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

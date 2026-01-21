
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { TOUR_PACKAGES, GUIDE_INFO } from '../constants';

const Booking: React.FC = () => {
  const query = new URLSearchParams(useLocation().search);
  const selectedPackageId = query.get('package');

  const [formData, setFormData] = useState({
    packageId: selectedPackageId || '',
    startDate: '',
    persons: 2,
    days: 7,
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const pkg = TOUR_PACKAGES.find(p => p.id === formData.packageId);
    const packageName = pkg ? pkg.name : "Custom Tour";
    
    const message = `*Tour Inquiry via Website*
--------------------------
*Package:* ${packageName}
*Start Date:* ${formData.startDate}
*Persons:* ${formData.persons}
*Duration:* ${formData.days} Days
*Message:* ${formData.message || 'No additional message.'}
--------------------------`;

    const whatsappUrl = `https://wa.me/${GUIDE_INFO.whatsapp.replace(/\+/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">Book Your Dream Tour</h1>
            <p className="text-slate-600">Fill in the details below and we will get back to you immediately via WhatsApp.</p>
          </header>

          <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden flex flex-col md:flex-row border border-slate-100">
            <div className="w-full md:w-2/5 bg-emerald-600 p-10 text-white flex flex-col justify-center">
              <h2 className="text-2xl font-serif font-bold mb-6">Why book now?</h2>
              <ul className="space-y-6">
                {[
                  "No upfront booking fees",
                  "Direct communication with guide",
                  "Free itinerary customization",
                  "24/7 travel assistance"
                ].map(item => (
                  <li key={item} className="flex items-start">
                    <svg className="w-6 h-6 mr-3 text-emerald-200 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-12 p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
                <p className="text-sm font-light italic">"Sunil planned everything perfectly for us. Don't hesitate to book!" - The Thompson Family</p>
              </div>
            </div>

            <div className="w-full md:w-3/5 p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Preferred Tour</label>
                  <select
                    name="packageId"
                    value={formData.packageId}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  >
                    <option value="">Select a package...</option>
                    {TOUR_PACKAGES.map(pkg => (
                      <option key={pkg.id} value={pkg.id}>{pkg.name}</option>
                    ))}
                    <option value="custom">I want a Custom Itinerary</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Start Date</label>
                    <input
                      type="date"
                      name="startDate"
                      required
                      value={formData.startDate}
                      onChange={handleChange}
                      className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Duration (Days)</label>
                    <input
                      type="number"
                      name="days"
                      min="1"
                      value={formData.days}
                      onChange={handleChange}
                      className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number of Persons</label>
                  <input
                    type="number"
                    name="persons"
                    min="1"
                    value={formData.persons}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Extra Requirements</label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about your interests, dietary needs, or specific destinations you'd like to visit..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-emerald-100 transition-all transform active:scale-95"
                >
                  Send Inquiry on WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;

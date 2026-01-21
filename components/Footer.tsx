
import React from 'react';
import { Link } from 'react-router-dom';
import { GUIDE_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-serif font-bold text-white mb-4">CeylonPath</h2>
            <p className="mb-6 max-w-sm leading-relaxed">
              Explore the paradise island with Sunil, your professional guide for authentic Sri Lankan adventures, wildlife safaris, and cultural discoveries.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'instagram', 'tripadvisor'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-600 transition-colors">
                  <span className="capitalize text-xs">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/packages" className="hover:text-emerald-400">Tour Packages</Link></li>
              <li><Link to="/vehicles" className="hover:text-emerald-400">Our Fleet</Link></li>
              <li><Link to="/profile" className="hover:text-emerald-400">About Guide</Link></li>
              <li><Link to="/booking" className="hover:text-emerald-400">Book Now</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>{GUIDE_INFO.whatsapp}</li>
              <li>{GUIDE_INFO.email}</li>
              <li>Colombo, Sri Lanka</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CeylonPath Tours. Designed with ♥ for Sri Lanka.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

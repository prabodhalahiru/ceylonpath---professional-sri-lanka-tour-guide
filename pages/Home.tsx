
import React from 'react';
import { Link } from 'react-router-dom';
import { TOUR_PACKAGES, REVIEWS, GUIDE_INFO } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1734279135115-6d8984e08206?q=80&w=1674&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Sigiriya Rock Sri Lanka"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight">
            Explore Sri Lanka with <br />
            <span className="text-emerald-400">Professional Local Expertise</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-slate-100 font-light">
            Discover hidden waterfalls, ancient ruins, and golden beaches through the eyes of a native.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/packages"
              className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold transition-all shadow-xl shadow-emerald-900/20"
            >
              View Tour Packages
            </Link>
            <Link
              to="/booking"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full font-bold transition-all"
            >
              Inquire Now
            </Link>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Guide Intro Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-emerald-100 rounded-2xl z-0"></div>
              <img
                src={GUIDE_INFO.photo}
                alt={GUIDE_INFO.name}
                className="relative z-10 w-full rounded-2xl shadow-2xl object-cover h-[450px]"
              />
              <div className="absolute -bottom-6 -right-6 bg-emerald-600 text-white p-6 rounded-2xl z-20 shadow-xl">
                <p className="text-3xl font-bold">{GUIDE_INFO.experience}</p>
                <p className="text-sm uppercase tracking-widest font-medium opacity-80">Experience</p>
              </div>
            </div>
            
            <div className="w-full md:w-1/2">
              <span className="text-emerald-600 font-bold uppercase tracking-widest text-sm mb-4 block">Meet Your Guide</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-slate-900">Ayubowan! I am {GUIDE_INFO.name}.</h2>
              <p className="text-slate-600 leading-relaxed mb-8 text-lg">
                {GUIDE_INFO.bio}
              </p>
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div>
                  <h4 className="font-bold text-slate-900 mb-2">Languages</h4>
                  <p className="text-slate-600">{GUIDE_INFO.languages.join(", ")}</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-2">License</h4>
                  <p className="text-slate-600">SLTDA Certified</p>
                </div>
              </div>
              <Link to="/profile" className="text-emerald-600 font-bold flex items-center group">
                Full Professional Profile 
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-emerald-600 font-bold uppercase tracking-widest text-sm mb-4 block">Explore Our Tours</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">Featured Tour Packages</h2>
            </div>
            <Link to="/packages" className="hidden md:block text-emerald-600 font-bold border-b-2 border-emerald-600 pb-1">View All Tours</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TOUR_PACKAGES.map((pkg) => (
              <div key={pkg.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
                <div className="h-64 relative overflow-hidden">
                  <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full font-bold text-slate-900 shadow-sm text-sm">
                    {pkg.duration}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-3 text-slate-900">{pkg.name}</h3>
                  <p className="text-slate-500 mb-6 text-sm line-clamp-2">{pkg.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-700 font-bold">{pkg.price}</span>
                    <Link
                      to={`/booking?package=${pkg.id}`}
                      className="bg-emerald-600 text-white px-5 py-2 rounded-xl text-sm font-bold shadow-lg shadow-emerald-200"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 md:hidden">
             <Link to="/packages" className="w-full bg-white text-center block py-4 rounded-2xl text-emerald-600 font-bold border-2 border-emerald-600">View All Tours</Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <span className="text-emerald-600 font-bold uppercase tracking-widest text-sm mb-4 block">Happy Travelers</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-slate-900">Recent Guest Reviews</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-slate-50 p-8 rounded-3xl text-left border border-slate-100">
                <div className="flex text-amber-400 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-600 italic mb-6">"{review.comment}"</p>
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-slate-900">{review.name}</h4>
                    <p className="text-xs text-slate-500">{review.country}</p>
                  </div>
                  <span className="text-xs text-slate-400 font-medium">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

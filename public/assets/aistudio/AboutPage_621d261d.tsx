import React from 'react';
import { StorageService } from '../services/storage';
import { Compass, Users, HeartHandshake, Award, ShieldCheck, ArrowRight } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (view: string, params?: any) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const content = StorageService.getWebsiteContent();
  const team = StorageService.getTeam();

  return (
    <div className="bg-white min-h-screen">
      {/* Editorial Page Banner */}
      <section className="page-banner-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold text-slate-400 mb-3 flex items-center gap-2">
            <button type="button" onClick={() => onNavigate('home')} className="hover:text-white transition cursor-pointer">
              Home
            </button>
            <span>/</span>
            <span className="text-slate-200">About Us</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-3 font-display tracking-tight">
            About Wanderly Travel Co.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
            Curating authentic, world-class travel adventures across Bangladesh and around the globe with dedicated on-ground field coordination.
          </p>
        </div>
      </section>

      {/* Story & Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-5 rounded-3xl overflow-hidden shadow-md h-96 sm:h-[460px] bg-slate-900">
            <img
              src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80"
              alt="About Wanderly Travel Co."
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-widest block">
              Our Heritage & Vision
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display tracking-tight leading-tight">
              A commitment to discovery & elevated hospitality in Bangladesh.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {content.aboutStory}
            </p>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Whether you are watching the sun set over the coral reefs of Saint Martin, waking up above the sea of clouds in Sajek Valley, exploring the verdant tea slopes of Sreemangal, or embarking with your family to Dubai and Switzerland, Wanderly provides end-to-end peace of mind with transparent rates in Bangladeshi Taka (BDT).
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('packages')}
                className="bg-slate-950 hover:bg-blue-600 text-white font-bold text-xs px-6 py-3 rounded-xl transition cursor-pointer inline-flex items-center gap-2"
              >
                <span>Browse Signature Itineraries</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Travel Statistics */}
        <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-14 mb-28 shadow-xl border border-slate-900">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-300 font-display">12,400+</div>
              <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Travelers Guided</p>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-display">25+</div>
              <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Destinations</p>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-display">99.4%</div>
              <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Satisfaction Rate</p>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-blue-400 font-display">24/7</div>
              <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Dhaka Support Desk</p>
            </div>
          </div>
        </div>

        {/* Leadership & Guides Showcase */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-widest block mb-1">
              Field Experts & Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display tracking-tight">
              Meet our team
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Our travel specialists bring decades of ground expertise across Bangladesh's coastal, hill, and mangrove ecosystems.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m) => (
              <div
                key={m.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="h-64 overflow-hidden bg-slate-100">
                  <img
                    src={m.photo}
                    alt={m.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-5 text-center">
                  <h3 className="font-bold text-base text-slate-950 font-display">{m.name}</h3>
                  <p className="text-xs font-semibold text-blue-600 mt-0.5">{m.designation}</p>
                  <p className="text-[11px] text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                    {m.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>
    </div>
  );
};

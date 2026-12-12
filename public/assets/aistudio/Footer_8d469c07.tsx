import React, { useState } from 'react';
import { StorageService } from '../services/storage';
import { Compass, Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string, params?: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const res = StorageService.subscribe(email);
    if (res.success) {
      setFeedback({ type: 'success', text: res.message });
      setEmail('');
    } else {
      setFeedback({ type: 'error', text: res.message });
    }
    setTimeout(() => setFeedback(null), 6000);
  };

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter Card */}
        <div className="bg-gradient-to-r from-blue-900/60 to-indigo-900/60 rounded-3xl p-8 sm:p-10 mb-16 border border-blue-500/20 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7">
              <span className="text-amber-400 font-bold text-xs uppercase tracking-wider">Stay In The Loop</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 mb-2">
                Get Exclusive Bangladesh & Global Holiday Deals
              </h3>
              <p className="text-slate-300 text-sm max-w-xl">
                Subscribe for early-bird discounts on Cox's Bazar, Sajek, Saint Martin, and seasonal international getaways. No spam, ever.
              </p>
            </div>

            <div className="lg:col-span-5">
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white/15 grow transition"
                  required
                />
                <button
                  type="submit"
                  className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm px-6 py-3 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-400/20 shrink-0"
                >
                  <span>Subscribe</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>

              {feedback && (
                <div
                  className={`mt-3 text-xs flex items-center gap-2 px-3 py-2 rounded-lg ${
                    feedback.type === 'success'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4 Columns Footer Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14 text-sm">
          
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-white">Wanderly <span className="text-blue-400 font-light">Travel Co.</span></span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6 max-w-sm text-xs sm:text-sm">
              Registered Tour Operator in Dhaka, Bangladesh. Curating authentic travel experiences, verified local guides, and transparent pricing in Bangladeshi Taka (BDT ৳).
            </p>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Sat - Thu, 9 AM - 8 PM</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4 text-xs uppercase tracking-wider">Explore Tours</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button type="button" onClick={() => onNavigate('packages')} className="hover:text-amber-400 transition cursor-pointer">
                  All Tour Packages
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('destinations')} className="hover:text-amber-400 transition cursor-pointer">
                  Destinations Catalog
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('packages', { category: 'Beach' })} className="hover:text-amber-400 transition cursor-pointer">
                  Coastal & Beach Tours
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('packages', { category: 'Mountain' })} className="hover:text-amber-400 transition cursor-pointer">
                  Hill Tracts & Sajek
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('enquiry')} className="hover:text-amber-400 transition cursor-pointer">
                  Custom Tour Enquiry
                </button>
              </li>
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h4 className="font-bold text-white mb-4 text-xs uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="hover:text-amber-400 transition cursor-pointer">
                  About Wanderly
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('testimonials')} className="hover:text-amber-400 transition cursor-pointer">
                  Traveler Reviews
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className="hover:text-amber-400 transition cursor-pointer">
                  Contact Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('terms')} className="hover:text-amber-400 transition cursor-pointer">
                  Terms & Cancellation
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('my-bookings')} className="hover:text-amber-400 transition cursor-pointer">
                  Track My Booking
                </button>
              </li>
            </ul>
          </div>

          {/* Dhaka Headquarters */}
          <div>
            <h4 className="font-bold text-white mb-4 text-xs uppercase tracking-wider">Dhaka Office</h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>Gulshan Tower, Level 7, Gulshan-1 Circle, Dhaka 1212</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:+8801700000000" className="hover:text-white transition">
                  +880 1700 000000
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="mailto:hello@wanderly.com.bd" className="hover:text-white transition">
                  hello@wanderly.com.bd
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} Wanderly Travel Co. All rights reserved. Registered in Bangladesh.
          </div>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => onNavigate('terms')} className="hover:text-slate-300 cursor-pointer">
              Cancellation Policy
            </button>
            <button type="button" onClick={() => onNavigate('terms')} className="hover:text-slate-300 cursor-pointer">
              Privacy Statement
            </button>
            <button type="button" onClick={() => onNavigate('admin')} className="text-purple-400 hover:text-purple-300 font-semibold cursor-pointer">
              Admin Portal
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

import React, { useState } from 'react';
import { StorageService } from '../services/storage';
import { Send, CheckCircle2, AlertCircle, HelpCircle, ShieldCheck, MapPin, Calendar, Users } from 'lucide-react';

interface EnquiryPageProps {
  onNavigate: (view: string, params?: any) => void;
  defaultDestination?: string;
}

export const EnquiryPage: React.FC<EnquiryPageProps> = ({ onNavigate, defaultDestination }) => {
  const packages = StorageService.getPackages().filter(p => p.published);
  
  const [packageId, setPackageId] = useState(packages.length > 0 ? packages[0].id : '');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [travelers, setTravelers] = useState(2);
  const [preferredDate, setPreferredDate] = useState('');
  const [note, setNote] = useState(defaultDestination ? `Interested in customized trip to: ${defaultDestination}` : '');
  
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const res = StorageService.createEnquiry({
      packageId,
      customerName: name,
      email,
      phone,
      numberOfTravelers: travelers,
      preferredDate,
      note
    });

    if (res.success) {
      setSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setNote('');
    } else {
      setError(res.error || 'Failed to submit enquiry.');
    }
  };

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
            <span className="text-slate-200">Custom Trip Enquiry</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-2 font-display tracking-tight">
            Custom Travel Enquiry
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
            Planning a custom family vacation or corporate retreat? Share your vision and our travel planners will construct a bespoke itinerary.
          </p>
        </div>
      </section>

      {/* Main Form Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl p-7 sm:p-12 border border-slate-200/80 shadow-xs">
          
          <div className="mb-8 pb-6 border-b border-slate-100">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-widest block mb-1">
              Bespoke Itinerary Planning
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 font-display">
              Tell us about your dream trip
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Our travel design team in Dhaka responds within 24 hours with custom options and transparent BDT pricing.
            </p>
          </div>

          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl p-10 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-2xl font-bold font-display">Enquiry Received</h3>
              <p className="text-xs sm:text-sm text-emerald-700 max-w-md mx-auto leading-relaxed">
                Thank you! Our senior travel coordinator will review your dates, guest count, and preferences, and send a customized quote.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                  Package of Interest (Optional reference)
                </label>
                <select
                  value={packageId}
                  onChange={(e) => setPackageId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold focus:ring-2 focus:ring-blue-600 focus:outline-none bg-white cursor-pointer"
                >
                  {packages.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.destinationName}) — ৳{p.currentPrice.toLocaleString('en-US')}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tanvir Ahmed"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    Contact Phone *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 1712 345678"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    Travelers Count
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={travelers}
                    onChange={(e) => setTravelers(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                  Target Travel Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none cursor-pointer"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                  Trip Preferences & Notes
                </label>
                <textarea
                  rows={4}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Tell us about your group, preferred hotels, transport preferences, meal plans..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              {error && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3 rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-slate-950 hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl transition-colors shadow-xs text-xs cursor-pointer flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Custom Itinerary Request</span>
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-500 pt-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Zero obligation · Free consultation with Dhaka travel planner</span>
              </div>
            </form>
          )}

        </div>
      </section>
    </div>
  );
};

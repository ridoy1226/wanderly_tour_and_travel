import React, { useState } from 'react';
import { StorageService } from '../services/storage';
import { TourPackage } from '../types';
import {
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  Calendar,
  Users,
  Send,
  ArrowRight,
  ShieldCheck,
  Check,
  Sparkles,
  PhoneCall
} from 'lucide-react';

interface PackageDetailsPageProps {
  packageId: string;
  onNavigate: (view: string, params?: any) => void;
}

export const PackageDetailsPage: React.FC<PackageDetailsPageProps> = ({ packageId, onNavigate }) => {
  const pkg = StorageService.getPackageById(packageId);

  // Enquiry form state
  const [enqName, setEnqName] = useState('');
  const [enqPhone, setEnqPhone] = useState('');
  const [enqEmail, setEnqEmail] = useState('');
  const [enqTravelers, setEnqTravelers] = useState(2);
  const [enqDate, setEnqDate] = useState('');
  const [enqNote, setEnqNote] = useState('');
  const [enqSuccess, setEnqSuccess] = useState(false);
  const [enqError, setEnqError] = useState<string | null>(null);

  if (!pkg) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Package Not Found</h2>
        <p className="text-slate-500 text-sm mt-2 mb-6">The tour package you are requesting is currently unavailable.</p>
        <button
          type="button"
          onClick={() => onNavigate('packages')}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm cursor-pointer"
        >
          Browse All Tour Packages
        </button>
      </div>
    );
  }

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnqError(null);

    const res = StorageService.createEnquiry({
      packageId: pkg.id,
      customerName: enqName,
      phone: enqPhone,
      email: enqEmail,
      numberOfTravelers: enqTravelers,
      preferredDate: enqDate || undefined,
      note: enqNote || undefined,
    });

    if (res.success) {
      setEnqSuccess(true);
      setEnqName('');
      setEnqPhone('');
      setEnqEmail('');
      setEnqNote('');
    } else {
      setEnqError(res.error || 'Failed to submit enquiry.');
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Editorial Header */}
      <section className="page-banner-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold text-slate-400 mb-3 flex items-center gap-2">
            <button type="button" onClick={() => onNavigate('home')} className="hover:text-white transition cursor-pointer">
              Home
            </button>
            <span>/</span>
            <button type="button" onClick={() => onNavigate('packages')} className="hover:text-white transition cursor-pointer">
              Tour Packages
            </button>
            <span>/</span>
            <span className="text-slate-200 truncate">{pkg.name}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-3 font-display tracking-tight text-balance max-w-4xl">
            {pkg.name}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-slate-300 text-xs sm:text-sm">
            <span className="flex items-center gap-1.5 font-medium text-amber-300">
              <MapPin className="w-4 h-4 text-amber-300" />
              <span>{pkg.destinationName}</span>
            </span>
            <span>·</span>
            <span>{pkg.category}</span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{pkg.durationDays} Days / {pkg.durationNights} Nights</span>
            </span>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Details & Itinerary */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Featured Image */}
            <div className="rounded-3xl overflow-hidden shadow-md h-96 sm:h-[460px] relative bg-slate-900">
              <img
                src={pkg.mainImage}
                alt={pkg.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-slate-950/80 backdrop-blur-md text-white font-bold text-xs px-3 py-1.5 rounded-lg shadow-sm">
                  {pkg.durationDays} Days / {pkg.durationNights} Nights
                </span>
                <span className="bg-blue-600 text-white font-bold text-xs px-3 py-1.5 rounded-lg shadow-sm">
                  {pkg.category}
                </span>
                {pkg.discountPercentage && pkg.discountPercentage > 0 && (
                  <span className="bg-amber-400 text-slate-950 font-extrabold text-xs px-3 py-1.5 rounded-lg shadow-sm">
                    {pkg.discountPercentage}% OFF
                  </span>
                )}
              </div>
            </div>

            {/* Pricing Card */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wider block mb-1">
                  All-Inclusive Rate Per Adult
                </span>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display">
                    ৳{pkg.currentPrice.toLocaleString('en-US')}
                  </span>
                  {pkg.originalPrice > pkg.currentPrice && (
                    <span className="text-base text-slate-400 line-through">
                      ৳{pkg.originalPrice.toLocaleString('en-US')}
                    </span>
                  )}
                  <span className="text-xs text-slate-500 font-medium">BDT / Person (No Hidden Fees)</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
                  ✓ {pkg.availableSeats} Seats Available
                </span>
              </div>
            </div>

            {/* Inclusions Checklist */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
              <h3 className="text-xl font-bold text-slate-950 mb-5 flex items-center gap-2 font-display">
                <Check className="w-5 h-5 text-emerald-600" />
                <span>Included Amenities & Arrangements</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {pkg.inclusions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Package Overview */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
              <h3 className="text-xl font-bold text-slate-950 mb-4 font-display">
                Package Itinerary & Overview
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {pkg.description}
              </p>
            </div>

            {/* Exclusions */}
            {pkg.exclusions && pkg.exclusions.length > 0 && (
              <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200/80">
                <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2 font-display">
                  <XCircle className="w-4 h-4 text-slate-400" />
                  <span>Not Included</span>
                </h3>
                <ul className="space-y-2">
                  {pkg.exclusions.map((exc, idx) => (
                    <li key={idx} className="text-xs text-slate-600 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Ready to Book Action Strip */}
            <div className="bg-slate-950 text-white rounded-2xl p-8 flex flex-col sm:flex-row justify-between items-center gap-6 shadow-md">
              <div>
                <h4 className="text-xl sm:text-2xl font-bold font-display text-white">
                  Ready to book this journey?
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm mt-1">
                  Instant reservation request with BDT breakdown. No credit card required upfront.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('booking', { packageId: pkg.id })}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-xl transition shadow-md shadow-blue-500/20 cursor-pointer shrink-0 text-sm"
              >
                Book This Tour Now
              </button>
            </div>

          </div>

          {/* Right Column: Sticky Enquiry Form */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
              <div className="mb-6">
                <span className="text-blue-600 font-bold text-xs uppercase tracking-wider block mb-1">
                  Need Custom Adjustments?
                </span>
                <h3 className="text-xl font-bold text-slate-950 font-display">
                  Enquire About This Tour
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Have questions about hotel upgrades or custom dates? Send our team a note.
                </p>
              </div>

              {enqSuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-6 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="font-bold text-base font-display">Enquiry Dispatched</h4>
                  <p className="text-xs text-emerald-700">
                    Our Dhaka travel desk will contact you via phone or WhatsApp within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={enqName}
                      onChange={(e) => setEnqName(e.target.value)}
                      placeholder="e.g. Tanvir Ahmed"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      value={enqPhone}
                      onChange={(e) => setEnqPhone(e.target.value)}
                      placeholder="+880 1700 000000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={enqEmail}
                      onChange={(e) => setEnqEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                        Travelers *
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="50"
                        value={enqTravelers}
                        onChange={(e) => setEnqTravelers(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                        Target Date
                      </label>
                      <input
                        type="date"
                        value={enqDate}
                        onChange={(e) => setEnqDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                      Special Requests / Notes
                    </label>
                    <textarea
                      rows={3}
                      value={enqNote}
                      onChange={(e) => setEnqNote(e.target.value)}
                      placeholder="e.g. Sea-facing room, vegetarian food, airport pickup..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>

                  {enqError && (
                    <p className="text-xs text-rose-600 font-semibold">{enqError}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-slate-950 hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl transition-colors text-xs cursor-pointer flex items-center justify-center gap-2 shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Tour Enquiry</span>
                  </button>
                </form>
              )}

              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3 text-xs text-slate-500">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Direct Dhaka Hotline</p>
                  <p className="text-[11px] text-slate-500">+880 1711-000000</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

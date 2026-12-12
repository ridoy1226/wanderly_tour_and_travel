import React, { useState, useEffect } from 'react';
import { StorageService } from '../services/storage';
import { useAuth } from '../context/AuthContext';
import { TourPackage, Booking } from '../types';
import {
  Calendar,
  Users,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  AlertCircle,
  Copy,
  ArrowRight,
  Info,
  Sparkles,
  Phone
} from 'lucide-react';

interface BookingPageProps {
  initialPackageId?: string;
  onNavigate: (view: string, params?: any) => void;
}

export const BookingPage: React.FC<BookingPageProps> = ({ initialPackageId, onNavigate }) => {
  const { currentUser } = useAuth();
  const packages = StorageService.getPackages().filter(p => p.published);
  
  const [selectedPkgId, setSelectedPkgId] = useState<string>(
    initialPackageId || (packages.length > 0 ? packages[0].id : '')
  );

  const selectedPkg = packages.find(p => p.id === selectedPkgId) || packages[0];

  // Passenger form fields
  const [name, setName] = useState(currentUser?.fullName || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [travelDate, setTravelDate] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [notes, setNotes] = useState('');
  
  const [error, setError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (initialPackageId) {
      setSelectedPkgId(initialPackageId);
    }
  }, [initialPackageId]);

  // Live calculation: Child is 30% OFF (0.7x)
  const unitPrice = selectedPkg?.currentPrice || 0;
  const adultsTotal = adults * unitPrice;
  const childrenTotal = Math.round(children * (unitPrice * 0.7));
  const estimatedTotal = adultsTotal + childrenTotal;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!selectedPkg) {
      setError('Please select a valid tour package.');
      return;
    }

    if (!travelDate) {
      setError('Please select your preferred travel date.');
      return;
    }

    const res = StorageService.createBooking({
      packageId: selectedPkg.id,
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      travelDate,
      numberOfAdults: adults,
      numberOfChildren: children,
      specialRequests: notes,
      userId: currentUser?.userId
    });

    if (res.success && res.booking) {
      setConfirmedBooking(res.booking);
    } else {
      setError(res.error || 'Failed to register booking request.');
    }
  };

  const copyRefCode = () => {
    if (confirmedBooking?.bookingReference) {
      navigator.clipboard.writeText(confirmedBooking.bookingReference);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Editorial Page Header */}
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
            <span className="text-slate-200">Reservation</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-2 font-display tracking-tight">
            Reserve Your Journey
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
            Instant booking request with transparent BDT calculations. No payment card required upfront.
          </p>
        </div>
      </section>

      {/* Main Booking Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Passenger & Trip Details Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 border border-slate-200/80 shadow-xs">
            <div className="mb-8">
              <span className="text-blue-600 font-bold text-xs uppercase tracking-widest block mb-1">
                Traveler Details
              </span>
              <h2 className="text-2xl font-bold text-slate-950 font-display">
                Passenger & Itinerary Information
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Package Selector */}
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                  Select Package to Book *
                </label>
                <select
                  value={selectedPkgId}
                  onChange={(e) => setSelectedPkgId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold focus:ring-2 focus:ring-blue-600 focus:outline-none bg-white cursor-pointer"
                  required
                >
                  {packages.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — ৳{p.currentPrice.toLocaleString('en-US')} BDT ({p.durationDays}D/{p.durationNights}N)
                    </option>
                  ))}
                </select>
              </div>

              {/* Passenger Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    Lead Traveler Name *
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
                    Mobile Phone *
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

              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                  Confirmation Email Address *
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    Departure Date *
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none cursor-pointer"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    Adults (12+ Yrs) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    Children (3-11 Yrs)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={children}
                    onChange={(e) => setChildren(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                  Special Requests / Accommodation Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. King-size sea view bed, ground floor cottage, vegetarian lunch..."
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
                className="w-full bg-slate-950 hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition-colors shadow-sm text-sm cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Submit Reservation Request</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-500 pt-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Zero upfront charge · Verified by Dhaka desk within 12 hours</span>
              </div>
            </form>
          </div>

          {/* Right Column: Pricing Breakdown & Summary */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-950 font-display">
                  Reservation Summary
                </h3>
                <span className="text-xs text-slate-400 font-medium">Review your pricing and itinerary</span>
              </div>

              {selectedPkg && (
                <>
                  <div className="flex gap-4 items-center">
                    <img
                      src={selectedPkg.mainImage}
                      alt={selectedPkg.name}
                      className="w-20 h-20 rounded-xl object-cover shrink-0 shadow-xs"
                    />
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm line-clamp-2 font-display">
                        {selectedPkg.name}
                      </h4>
                      <p className="text-xs text-blue-600 font-semibold mt-0.5">
                        {selectedPkg.destinationName}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {selectedPkg.durationDays} Days / {selectedPkg.durationNights} Nights
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-slate-100 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Rate per Adult:</span>
                      <span className="font-bold text-slate-900 font-display">৳{unitPrice.toLocaleString('en-US')}</span>
                    </div>

                    <div className="flex justify-between text-slate-600">
                      <span>Adults ({adults}):</span>
                      <span className="font-semibold text-slate-900 font-display">৳{adultsTotal.toLocaleString('en-US')}</span>
                    </div>

                    {children > 0 && (
                      <div className="flex justify-between text-slate-600">
                        <span>Children ({children} @ 30% Off):</span>
                        <span className="font-semibold text-emerald-600 font-display">৳{childrenTotal.toLocaleString('en-US')}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-slate-600">
                      <span>Currency:</span>
                      <span className="font-bold text-slate-900">BDT (৳)</span>
                    </div>

                    <div className="flex justify-between text-slate-600">
                      <span>Payment Options:</span>
                      <span className="font-semibold text-blue-600">bKash / Bank / Office Desk</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t-2 border-dashed border-slate-200 flex items-baseline justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Estimated Total</span>
                      <span className="text-[10px] text-slate-400">Includes all listed amenities & taxes</span>
                    </div>
                    <span className="text-3xl font-extrabold text-slate-950 font-display">
                      ৳{estimatedTotal.toLocaleString('en-US')}
                    </span>
                  </div>
                </>
              )}

              <div className="pt-4 border-t border-slate-100 space-y-2 text-[11px] text-slate-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Guaranteed seat availability verification</span>
                </div>
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>Free cancellation up to 7 days prior to departure</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Booking Confirmation Receipt Modal */}
      {confirmedBooking && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block mb-1">
              Reservation Submitted
            </span>
            <h3 className="text-2xl font-extrabold text-slate-950 font-display mb-2">
              Booking Request Received!
            </h3>
            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              Your reservation reference has been generated. Our tour desk will verify hotel allotment and send confirmation via SMS and WhatsApp.
            </p>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 mb-6 flex items-center justify-between">
              <div className="text-left">
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Booking Reference</div>
                <div className="text-lg font-extrabold text-blue-600 tracking-wider">
                  {confirmedBooking.bookingReference}
                </div>
              </div>
              <button
                type="button"
                onClick={copyRefCode}
                className="bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-200 flex items-center gap-1.5 transition cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
              </button>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => onNavigate('my-bookings')}
                className="flex-1 bg-slate-950 hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition text-xs cursor-pointer"
              >
                Track in My Bookings
              </button>
              <button
                type="button"
                onClick={() => { setConfirmedBooking(null); onNavigate('home'); }}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl transition text-xs cursor-pointer"
              >
                Return to Home
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

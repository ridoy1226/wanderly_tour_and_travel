import React, { useState, useEffect } from 'react';
import { StorageService } from '../services/storage';
import { useAuth } from '../context/AuthContext';
import { Booking, TravelMode } from '../types';
import { TravelModeSelector } from '../components/TravelModeSelector';
import {
  getTransportOption,
  getPackageAvailableSeats,
  getPackageTourGuide,
  getPackageHotel,
} from '../utils/pricing';
import {
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  Copy,
  ArrowRight,
  Info,
  Bus,
  TrainFront,
  Plane,
  UserCheck,
  PhoneCall,
  Building2
} from 'lucide-react';

interface BookingPageProps {
  initialPackageId?: string;
  initialTransportMode?: TravelMode;
  onNavigate: (view: string, params?: any) => void;
}

export const BookingPage: React.FC<BookingPageProps> = ({
  initialPackageId,
  initialTransportMode,
  onNavigate,
}) => {
  const { currentUser, loginWithGoogle } = useAuth();
  const packages = StorageService.getPackages().filter(p => p.published);
  
  const [selectedPkgId, setSelectedPkgId] = useState<string>(
    initialPackageId || (packages.length > 0 ? packages[0].id : '')
  );
  const [transportMode, setTransportMode] = useState<TravelMode>(initialTransportMode || 'bus');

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
  const [authLoading, setAuthLoading] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (initialPackageId) {
      setSelectedPkgId(initialPackageId);
    }
    if (initialTransportMode) {
      setTransportMode(initialTransportMode);
    }
  }, [initialPackageId, initialTransportMode]);

  useEffect(() => {
    if (currentUser) {
      setName((prev) => prev || currentUser.fullName || '');
      setEmail((prev) => prev || currentUser.email || '');
      setPhone((prev) => prev || currentUser.phone || '');
    }
  }, [currentUser]);

  const handleGoogleSignInForBooking = async () => {
    setError(null);
    setAuthLoading(true);
    const res = await loginWithGoogle('customer');
    setAuthLoading(false);
    if (!res.success && res.error) {
      setError(res.error);
    }
  };

  // Live calculation based on selected travel mode (Child is 30% OFF / 0.7x)
  const activeOption = selectedPkg ? getTransportOption(selectedPkg, transportMode) : null;
  const activeGuide = selectedPkg ? getPackageTourGuide(selectedPkg, transportMode) : null;
  const activeHotel = selectedPkg ? getPackageHotel(selectedPkg, transportMode) : null;
  const activeSeats = selectedPkg ? getPackageAvailableSeats(selectedPkg, transportMode) : 0;
  const totalTravelers = adults + children;
  const unitPrice = activeOption?.price || selectedPkg?.currentPrice || 0;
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
      transportMode,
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
                  {packages.map((p) => {
                    const optPrice = getTransportOption(p, transportMode).price;
                    return (
                      <option key={p.id} value={p.id}>
                        {p.name} — ৳{optPrice.toLocaleString('en-US')} BDT ({p.durationDays}D/{p.durationNights}N)
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* Dynamic Travel Mode Selector (By Bus / By Train / By Air) */}
              {selectedPkg && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      How Would You Like to Travel? *
                    </label>
                    <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                      Price updates instantly
                    </span>
                  </div>
                  <TravelModeSelector
                    pkg={selectedPkg}
                    selectedMode={transportMode}
                    onChange={setTransportMode}
                    variant="detailed"
                  />
                </div>
              )}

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

              {!currentUser ? (
                <div className="bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-2xl p-4 space-y-3">
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    Sign in with your Google account so your reservation is securely saved to your traveler profile.
                  </p>
                  <button
                    type="button"
                    onClick={handleGoogleSignInForBooking}
                    disabled={authLoading}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-3.5 rounded-xl transition-colors shadow-sm text-sm cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>{authLoading ? 'Connecting to Google...' : 'Continue with Google to Complete Reservation'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="submit"
                  className="w-full bg-slate-950 hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition-colors shadow-sm text-sm cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Submit Reservation Request</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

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
                    <div className="flex justify-between items-center text-slate-600">
                      <span>Travel Mode:</span>
                      <span className="inline-flex items-center gap-1.5 font-bold text-blue-600 bg-blue-50 dark:bg-blue-950/50 px-2.5 py-1 rounded-lg">
                        {transportMode === 'bus' && <Bus className="w-3.5 h-3.5" />}
                        {transportMode === 'train' && <TrainFront className="w-3.5 h-3.5" />}
                        {transportMode === 'air' && <Plane className="w-3.5 h-3.5" />}
                        <span>{activeOption?.label || 'By Bus'}</span>
                      </span>
                    </div>

                    {activeOption?.note && (
                      <div className="text-[11px] text-slate-500 bg-slate-50 dark:bg-slate-800/60 px-3 py-2 rounded-lg border border-slate-200/60 dark:border-slate-700/60">
                        {activeOption.note}
                      </div>
                    )}

                    {activeGuide && (
                      <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-3 flex items-center gap-3">
                        <img
                          src={activeGuide.photo}
                          alt={activeGuide.name}
                          className="w-11 h-11 rounded-full object-cover shrink-0 border border-white shadow-2xs"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1 text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                            <UserCheck className="w-3 h-3 shrink-0" />
                            <span>Assigned Guide ({activeOption?.label})</span>
                          </div>
                          <p className="text-xs font-extrabold text-slate-900 truncate">
                            {activeGuide.name}
                          </p>
                          <p className="text-[10px] text-slate-500 truncate">{activeGuide.role}</p>
                          <p className="text-[10px] font-semibold text-slate-700 flex items-center gap-1 mt-0.5">
                            <PhoneCall className="w-2.5 h-2.5 text-blue-600" />
                            <span>{activeGuide.phone}</span>
                          </p>
                        </div>
                      </div>
                    )}

                    {activeHotel && (
                      <div className="bg-amber-50/60 border border-amber-200/80 rounded-xl p-3 flex items-center gap-3">
                        <img
                          src={activeHotel.photo}
                          alt={activeHotel.name}
                          className="w-11 h-11 rounded-xl object-cover shrink-0 border border-white shadow-2xs"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1 text-[10px] font-bold text-amber-700 uppercase tracking-wider">
                            <Building2 className="w-3 h-3 shrink-0" />
                            <span>Included Hotel ({activeOption?.label})</span>
                          </div>
                          <p className="text-xs font-extrabold text-slate-900 truncate">
                            {activeHotel.name}
                          </p>
                          <p className="text-[10px] text-slate-600 truncate">
                            {activeHotel.category} · {activeHotel.roomType}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-between items-center text-slate-600">
                      <span>Seats Left ({activeOption?.label}):</span>
                      <span
                        className={`font-bold px-2 py-0.5 rounded-md ${
                          totalTravelers > activeSeats
                            ? 'bg-rose-50 text-rose-700 border border-rose-200'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        }`}
                      >
                        {activeSeats} seats available
                      </span>
                    </div>

                    {totalTravelers > activeSeats && (
                      <div className="text-[11px] text-rose-700 bg-rose-50 border border-rose-200 px-3 py-2 rounded-lg font-medium">
                        Only {activeSeats} seat(s) left for {activeOption?.label}. Please lower traveler count or switch travel mode.
                      </div>
                    )}

                    <div className="flex justify-between text-slate-600">
                      <span>Rate per Adult ({activeOption?.label}):</span>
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

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 mb-4 flex items-center justify-between">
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

            <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 mb-6 grid grid-cols-2 gap-3 text-xs">
              <div className="text-left">
                <span className="text-slate-400 block text-[10px] font-bold uppercase">Travel Mode</span>
                <span className="font-bold text-slate-900">{confirmedBooking.transportLabel || 'By Bus'}</span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 block text-[10px] font-bold uppercase">Total Estimate</span>
                <span className="font-extrabold text-slate-950">৳{confirmedBooking.totalPrice.toLocaleString('en-US')}</span>
              </div>
              {confirmedBooking.tourGuideName && (
                <div className="text-left pt-2 border-t border-slate-200/70">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Tour Guide</span>
                  <span className="font-bold text-blue-600">{confirmedBooking.tourGuideName}</span>
                </div>
              )}
              {confirmedBooking.hotelName && (
                <div className="text-right pt-2 border-t border-slate-200/70">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Hotel Stay</span>
                  <span className="font-bold text-amber-700">{confirmedBooking.hotelName}</span>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => { setConfirmedBooking(null); onNavigate('home'); }}
                className="w-full bg-slate-950 hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition text-xs cursor-pointer"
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

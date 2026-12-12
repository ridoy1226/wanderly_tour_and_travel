import React, { useState, useEffect } from 'react';
import { StorageService } from '../services/storage';
import { TravelMode } from '../types';
import { TravelModeSelector } from '../components/TravelModeSelector';
import {
  getTransportOption,
  getDiscountPercentage,
  getPackageAvailableSeats,
  getPackageItinerary,
  getPackageTourGuide,
  getPackageHotel,
  getPackageModeBenefits,
  getPackageTransportOptions,
} from '../utils/pricing';
import {
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  Send,
  Check,
  PhoneCall,
  Bus,
  TrainFront,
  Plane,
  UserCheck,
  ShieldCheck,
  Building2,
  BedDouble,
  Sparkles,
  CalendarClock
} from 'lucide-react';

interface PackageDetailsPageProps {
  packageId: string;
  initialTransportMode?: TravelMode;
  onNavigate: (view: string, params?: any) => void;
}

export const PackageDetailsPage: React.FC<PackageDetailsPageProps> = ({
  packageId,
  initialTransportMode,
  onNavigate,
}) => {
  const pkg = StorageService.getPackageById(packageId);
  const [selectedMode, setSelectedMode] = useState<TravelMode>(initialTransportMode || 'bus');

  useEffect(() => {
    if (initialTransportMode) {
      setSelectedMode(initialTransportMode);
    }
  }, [initialTransportMode, packageId]);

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

  const activeOption = getTransportOption(pkg, selectedMode);
  const activeSeats = getPackageAvailableSeats(pkg, selectedMode);
  const activeItinerary = getPackageItinerary(pkg, selectedMode);
  const activeGuide = getPackageTourGuide(pkg, selectedMode);
  const activeHotel = getPackageHotel(pkg, selectedMode);
  const activeBenefits = getPackageModeBenefits(pkg, selectedMode);
  const allTransportOptions = getPackageTransportOptions(pkg);
  const discountPct = getDiscountPercentage(activeOption.price, activeOption.originalPrice);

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
      transportMode: selectedMode,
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
                {discountPct > 0 && (
                  <span className="bg-amber-400 text-slate-950 font-extrabold text-xs px-3 py-1.5 rounded-lg shadow-sm">
                    {discountPct}% OFF
                  </span>
                )}
              </div>
            </div>

            {/* Dynamic Transport-Based Pricing Card */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wider block mb-1">
                    Rate Per Adult · {activeOption.label}
                  </span>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display">
                      ৳{activeOption.price.toLocaleString('en-US')}
                    </span>
                    {activeOption.originalPrice && activeOption.originalPrice > activeOption.price && (
                      <span className="text-base text-slate-400 line-through">
                        ৳{activeOption.originalPrice.toLocaleString('en-US')}
                      </span>
                    )}
                    <span className="text-xs text-slate-500 font-medium">BDT / Person (No Hidden Fees)</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-semibold px-3 py-1.5 rounded-xl border ${
                      activeSeats > 0
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-rose-50 text-rose-700 border-rose-200'
                    }`}
                  >
                    {activeSeats > 0
                      ? `✓ ${activeSeats} Seats Available (${activeOption.label})`
                      : `Sold Out (${activeOption.label})`}
                  </span>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                  <h3 className="text-sm font-extrabold text-slate-900 font-display">
                    Choose How You Want to Travel
                  </h3>
                  <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                    Price updates live based on your selected transport
                  </span>
                </div>
                <TravelModeSelector
                  pkg={pkg}
                  selectedMode={selectedMode}
                  onChange={setSelectedMode}
                  variant="detailed"
                />
              </div>
            </div>

            {/* Dynamic 'Overview' Section: Mode Benefits, Inclusions & Hotel Details */}
            <div
              id="overview"
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block mb-1">
                    Mode-Specific Overview · {activeOption.label}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 font-display flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-blue-600" />
                    <span>Overview: Benefits &amp; Stay Details</span>
                  </h2>
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200/70 self-start sm:self-auto">
                  {[
                    { mode: 'bus' as TravelMode, label: 'Bus', icon: Bus },
                    { mode: 'train' as TravelMode, label: 'Train', icon: TrainFront },
                    { mode: 'air' as TravelMode, label: 'Air', icon: Plane },
                  ].map((item) => {
                    const Icon = item.icon;
                    const active = selectedMode === item.mode;
                    return (
                      <button
                        key={item.mode}
                        type="button"
                        onClick={() => setSelectedMode(item.mode)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                          active
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'text-slate-600 hover:bg-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* At-a-Glance Snapshot Strip for the Selected Mode */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Travel Rate ({activeOption.label})
                  </span>
                  <p className="text-base font-extrabold text-slate-950 font-display mt-0.5">
                    ৳{activeOption.price.toLocaleString('en-US')}{' '}
                    <span className="text-[11px] font-medium text-slate-500">/ adult</span>
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/70">
                  <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider block">
                    Included Hotel Stay
                  </span>
                  <p className="text-xs font-extrabold text-slate-950 truncate mt-1">
                    {activeHotel.name}
                  </p>
                  <p className="text-[10px] text-amber-800 font-semibold truncate">
                    {activeHotel.category}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-200/70">
                  <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider block">
                    Dedicated Tour Guide
                  </span>
                  <p className="text-xs font-extrabold text-slate-950 truncate mt-1">
                    {activeGuide.name}
                  </p>
                  <p className="text-[10px] text-blue-700 font-semibold truncate">
                    {activeGuide.role}
                  </p>
                </div>
              </div>

              {/* Unique Mode Benefits & Highlights */}
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-3">
                  Unique Benefits When Traveling {activeOption.label}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeBenefits.map((benefit, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 bg-slate-50/80 p-3 rounded-xl border border-slate-200/60"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span className="leading-snug">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Where You Will Stay (Hotel Details per Travel Mode) */}
              <div className="pt-5 border-t border-slate-100 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider block mb-0.5">
                      Included Accommodation · {activeOption.label}
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-950 font-display flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-amber-600" />
                      <span>Where You Will Stay: {activeHotel.name}</span>
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-xl self-start sm:self-auto">
                    {activeHotel.category}
                  </span>
                </div>

                <div className="rounded-2xl border border-slate-200/80 overflow-hidden bg-slate-50/50 grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-5 h-52 md:h-auto bg-slate-900">
                    <img
                      src={activeHotel.photo}
                      alt={activeHotel.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:col-span-7 p-5 space-y-3">
                    <div>
                      <h4 className="text-base font-extrabold text-slate-950 font-display">
                        {activeHotel.name}
                      </h4>
                      <p className="text-xs text-slate-600 flex items-center gap-1.5 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span>{activeHotel.location}</span>
                      </p>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {activeHotel.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs pt-1">
                      <div className="bg-white p-2.5 rounded-xl border border-slate-200/70">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                          <BedDouble className="w-3 h-3 text-blue-600" />
                          <span>Room Allocation</span>
                        </span>
                        <p className="font-bold text-slate-800 mt-0.5">{activeHotel.roomType}</p>
                      </div>
                      <div className="bg-white p-2.5 rounded-xl border border-slate-200/70">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                          <CalendarClock className="w-3 h-3 text-emerald-600" />
                          <span>Check-in &amp; Check-out</span>
                        </span>
                        <p className="font-bold text-slate-800 mt-0.5">{activeHotel.checkInOut}</p>
                      </div>
                    </div>

                    <div className="pt-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Hotel Facilities &amp; Included Perks
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeHotel.amenities.map((am, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] font-semibold text-slate-700 bg-white border border-slate-200/80 px-2.5 py-1 rounded-lg"
                          >
                            ✓ {am}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Compare Hotels Across Travel Modes */}
                <div>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                    Compare Included Hotels Across Bus, Train &amp; Air
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {allTransportOptions.map((opt) => {
                      const h = getPackageHotel(pkg, opt.mode);
                      const isCurrent = selectedMode === opt.mode;
                      return (
                        <button
                          key={opt.mode}
                          type="button"
                          onClick={() => setSelectedMode(opt.mode)}
                          className={`text-left p-3.5 rounded-xl border transition cursor-pointer ${
                            isCurrent
                              ? 'bg-amber-50/70 border-amber-500 shadow-2xs'
                              : 'bg-slate-50/70 border-slate-200/80 hover:border-amber-300'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600">
                              {opt.label}
                            </span>
                            <span className="text-[10px] font-bold text-amber-700">
                              {h.category.split(' ')[0]}
                            </span>
                          </div>
                          <p className="text-xs font-extrabold text-slate-900 truncate">{h.name}</p>
                          <p className="text-[10px] text-slate-500 truncate mt-0.5">{h.roomType}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Assigned Tour Guide Spotlight & Bus/Train/Air Guide Comparison */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block mb-1">
                    Dedicated Trip Escort · {activeOption.label}
                  </span>
                  <h3 className="text-xl font-bold text-slate-950 font-display flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-blue-600" />
                    <span>Your Assigned Tour Guide</span>
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl self-start sm:self-auto">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified Wanderly Guide</span>
                </span>
              </div>

              {/* Active Mode Selected Guide Spotlight */}
              <div className="bg-gradient-to-br from-slate-50 to-blue-50/50 rounded-2xl p-5 border border-blue-100 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src={activeGuide.photo}
                  alt={activeGuide.name}
                  className="w-20 h-20 rounded-2xl object-cover shrink-0 border-2 border-white shadow-sm"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-base sm:text-lg font-extrabold text-slate-950 font-display">
                      {activeGuide.name}
                    </span>
                    <span className="text-[11px] font-bold bg-blue-600 text-white px-2.5 py-0.5 rounded-md">
                      Leads {activeOption.label}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-blue-700 mb-2">{activeGuide.role}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{activeGuide.bio}</p>
                  <div className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-slate-800 bg-white px-3 py-1.5 rounded-lg border border-slate-200/80 shadow-2xs">
                    <PhoneCall className="w-3.5 h-3.5 text-blue-600" />
                    <span>Guide Contact: {activeGuide.phone}</span>
                  </div>
                </div>
              </div>

              {/* Compare Who Guides Each Travel Mode */}
              <div>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">
                  Compare Tour Guides Across Travel Modes (Click any mode to switch)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {allTransportOptions.map((opt) => {
                    const g = getPackageTourGuide(pkg, opt.mode);
                    const isCurrent = selectedMode === opt.mode;
                    return (
                      <button
                        key={opt.mode}
                        type="button"
                        onClick={() => setSelectedMode(opt.mode)}
                        className={`text-left p-3.5 rounded-xl border transition cursor-pointer flex items-center gap-3 ${
                          isCurrent
                            ? 'bg-blue-50/70 border-blue-500 shadow-2xs'
                            : 'bg-slate-50/60 border-slate-200/80 hover:border-blue-300'
                        }`}
                      >
                        <img
                          src={g.photo}
                          alt={g.name}
                          className="w-10 h-10 rounded-full object-cover shrink-0 border border-white shadow-2xs"
                        />
                        <div className="min-w-0">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600 block">
                            {opt.label}
                          </span>
                          <p className="text-xs font-bold text-slate-900 truncate">{g.name}</p>
                          <p className="text-[10px] text-slate-500 truncate">{g.role}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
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

            {/* Package Overview (Dynamic per Transport Mode) */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block mb-1">
                    Tailored For {activeOption.label} · {activeSeats} Seats Available
                  </span>
                  <h3 className="text-xl font-bold text-slate-950 font-display">
                    Package Itinerary & Overview
                  </h3>
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700/70 self-start sm:self-auto">
                  {[
                    { mode: 'bus' as TravelMode, label: 'Bus', icon: Bus },
                    { mode: 'train' as TravelMode, label: 'Train', icon: TrainFront },
                    { mode: 'air' as TravelMode, label: 'Air', icon: Plane },
                  ].map((item) => {
                    const Icon = item.icon;
                    const active = selectedMode === item.mode;
                    return (
                      <button
                        key={item.mode}
                        type="button"
                        onClick={() => setSelectedMode(item.mode)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                          active
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {activeOption.note && (
                <div className="mb-4 px-3.5 py-2 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 text-xs font-semibold text-blue-700 dark:text-blue-300">
                  {activeOption.label}: {activeOption.note}
                </div>
              )}

              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {activeItinerary}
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
                onClick={() => onNavigate('booking', { packageId: pkg.id, transportMode: selectedMode })}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-xl transition shadow-md shadow-blue-500/20 cursor-pointer shrink-0 text-sm"
              >
                Book {activeOption.label} (৳{activeOption.price.toLocaleString('en-US')})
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
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1.5">
                      Travel Mode (Live Quote: ৳{activeOption.price.toLocaleString('en-US')}/pax)
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { mode: 'bus' as TravelMode, label: 'Bus', icon: Bus },
                        { mode: 'train' as TravelMode, label: 'Train', icon: TrainFront },
                        { mode: 'air' as TravelMode, label: 'Air', icon: Plane },
                      ].map((item) => {
                        const Icon = item.icon;
                        const active = selectedMode === item.mode;
                        return (
                          <button
                            key={item.mode}
                            type="button"
                            onClick={() => setSelectedMode(item.mode)}
                            className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                              active
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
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

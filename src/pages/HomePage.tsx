import React, { useState } from 'react';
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
} from '../utils/pricing';
import {
  Compass,
  MapPin,
  Calendar,
  Users,
  Search,
  ArrowRight,
  ShieldCheck,
  Star,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowUpRight,
  HeartHandshake,
  Headphones,
  Award,
  UserCheck,
  Building2
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (view: string, params?: any) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const content = StorageService.getWebsiteContent();
  const destinations = StorageService.getDestinations().filter(d => d.published);
  const popularDestinations = destinations.slice(0, 4);
  const allPackages = StorageService.getPackages().filter(p => p.published);
  const featuredPackages = allPackages.filter(p => p.featured).slice(0, 3);
  const testimonials = StorageService.getTestimonials(true).slice(0, 3);

  // Search & dynamic travel mode state
  const [searchLocation, setSearchLocation] = useState('');
  const [searchDate, setSearchDate] = useState('');
  const [travelerCount, setTravelerCount] = useState('2 Adults');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [cardModes, setCardModes] = useState<Record<string, TravelMode>>({});

  const getCardMode = (pkgId: string): TravelMode => cardModes[pkgId] || 'bus';
  const setCardMode = (pkgId: string, mode: TravelMode) =>
    setCardModes((prev) => ({ ...prev, [pkgId]: mode }));

  const filteredPackages = selectedCategory === 'All'
    ? featuredPackages
    : allPackages.filter(p => p.category === selectedCategory).slice(0, 3);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('packages', { query: searchLocation });
  };

  return (
    <div className="bg-white">
      {/* 1. CINEMATIC LUXURY HERO SECTION */}
      <section className="relative min-h-[640px] lg:min-h-[720px] flex items-center justify-center text-white overflow-hidden">
        {/* Background photo */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{ backgroundImage: `url(${content.heroBgImage})` }}
        />
        {/* Modern dark cinema scrim */}
        <div className="hero-cinema-scrim absolute inset-0" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          
          {/* Subtle Category Kicker */}
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-amber-300 mb-4 bg-slate-950/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10">
            <span>Bangladesh & World Explorations</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-white mb-6 font-display text-balance max-w-4xl mx-auto">
            Extraordinary journeys across <span className="font-editorial italic font-normal text-amber-200">Bangladesh</span> & beyond.
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-200/90 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            Handcrafted travel itineraries with verified hotel allotments, certified naturalist guides, and seamless coordination from Dhaka.
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-14">
            <button
              type="button"
              onClick={() => onNavigate('packages')}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              <span>Explore Tour Packages</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md font-semibold px-6 py-3.5 rounded-xl transition text-sm cursor-pointer"
            >
              About Wanderly Co.
            </button>
          </div>

          {/* Quiet Trust Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto pt-8 border-t border-white/10 text-left">
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-white font-display">12,400+</p>
              <p className="text-xs text-slate-300 font-medium mt-0.5">Travelers Guided</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-white font-display">100%</p>
              <p className="text-xs text-slate-300 font-medium mt-0.5">Verified Hotel Stays</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-white font-display">4.9 / 5.0</p>
              <p className="text-xs text-slate-300 font-medium mt-0.5">Verified Reviews</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-white font-display">24/7</p>
              <p className="text-xs text-slate-300 font-medium mt-0.5">Concierge Support</p>
            </div>
          </div>

        </div>
      </section>

      {/* 2. MODERN FLOATING SEARCH CONSOLE */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-12 relative z-20 mb-24">
        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xl border border-slate-200/80">
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
            
            {/* Segment 1: Location */}
            <div className="px-3 py-2 rounded-xl bg-slate-50/80 border border-slate-200/60 hover:border-slate-300 transition">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">
                Destination
              </label>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <input
                  type="text"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  placeholder="Where to? (Cox's Bazar, Sajek...)"
                  className="w-full text-xs sm:text-sm font-semibold text-slate-900 bg-transparent focus:outline-none placeholder:text-slate-400 placeholder:font-normal"
                />
              </div>
            </div>

            {/* Segment 2: Date */}
            <div className="px-3 py-2 rounded-xl bg-slate-50/80 border border-slate-200/60 hover:border-slate-300 transition">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">
                Departure Date
              </label>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
                <input
                  type="date"
                  value={searchDate}
                  onChange={(e) => setSearchDate(e.target.value)}
                  className="w-full text-xs sm:text-sm font-semibold text-slate-900 bg-transparent focus:outline-none"
                />
              </div>
            </div>

            {/* Segment 3: Travelers */}
            <div className="px-3 py-2 rounded-xl bg-slate-50/80 border border-slate-200/60 hover:border-slate-300 transition">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">
                Travelers
              </label>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-600 shrink-0" />
                <select
                  value={travelerCount}
                  onChange={(e) => setTravelerCount(e.target.value)}
                  className="w-full text-xs sm:text-sm font-semibold text-slate-900 bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value="1 Adult">1 Adult (Solo)</option>
                  <option value="2 Adults">2 Adults (Couple)</option>
                  <option value="Family (3-4)">Family (3-4 Members)</option>
                  <option value="Group 5+">Group (5+ Travelers)</option>
                </select>
              </div>
            </div>

            {/* Segment 4: Search Button */}
            <div>
              <button
                type="submit"
                className="w-full bg-slate-950 hover:bg-blue-600 text-white font-bold py-3.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm text-sm cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Search Tour Plans</span>
              </button>
            </div>

          </form>
        </div>
      </section>

      {/* 3. SIGNATURE DESTINATIONS (Editorial Showcase) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-28">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10 pb-4 border-b border-slate-100">
          <div>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-1">
              Curated Escapes
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display tracking-tight">
              Signature Destinations
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('destinations')}
            className="text-slate-700 hover:text-blue-600 font-bold text-xs flex items-center gap-1.5 transition group cursor-pointer"
          >
            <span>View All Destinations</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularDestinations.map((dest) => (
            <div
              key={dest.id}
              onClick={() => onNavigate('destination-details', { id: dest.id })}
              className="group relative rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-500 cursor-pointer h-96 bg-slate-900 border border-slate-200/60"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out opacity-90"
              />
              <div className="card-scrim absolute inset-0" />

              <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                <span className="text-[11px] font-bold text-white/90 uppercase tracking-wider bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
                  {dest.category}
                </span>
                <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <h3 className="text-2xl font-bold font-display text-white group-hover:text-amber-200 transition">
                  {dest.name}
                </h3>
                <p className="text-xs text-slate-300 mt-1 line-clamp-1 leading-relaxed">
                  {dest.tagline}
                </p>
                <div className="mt-3 text-[11px] font-semibold text-amber-300 flex items-center gap-1">
                  <span>Explore packages</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FEATURED PACKAGES SHOWCASE */}
      <section className="bg-slate-50/70 py-24 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-1">
                Handcrafted Itineraries
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display tracking-tight">
                Featured Tour Packages
              </h2>
              <p className="text-slate-600 text-sm mt-2 max-w-xl">
                Guaranteed departure dates with verified resort stays and professional guides. Rates listed transparently in Bangladeshi Taka (৳).
              </p>
            </div>

            {/* Segmented Filter Control */}
            <div className="flex items-center gap-1.5 p-1 bg-white rounded-xl border border-slate-200 shadow-xs overflow-x-auto max-w-full">
              {['All', 'Beach', 'City', 'Mountain', 'Adventure'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-slate-950 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((pkg) => {
              const activeMode = getCardMode(pkg.id);
              const activeOption = getTransportOption(pkg, activeMode);
              const activeGuide = getPackageTourGuide(pkg, activeMode);
              const activeHotel = getPackageHotel(pkg, activeMode);
              const activeSeats = getPackageAvailableSeats(pkg, activeMode);
              const activeOverview = getPackageItinerary(pkg, activeMode);
              const discountPct = getDiscountPercentage(activeOption.price, activeOption.originalPrice);

              return (
                <div
                  key={pkg.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 border border-slate-200/80 flex flex-col group hover:-translate-y-1"
                >
                  {/* Photo container */}
                  <div className="relative h-60 overflow-hidden bg-slate-100">
                    <img
                      src={pkg.mainImage}
                      alt={pkg.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-md">
                        {pkg.durationDays}D / {pkg.durationNights}N
                      </span>
                      {discountPct > 0 && (
                        <span className="bg-amber-400 text-slate-950 text-[11px] font-extrabold px-2 py-0.5 rounded-md">
                          {discountPct}% OFF
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md text-white text-[11px] px-2.5 py-1 rounded-md font-semibold">
                      {activeSeats} seats left · {activeOption.label}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-blue-600 font-semibold mb-2">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{pkg.destinationName}</span>
                        <span className="text-slate-300">·</span>
                        <span className="text-slate-500 font-normal">{pkg.category}</span>
                      </div>

                      <h3
                        onClick={() => onNavigate('package-details', { id: pkg.id, transportMode: activeMode })}
                        className="text-lg font-bold text-slate-950 group-hover:text-blue-600 transition cursor-pointer mb-2 line-clamp-1 font-display"
                      >
                        {pkg.name}
                      </h3>

                      <p className="text-slate-500 text-xs line-clamp-2 mb-4 leading-relaxed">
                        {activeOverview}
                      </p>

                      {/* Dynamic Transport Selector (Bus / Train / Air) */}
                      <TravelModeSelector
                        pkg={pkg}
                        selectedMode={activeMode}
                        onChange={(mode) => setCardMode(pkg.id, mode)}
                        variant="compact"
                      />

                      <div className="mb-3 space-y-1.5">
                        <div className="flex items-center gap-2.5 bg-slate-50 dark:bg-slate-800/70 px-2.5 py-2 rounded-xl border border-slate-200/70 dark:border-slate-700/70">
                          <img
                            src={activeGuide.photo}
                            alt={activeGuide.name}
                            className="w-7 h-7 rounded-full object-cover shrink-0 border border-white shadow-2xs"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider leading-none">
                              <UserCheck className="w-3 h-3 shrink-0" />
                              <span>Tour Guide ({activeOption.label})</span>
                            </div>
                            <p className="text-xs font-bold text-slate-900 dark:text-white truncate mt-0.5">
                              {activeGuide.name} <span className="font-normal text-slate-500">· {activeGuide.role}</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 bg-amber-50/60 dark:bg-amber-950/30 px-2.5 py-1.5 rounded-xl border border-amber-200/70 dark:border-amber-800/50">
                          <Building2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate">
                            {activeHotel.name}{' '}
                            <span className="font-normal text-amber-700 dark:text-amber-400">
                              ({activeHotel.category})
                            </span>
                          </p>
                        </div>
                      </div>

                      {activeOption.note && (
                        <p className="text-[11px] font-medium text-blue-600 dark:text-blue-400 bg-blue-50/60 dark:bg-blue-950/40 px-2.5 py-1.5 rounded-lg mb-3 truncate">
                          {activeOption.note}
                        </p>
                      )}

                      <div className="space-y-1.5 mb-5">
                        {pkg.inclusions.slice(0, 2).map((inc, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span className="truncate">{inc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Price & Action */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                          Per Traveler · {activeOption.label}
                        </span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-extrabold text-slate-950 font-display">
                            ৳{activeOption.price.toLocaleString('en-US')}
                          </span>
                          {activeOption.originalPrice && activeOption.originalPrice > activeOption.price && (
                            <span className="text-xs text-slate-400 line-through">
                              ৳{activeOption.originalPrice.toLocaleString('en-US')}
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onNavigate('package-details', { id: pkg.id, transportMode: activeMode })}
                        className="bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                      >
                        View Itinerary
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <button
              type="button"
              onClick={() => onNavigate('packages')}
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold text-xs px-6 py-3 rounded-xl transition cursor-pointer shadow-xs"
            >
              <span>Explore All {allPackages.length} Tour Packages</span>
              <ArrowRight className="w-4 h-4 text-blue-600" />
            </button>
          </div>

        </div>
      </section>

      {/* 5. WHY WANDERLY: MODERN ARCHITECTURAL PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-1">
            The Wanderly Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display tracking-tight">
            Designed for thoughtful travelers who value quality.
          </h2>
          <p className="text-slate-600 text-sm mt-3 leading-relaxed">
            We operate our own tour fleet and ground coordinators in Cox's Bazar, Sajek, Saint Martin, and Sreemangal to ensure uncompromising safety and comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-7 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-slate-300 transition">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-950 mb-2 font-display">01. Certified Guides</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Native-born naturalists and licensed escorts for remote Hill Tracts and mangrove navigation.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-slate-300 transition">
            <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-5">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-950 mb-2 font-display">02. Verified 4★ & 5★ Stays</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Hand-picked beachfront resorts and secluded eco-cottages with guaranteed sea or cloud views.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-slate-300 transition">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-950 mb-2 font-display">03. Transparent BDT Rates</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              All tax, transfers, and boat permits included. Zero hidden surcharges or surprise fees on site.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-slate-300 transition">
            <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-5">
              <Headphones className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-950 mb-2 font-display">04. 24/7 Dhaka Concierge</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Direct hotline connection to our central coordination desk before, during, and after your journey.
            </p>
          </div>
        </div>
      </section>

      {/* 6. VERIFIED TRAVELER REVIEWS */}
      <section className="bg-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-14">
            <div>
              <span className="text-xs font-bold text-amber-300 uppercase tracking-widest block mb-1">
                Traveler Experiences
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
                Stories from our guests
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('testimonials')}
              className="text-slate-300 hover:text-white font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              <span>Read all verified reviews</span>
              <ArrowRight className="w-4 h-4 text-amber-300" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-slate-800/60 rounded-2xl p-7 border border-slate-700/60 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-200 text-sm leading-relaxed mb-6 font-normal">
                    "{t.reviewText}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-700/60 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-white font-display">{t.customerName}</p>
                    <p className="text-[11px] text-slate-400">{t.customerTitle || 'Verified Traveler'}</p>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded-md">
                    Verified Trip
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. BESPOKE TRAVEL PLANNER CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-8 sm:p-14 text-white relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-2xl">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-widest block mb-2">
              Custom Corporate & Family Tours
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display mb-4">
              Planning a custom group journey?
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed mb-8">
              Speak with our senior travel designers in Dhaka. We will organize custom transport, exclusive island permits, conference setups, and bespoke meal plans.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onNavigate('enquiry')}
                className="bg-white hover:bg-slate-100 text-slate-950 font-bold px-6 py-3.5 rounded-xl transition text-xs cursor-pointer shadow-md"
              >
                Request Custom Itinerary
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-6 py-3.5 rounded-xl transition text-xs cursor-pointer"
              >
                Contact Dhaka Office
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

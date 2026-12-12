import React, { useState, useEffect } from 'react';
import { StorageService } from '../services/storage';
import { TourPackage, TravelMode } from '../types';
import { TravelModeSelector } from '../components/TravelModeSelector';
import {
  getTransportOption,
  getDiscountPercentage,
  getPackageAvailableSeats,
  getPackageItinerary,
  getPackageTourGuide,
  getPackageHotel,
} from '../utils/pricing';
import { MapPin, Search, ArrowRight, CheckCircle2, Compass, Bus, TrainFront, Plane, UserCheck, Building2 } from 'lucide-react';

interface PackagesPageProps {
  onNavigate: (view: string, params?: any) => void;
  initialCategory?: string;
  initialQuery?: string;
}

export const PackagesPage: React.FC<PackagesPageProps> = ({ onNavigate, initialCategory, initialQuery }) => {
  const allPackages = StorageService.getPackages().filter(p => p.published);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'All');
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery || '');
  const [sortBy, setSortBy] = useState<string>('default');
  const [globalMode, setGlobalMode] = useState<TravelMode>('bus');
  const [cardModes, setCardModes] = useState<Record<string, TravelMode>>({});

  useEffect(() => {
    if (initialCategory) setSelectedCategory(initialCategory);
    if (initialQuery) setSearchQuery(initialQuery);
  }, [initialCategory, initialQuery]);

  const getCardMode = (pkgId: string): TravelMode => cardModes[pkgId] || globalMode;
  const setCardMode = (pkgId: string, mode: TravelMode) =>
    setCardModes((prev) => ({ ...prev, [pkgId]: mode }));

  const handleGlobalModeChange = (mode: TravelMode) => {
    setGlobalMode(mode);
    setCardModes({}); // Sync all cards to the newly chosen global travel mode
  };

  const categories = ['All', 'Beach', 'Mountain', 'City', 'Adventure', 'Culture'];

  const filtered = allPackages.filter(p => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesQuery = !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.destinationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const sorted = [...filtered].sort((a, b) => {
    const priceA = getTransportOption(a, getCardMode(a.id)).price;
    const priceB = getTransportOption(b, getCardMode(b.id)).price;
    if (sortBy === 'price-low') return priceA - priceB;
    if (sortBy === 'price-high') return priceB - priceA;
    if (sortBy === 'duration') return a.durationDays - b.durationDays;
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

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
            <span className="text-slate-200">Tour Catalog</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-3 font-display tracking-tight">
            Curated Tour Packages
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            All-inclusive vacation plans with verified beachfront hotels, certified local guides, and seamless transfers across Bangladesh and top international destinations.
          </p>
        </div>
      </section>

      {/* Main Filter & Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Controls Bar: Modern Segmented Filter */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8 pb-6 border-b border-slate-100">
          
          {/* Segmented Filter Control */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100/80 rounded-xl border border-slate-200/60 overflow-x-auto max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-white/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search packages..."
                className="w-full pl-9 pr-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-48 px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white font-semibold text-slate-700 cursor-pointer"
            >
              <option value="default">Sort by: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="duration">Duration (Days)</option>
            </select>
          </div>

        </div>

        {/* Global Travel Mode Switcher & Counter */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Showing {sorted.length} of {allPackages.length} tour packages
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-slate-50 dark:bg-slate-900 px-3 py-2 rounded-2xl border border-slate-200/80 dark:border-slate-800">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mr-1">
              Compare All By:
            </span>
            {[
              { mode: 'bus' as TravelMode, label: 'By Bus', icon: Bus },
              { mode: 'train' as TravelMode, label: 'By Train', icon: TrainFront },
              { mode: 'air' as TravelMode, label: 'By Air', icon: Plane },
            ].map((item) => {
              const Icon = item.icon;
              const isSelected = globalMode === item.mode;
              return (
                <button
                  key={item.mode}
                  type="button"
                  onClick={() => handleGlobalModeChange(item.mode)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700 hover:border-blue-400'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Packages Grid */}
        {sorted.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sorted.map((pkg) => {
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
                  className="bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 border border-slate-200/80 flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    {/* Image Cover */}
                    <div className="relative h-60 overflow-hidden bg-slate-100">
                      <img
                        src={pkg.mainImage}
                        alt={pkg.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span className="bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-md">
                          {pkg.durationDays}D / {pkg.durationNights}N
                        </span>
                        {discountPct > 0 && (
                          <span className="bg-amber-400 text-slate-950 text-[11px] font-extrabold px-2 py-0.5 rounded-md">
                            {discountPct}% OFF
                          </span>
                        )}
                      </div>
                      <div className="absolute bottom-3 right-3 bg-slate-950/75 backdrop-blur-md text-white text-[11px] px-2.5 py-1 rounded-md font-semibold">
                        {activeSeats} seats left · {activeOption.label}
                      </div>
                    </div>

                    {/* Info Body */}
                    <div className="p-6">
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
                        {pkg.inclusions.slice(0, 3).map((inc, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span className="truncate">{inc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer Pricing & CTA */}
                  <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <div className="pt-4">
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

                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={() => onNavigate('package-details', { id: pkg.id, transportMode: activeMode })}
                        className="bg-slate-950 hover:bg-blue-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <span>Explore</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-slate-50 rounded-2xl p-12 text-center border border-slate-200">
            <Compass className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">No tour packages match your filters</h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">Try clearing your search query or switching categories.</p>
            <button
              type="button"
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        )}

      </section>
    </div>
  );
};

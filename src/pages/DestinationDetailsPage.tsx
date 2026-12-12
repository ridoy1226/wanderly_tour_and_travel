import React, { useState } from 'react';
import { StorageService } from '../services/storage';
import { TravelMode } from '../types';
import { TravelModeSelector } from '../components/TravelModeSelector';
import {
  getTransportOption,
  getPackageAvailableSeats,
  getPackageItinerary,
  getPackageTourGuide,
  getPackageHotel,
} from '../utils/pricing';
import { MapPin, ArrowRight, UserCheck, Building2 } from 'lucide-react';

interface DestinationDetailsPageProps {
  destinationId: string;
  onNavigate: (view: string, params?: any) => void;
}

export const DestinationDetailsPage: React.FC<DestinationDetailsPageProps> = ({ destinationId, onNavigate }) => {
  const destination = StorageService.getDestinationById(destinationId);
  const allPackages = StorageService.getPackages();
  const [cardModes, setCardModes] = useState<Record<string, TravelMode>>({});

  const getCardMode = (pkgId: string): TravelMode => cardModes[pkgId] || 'bus';
  const setCardMode = (pkgId: string, mode: TravelMode) =>
    setCardModes((prev) => ({ ...prev, [pkgId]: mode }));
  
  // Find linked packages for this destination
  const linkedPackages = destination
    ? allPackages.filter(p => p.published && (p.destinationId === destination.id || p.destinationName.toLowerCase() === destination.name.toLowerCase()))
    : [];

  if (!destination) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Destination Not Found</h2>
        <p className="text-slate-500 text-sm mt-2 mb-6">The destination you are looking for has been archived or does not exist.</p>
        <button
          type="button"
          onClick={() => onNavigate('destinations')}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm cursor-pointer"
        >
          Return to Destinations
        </button>
      </div>
    );
  }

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
            <button type="button" onClick={() => onNavigate('destinations')} className="hover:text-white transition cursor-pointer">
              Destinations
            </button>
            <span>/</span>
            <span className="text-slate-200">{destination.name}</span>
          </div>

          <div className="inline-block bg-white/10 backdrop-blur-md text-amber-300 border border-white/20 text-[11px] font-bold px-3 py-1 rounded-md uppercase tracking-wider mb-3">
            {destination.category} Destination
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-2 font-display tracking-tight">
            {destination.name}
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-normal">
            {destination.tagline} · {destination.country}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Destination Overview Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-md h-80 sm:h-96 bg-slate-900">
            <img
              src={destination.image}
              alt={destination.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-4">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-widest block mb-1">
              Destination Overview
            </span>
            <h2 className="text-3xl font-extrabold text-slate-950 font-display tracking-tight">
              About This Vacation Getaway
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {destination.description}
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3">
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Region & Territory</div>
                <div className="text-sm font-bold text-slate-900 font-display mt-0.5">{destination.country}</div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3">
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Currency</div>
                <div className="text-sm font-bold text-blue-600 font-display mt-0.5">BDT (৳) Transparent Rates</div>
              </div>
            </div>
          </div>
        </div>

        {/* Linked Tour Packages */}
        <div>
          <div className="flex justify-between items-end mb-8 border-b border-slate-100 pb-4">
            <div>
              <span className="text-blue-600 font-bold text-xs uppercase tracking-widest block mb-1">
                Curated Packages
              </span>
              <h3 className="text-2xl font-extrabold text-slate-950 font-display">
                Tour Packages in {destination.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('packages', { query: destination.name })}
              className="text-slate-600 hover:text-blue-600 font-bold text-xs flex items-center gap-1 transition"
            >
              <span>View all matching packages</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {linkedPackages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {linkedPackages.map((pkg) => {
                const activeMode = getCardMode(pkg.id);
                const activeOption = getTransportOption(pkg, activeMode);
                const activeGuide = getPackageTourGuide(pkg, activeMode);
                const activeHotel = getPackageHotel(pkg, activeMode);
                const activeSeats = getPackageAvailableSeats(pkg, activeMode);
                const activeOverview = getPackageItinerary(pkg, activeMode);

                return (
                  <div
                    key={pkg.id}
                    className="bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 border border-slate-200/80 flex flex-col justify-between group hover:-translate-y-1"
                  >
                    <div>
                      <div className="relative h-56 overflow-hidden bg-slate-100">
                        <img
                          src={pkg.mainImage}
                          alt={pkg.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-md">
                            {pkg.durationDays}D / {pkg.durationNights}N
                          </span>
                        </div>
                        <div className="absolute bottom-3 right-3 bg-slate-950/75 backdrop-blur-md text-white text-[11px] px-2.5 py-1 rounded-md font-semibold">
                          {activeSeats} seats left · {activeOption.label}
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center gap-1.5 text-xs text-blue-600 font-semibold mb-2">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{pkg.destinationName}</span>
                        </div>
                        <h4
                          onClick={() => onNavigate('package-details', { id: pkg.id, transportMode: activeMode })}
                          className="text-lg font-bold text-slate-950 group-hover:text-blue-600 transition cursor-pointer mb-2 line-clamp-1 font-display"
                        >
                          {pkg.name}
                        </h4>
                        <p className="text-slate-500 text-xs line-clamp-2 mb-4 leading-relaxed">
                          {activeOverview}
                        </p>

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
                          <p className="text-[11px] font-medium text-blue-600 dark:text-blue-400 bg-blue-50/60 dark:bg-blue-950/40 px-2.5 py-1.5 rounded-lg truncate">
                            {activeOption.note}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between mt-auto">
                      <div className="pt-4">
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                          Per Person · {activeOption.label}
                        </span>
                        <span className="text-2xl font-extrabold text-slate-950 font-display">
                          ৳{activeOption.price.toLocaleString('en-US')}
                        </span>
                      </div>
                      <div className="pt-4">
                        <button
                          type="button"
                          onClick={() => onNavigate('package-details', { id: pkg.id, transportMode: activeMode })}
                          className="bg-slate-950 hover:bg-blue-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-1"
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
              <p className="text-sm text-slate-600">No pre-packaged group tours currently listed for {destination.name}.</p>
              <button
                type="button"
                onClick={() => onNavigate('enquiry', { defaultDestination: destination.name })}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-6 py-2.5 rounded-xl transition cursor-pointer"
              >
                Request Custom Itinerary for {destination.name}
              </button>
            </div>
          )}
        </div>

      </section>
    </div>
  );
};

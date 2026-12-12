import React from 'react';
import { Bus, TrainFront, Plane, Check, UserCheck, Building2 } from 'lucide-react';
import { TourPackage, TravelMode } from '../types';
import {
  getPackageAvailableSeats,
  getPackageHotel,
  getPackageTourGuide,
  getPackageTransportOptions,
} from '../utils/pricing';

interface TravelModeSelectorProps {
  pkg: TourPackage;
  selectedMode: TravelMode;
  onChange: (mode: TravelMode) => void;
  variant?: 'compact' | 'detailed';
}

const MODE_ICONS: Record<TravelMode, React.FC<{ className?: string }>> = {
  bus: Bus,
  train: TrainFront,
  air: Plane,
};

export const TravelModeSelector: React.FC<TravelModeSelectorProps> = ({
  pkg,
  selectedMode,
  onChange,
  variant = 'compact',
}) => {
  const options = getPackageTransportOptions(pkg);

  if (variant === 'compact') {
    return (
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Travel By
          </span>
          <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400">
            Updates price, hotel & guide
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70">
          {options.map((opt) => {
            const Icon = MODE_ICONS[opt.mode];
            const isSelected = selectedMode === opt.mode;
            return (
              <button
                key={opt.mode}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange(opt.mode);
                }}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-950 dark:bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-slate-700/60 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{opt.mode === 'bus' ? 'Bus' : opt.mode === 'train' ? 'Train' : 'Air'}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Detailed card variant for PackageDetailsPage, BookingPage & EnquiryPage
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {options.map((opt) => {
        const Icon = MODE_ICONS[opt.mode];
        const isSelected = selectedMode === opt.mode;
        const seats = getPackageAvailableSeats(pkg, opt.mode);
        const guide = getPackageTourGuide(pkg, opt.mode);
        const hotel = getPackageHotel(pkg, opt.mode);
        return (
          <button
            key={opt.mode}
            type="button"
            onClick={() => onChange(opt.mode)}
            className={`relative text-left p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
              isSelected
                ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 shadow-sm'
                : 'border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-900 hover:border-blue-300 dark:hover:border-blue-700'
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-2.5">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Icon className="w-4.5 h-4.5" />
              </div>

              <div className="flex items-center gap-1.5">
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                    seats > 0
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60'
                      : 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200/70 dark:border-rose-800/60'
                  }`}
                >
                  {seats > 0 ? `${seats} seats` : 'Full'}
                </span>
                {isSelected && (
                  <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                )}
              </div>
            </div>

            <div>
              <div className="text-xs font-extrabold text-slate-950 dark:text-white font-display">
                {opt.label}
              </div>
              {opt.note && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1 leading-snug">
                  {opt.note}
                </p>
              )}

              <div className="mt-2.5 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 space-y-2">
                <div className="flex items-start gap-2">
                  <Building2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-none">
                      Hotel Stay
                    </div>
                    <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate mt-0.5">
                      {hotel.name}
                    </p>
                    <p className="text-[10px] text-slate-500 truncate">{hotel.category}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1.5 border-t border-slate-200/40 dark:border-slate-700/40">
                  <img
                    src={guide.photo}
                    alt={guide.name}
                    className="w-6 h-6 rounded-full object-cover shrink-0 border border-slate-200 dark:border-slate-700"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-none">
                      <UserCheck className="w-2.5 h-2.5 text-blue-600 shrink-0" />
                      <span>Guide</span>
                    </div>
                    <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate mt-0.5">
                      {guide.name}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-slate-700/70 flex items-baseline justify-between">
              <span className="text-base font-extrabold text-blue-600 dark:text-blue-400 font-display">
                ৳{opt.price.toLocaleString('en-US')}
              </span>
              {opt.originalPrice && opt.originalPrice > opt.price && (
                <span className="text-[11px] text-slate-400 line-through">
                  ৳{opt.originalPrice.toLocaleString('en-US')}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};

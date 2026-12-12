import React from 'react';
import { StorageService } from '../services/storage';
import { ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';

interface TermsPageProps {
  onNavigate: (view: string, params?: any) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  const content = StorageService.getWebsiteContent();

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
            <span className="text-slate-200">Legal & Policy</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-2 font-display tracking-tight">
            Terms & Cancellation Policy
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
            Transparent reservation terms, refund guidelines, and safety standards for travelers across Bangladesh and international routes.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-8 text-slate-700 leading-relaxed text-sm">
          
          <div>
            <h2 className="text-xl font-bold text-slate-950 mb-3 flex items-center gap-2 font-display">
              <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 text-xs font-extrabold flex items-center justify-center">1</span>
              <span>Booking and Seat Reservation</span>
            </h2>
            <p>
              {content.termsAndConditions}
            </p>
            <p className="mt-2 text-slate-500 text-xs">
              All package reservations submitted through Wanderly Travel Co. are initially recorded as <strong>Pending</strong>. Our central operations team in Gulshan, Dhaka confirms seat allotments, transports, and resort blocks before transitioning your booking to <strong>Confirmed</strong>.
            </p>
          </div>

          <div className="pt-6 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-950 mb-3 flex items-center gap-2 font-display">
              <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 text-xs font-extrabold flex items-center justify-center">2</span>
              <span>Pricing and Currency (BDT ৳)</span>
            </h2>
            <p>
              All rates listed across Wanderly Travel Co. are denominated in <strong>Bangladeshi Taka (BDT / ৳)</strong>. Prices explicitly include resort stays, designated meals, licensed guide charges, and cruise vessel tickets where specified. Personal expenses, optional water sports, and laundry are excluded.
            </p>
          </div>

          <div className="pt-6 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-950 mb-3 flex items-center gap-2 font-display">
              <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 text-xs font-extrabold flex items-center justify-center">3</span>
              <span>Cancellation and Refund Policy</span>
            </h2>
            <p>
              {content.cancellationPolicy}
            </p>
            <div className="mt-4 bg-slate-50 border border-slate-200/80 rounded-xl p-4 text-xs space-y-1.5">
              <div className="flex justify-between font-bold text-slate-900">
                <span>7+ Days Prior to Departure:</span>
                <span className="text-emerald-600">80% Refund of Total Trip Cost</span>
              </div>
              <div className="flex justify-between font-bold text-slate-900">
                <span>3 - 6 Days Prior:</span>
                <span className="text-amber-600">50% Refund</span>
              </div>
              <div className="flex justify-between font-bold text-slate-900">
                <span>Within 48 Hours:</span>
                <span className="text-rose-600">Non-Refundable (Vessel & Tribal Permit Blocks)</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-950 mb-3 flex items-center gap-2 font-display">
              <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 text-xs font-extrabold flex items-center justify-center">4</span>
              <span>Safety, Health and Permits</span>
            </h2>
            <p>
              Travelers visiting Hill Tract regions (Sajek Valley, Bandarban) must carry official government identification (NID / Passport) for army and police checkpoint logging. In case of unexpected weather or sea depression warnings issued by the Bangladesh Meteorological Department for Saint Martin Island, schedules will be adjusted with passenger safety as the single highest priority.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};

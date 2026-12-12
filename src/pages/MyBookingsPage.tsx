import React, { useState } from 'react';
import { StorageService } from '../services/storage';
import { useAuth } from '../context/AuthContext';
import { Booking, BookingStatus } from '../types';
import {
  Calendar,
  Search,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowRight,
  ShieldAlert,
  Compass
} from 'lucide-react';

interface MyBookingsPageProps {
  onNavigate: (view: string, params?: any) => void;
}

export const MyBookingsPage: React.FC<MyBookingsPageProps> = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const allBookings = StorageService.getBookings();

  const [searchRef, setSearchRef] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Filter bookings: if user is logged in, show their bookings; or filter by searchRef
  const displayedBookings = allBookings.filter((b) => {
    const matchesUser = currentUser
      ? b.userId === currentUser.userId || b.customerEmail.toLowerCase() === currentUser.email.toLowerCase()
      : true;

    const matchesSearch = !searchRef ||
      b.bookingReference.toLowerCase().includes(searchRef.toLowerCase()) ||
      b.customerName.toLowerCase().includes(searchRef.toLowerCase()) ||
      b.packageName.toLowerCase().includes(searchRef.toLowerCase());

    const matchesStatus = filterStatus === 'all' || b.status === filterStatus;

    return (matchesUser || searchRef.length > 0) && matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: BookingStatus) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-3 py-1 rounded-lg flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Confirmed</span>
          </span>
        );
      case 'cancelled':
        return (
          <span className="bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold px-3 py-1 rounded-lg flex items-center gap-1.5">
            <XCircle className="w-3.5 h-3.5 text-rose-600" />
            <span>Cancelled</span>
          </span>
        );
      case 'completed':
        return (
          <span className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold px-3 py-1 rounded-lg flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
            <span>Completed</span>
          </span>
        );
      default:
        return (
          <span className="bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold px-3 py-1 rounded-lg flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span>Pending Review</span>
          </span>
        );
    }
  };

  return (
    <div className="bg-white min-h-screen">
    
      <section className="page-banner-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold text-slate-400 mb-3 flex items-center gap-2">
            <button type="button" onClick={() => onNavigate('home')} className="hover:text-white transition cursor-pointer">
              Home
            </button>
            <span>/</span>
            <span className="text-slate-200">Customer Portal</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-2 font-display tracking-tight">
            My Tour Bookings
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
            Real-time itinerary status, booking codes, and verified package details.
          </p>
        </div>
      </section>

    
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        
        
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs mb-8 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchRef}
              onChange={(e) => setSearchRef(e.target.value)}
              placeholder="Search by Booking Ref (e.g. WTC-782910) or Package..."
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          </div>

          <div className="flex items-center gap-3">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3.5 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>

            <button
              type="button"
              onClick={() => onNavigate('packages')}
              className="bg-slate-950 hover:bg-blue-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors cursor-pointer shrink-0"
            >
              + Book New Tour
            </button>
          </div>
        </div>

       
        {displayedBookings.length > 0 ? (
          <div className="space-y-6">
            {displayedBookings.map((b) => (
              <div
                key={b.id}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-4"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Booking Reference
                    </span>
                    <span className="text-xl font-extrabold text-blue-600 tracking-wider font-display">
                      {b.bookingReference}
                    </span>
                  </div>
                  <div>
                    {getStatusBadge(b.status)}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="text-base font-bold text-slate-950 font-display">
                      {b.packageName}
                    </h4>
                    <p className="text-xs text-slate-500 mt-2">
                      Departure: <span className="font-semibold text-slate-800">{b.travelDate}</span>
                    </p>
                    {b.transportLabel && (
                      <p className="text-xs text-slate-500 mt-1">
                        Travel Mode: <span className="font-bold text-blue-600">{b.transportLabel}</span>
                      </p>
                    )}
                    {b.tourGuideName && (
                      <p className="text-xs text-slate-500 mt-1">
                        Tour Guide: <span className="font-bold text-slate-900">{b.tourGuideName}</span>
                      </p>
                    )}
                    {b.hotelName && (
                      <p className="text-xs text-slate-500 mt-1">
                        Hotel Stay: <span className="font-bold text-amber-700">{b.hotelName}</span>
                      </p>
                    )}
                  </div>

                  <div className="text-xs space-y-1">
                    <p className="text-slate-500">Traveler: <span className="font-bold text-slate-800">{b.customerName}</span></p>
                    <p className="text-slate-500">Party: <span className="font-bold text-slate-800">{b.numberOfAdults} Adults{b.numberOfChildren > 0 ? `, ${b.numberOfChildren} Children` : ''}</span></p>
                    <p className="text-slate-500">Contact: <span className="font-bold text-slate-800">{b.customerPhone}</span></p>
                  </div>

                  <div className="flex flex-col justify-between items-start md:items-end">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block md:text-right">Total Price</span>
                      <span className="text-2xl font-extrabold text-slate-950 font-display md:text-right block">
                        ৳{b.totalPrice.toLocaleString('en-US')}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate('package-details', { id: b.packageId, transportMode: b.transportMode })}
                      className="mt-3 text-xs text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Tour Itinerary</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {b.adminNotes && (
                  <div className="pt-3 border-t border-slate-100 text-xs bg-slate-50 p-3 rounded-xl">
                    <span className="font-bold text-slate-700">Operations Desk Update: </span>
                    <span className="text-slate-600">{b.adminNotes}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-slate-50 rounded-2xl p-14 text-center border border-slate-200">
            <Compass className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800 font-display">No Tour Reservations Found</h3>
            <p className="text-xs text-slate-500 mt-1 mb-6 max-w-sm mx-auto">
              {currentUser
                ? "You have not reserved any tour packages under your account yet."
                : "Enter your booking reference above or sign in to view your tour reservations."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {!currentUser && (
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="bg-slate-950 hover:bg-blue-600 text-white text-xs font-bold px-6 py-3 rounded-xl transition cursor-pointer"
                >
                  Sign In with Google
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate('packages')}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-6 py-3 rounded-xl transition cursor-pointer"
              >
                Browse Tour Catalog
              </button>
            </div>
          </div>
        )}

      </section>
    </div>
  );
};

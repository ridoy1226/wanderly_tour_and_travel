import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { StorageService } from '../services/storage';
import {
  TourPackage,
  Destination,
  Booking,
  BookingStatus,
  Enquiry,
  EnquiryStatus,
  ContactMessage,
  Testimonial,
  TeamMember,
  Subscriber,
  SiteSettings,
  WebsiteContent,
  PackageCategory,
  DestinationCategory,
  TravelMode
} from '../types';
import { getPackageAvailableSeats, getPackageTransportOptions, TRAVEL_MODE_LABELS } from '../utils/pricing';
import {
  LayoutDashboard,
  Package,
  MapPin,
  CalendarCheck,
  Users,
  MessageSquare,
  Mail,
  Star,
  UserCheck,
  Send,
  Settings,
  FileText,
  ShieldAlert,
  ShieldCheck,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Search,
  CheckCircle2,
  Clock,
  ArrowRight,
  Eye,
  LogOut,
  RefreshCw,
  ExternalLink
} from 'lucide-react';

interface AdminDashboardProps {
  onNavigate: (view: string, params?: any) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const { adminUser, currentUser, isAdmin, loginWithGoogle, logout } = useAuth();
  
  // Navigation active tab
  const [activeTab, setActiveTab] = useState<
    | 'overview'
    | 'packages'
    | 'destinations'
    | 'bookings'
    | 'customers'
    | 'enquiries'
    | 'messages'
    | 'testimonials'
    | 'team'
    | 'newsletter'
    | 'settings'
    | 'content'
    | 'profile'
  >('overview');

  // Trigger state refresh on updates
  const [refreshKey, setRefreshKey] = useState(0);
  const triggerRefresh = () => setRefreshKey(prev => prev + 1);

  // Data queries
  const stats = StorageService.getDashboardStats();
  const packages = StorageService.getPackages();
  const destinations = StorageService.getDestinations();
  const bookings = StorageService.getBookings();
  const enquiries = StorageService.getEnquiries();
  const messages = StorageService.getContactMessages();
  const testimonials = StorageService.getTestimonials(false); // all reviews, approved and unapproved
  const team = StorageService.getTeam();
  const subscribers = StorageService.getSubscribers();
  const settings = StorageService.getSiteSettings();
  const content = StorageService.getWebsiteContent();
  const logs = StorageService.getAdminLogs();

  // Modals state
  const [editingPackage, setEditingPackage] = useState<Partial<TourPackage> | null>(null);
  const [editingTransportTab, setEditingTransportTab] = useState<TravelMode>('bus');
  const [editingDestination, setEditingDestination] = useState<Partial<Destination> | null>(null);
  const [editingTeam, setEditingTeam] = useState<Partial<TeamMember> | null>(null);
  const [statusModalBooking, setStatusModalBooking] = useState<Booking | null>(null);
  const [newStatus, setNewStatus] = useState<BookingStatus>('confirmed');
  const [statusAdminNote, setStatusAdminNote] = useState('');

  // Editable settings & content state
  const [formSettings, setFormSettings] = useState<SiteSettings>(settings);
  const [formContent, setFormContent] = useState<WebsiteContent>(content);
  const [settingsSuccess, setSettingsSuccess] = useState(false);
  const [contentSuccess, setContentSuccess] = useState(false);

  useEffect(() => {
    setFormSettings(settings);
  }, [settings]);

  useEffect(() => {
    setFormContent(content);
  }, [content]);

  const [adminAuthError, setAdminAuthError] = useState<string | null>(null);
  const [adminAuthLoading, setAdminAuthLoading] = useState(false);
  const [copiedEmails, setCopiedEmails] = useState(false);

  // Admin Barrier Check: Require Google Sign-In with Admin privileges
  if (!isAdmin) {
    const handleGoogleAdminSignIn = async () => {
      setAdminAuthError(null);
      setAdminAuthLoading(true);
      const res = await loginWithGoogle('admin');
      setAdminAuthLoading(false);
      if (res.success && res.isAdmin) {
        triggerRefresh();
      } else if (res.error) {
        setAdminAuthError(res.error);
      }
    };

    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-10 max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-xl text-center">
          <div className="w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">Admin Portal Authentication</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
            Sign in with an authorized administrator Google account to access the management dashboard.
          </p>

          {currentUser && !isAdmin && (
            <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs p-3 rounded-xl mb-4 text-left">
              Currently signed in as <strong>{currentUser.email}</strong> (Customer). Please sign in with an authorized Admin Google account.
            </div>
          )}

          {adminAuthError && (
            <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs p-3 rounded-xl mb-4 text-left">
              {adminAuthError}
            </div>
          )}

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleGoogleAdminSignIn}
              disabled={adminAuthLoading}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white font-bold text-xs py-3 rounded-xl transition cursor-pointer flex items-center justify-center gap-2 shadow-md shadow-purple-500/20"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{adminAuthLoading ? 'Verifying Google Account...' : 'Sign In with Google'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs py-2.5 rounded-xl transition cursor-pointer"
            >
              Return to Public Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- HANDLERS ---
  const handleSavePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPackage) return;
    StorageService.savePackage(editingPackage, adminUser?.email);
    setEditingPackage(null);
    triggerRefresh();
  };

  const handleDeletePackage = (id: string) => {
    if (confirm('Are you sure you want to delete this package from the database?')) {
      StorageService.deletePackage(id, adminUser?.email);
      triggerRefresh();
    }
  };

  const handleSaveDestination = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDestination) return;
    StorageService.saveDestination(editingDestination, adminUser?.email);
    setEditingDestination(null);
    triggerRefresh();
  };

  const handleDeleteDestination = (id: string) => {
    if (confirm('Delete this destination? Packages linked to it will remain.')) {
      StorageService.deleteDestination(id, adminUser?.email);
      triggerRefresh();
    }
  };

  const handleUpdateBookingStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!statusModalBooking) return;
    StorageService.updateBookingStatus(statusModalBooking.id, newStatus, statusAdminNote, adminUser?.email);
    setStatusModalBooking(null);
    setStatusAdminNote('');
    triggerRefresh();
  };

  const handleApproveTestimonial = (id: string, approve: boolean) => {
    StorageService.setTestimonialApproval(id, approve, adminUser?.email);
    triggerRefresh();
  };

  const handleDeleteTestimonial = (id: string) => {
    if (confirm('Permanently delete review?')) {
      StorageService.deleteTestimonial(id, adminUser?.email);
      triggerRefresh();
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    StorageService.updateSiteSettings(formSettings, adminUser?.email);
    setSettingsSuccess(true);
    setTimeout(() => setSettingsSuccess(false), 4000);
    triggerRefresh();
  };

  const handleSaveContent = (e: React.FormEvent) => {
    e.preventDefault();
    StorageService.updateWebsiteContent(formContent, adminUser?.email);
    setContentSuccess(true);
    setTimeout(() => setContentSuccess(false), 4000);
    triggerRefresh();
  };

  return (
    <div className="min-h-screen bg-slate-100/70 flex flex-col lg:flex-row">
      
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-64 bg-slate-900 text-white shrink-0 p-5 flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex items-center gap-3 pb-6 border-b border-slate-800 mb-6">
            <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white shadow-md shadow-purple-600/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white leading-tight">Admin Console</h2>
              <span className="text-[10px] text-purple-300 font-bold uppercase tracking-wider">Super Administrator</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {[
              { id: 'overview', label: 'Dashboard Stats', icon: LayoutDashboard },
              { id: 'packages', label: 'Package CRUD', icon: Package, badge: packages.length },
              { id: 'destinations', label: 'Destination CRUD', icon: MapPin, badge: destinations.length },
              { id: 'bookings', label: 'Bookings', icon: CalendarCheck, badge: stats.pendingBookings ? `${stats.pendingBookings} new` : undefined },
              { id: 'customers', label: 'Customers', icon: Users },
              { id: 'enquiries', label: 'Tour Enquiries', icon: MessageSquare, badge: stats.newEnquiries || undefined },
              { id: 'messages', label: 'Contact Messages', icon: Mail, badge: stats.unreadMessages || undefined },
              { id: 'testimonials', label: 'Reviews Moderation', icon: Star, badge: testimonials.filter(t => !t.approved).length || undefined },
              { id: 'team', label: 'Team Members', icon: UserCheck },
              { id: 'newsletter', label: 'Subscribers', icon: Send },
              { id: 'settings', label: 'Site Settings', icon: Settings },
              { id: 'content', label: 'CMS Content', icon: FileText },
              { id: 'profile', label: 'Admin Profile & Logs', icon: ShieldCheck },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    isActive
                      ? 'bg-purple-600 text-white font-bold shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-purple-500/20 text-purple-300'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer info */}
        <div className="pt-6 border-t border-slate-800 mt-6 space-y-2">
          <div className="text-[11px] text-slate-400">
            Logged as: <strong className="text-white">{adminUser?.email}</strong>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="w-full text-xs text-slate-300 hover:text-white flex items-center justify-between py-1.5 cursor-pointer"
          >
            <span>Exit to Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => { logout(); onNavigate('home'); }}
            className="w-full text-xs text-rose-400 hover:text-rose-300 flex items-center justify-between py-1.5 cursor-pointer"
          >
            <span>Sign Out Admin</span>
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Main Dashboard Canvas */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        
        {/* ========================================================================= */}
        {/* 1. OVERVIEW / DASHBOARD STATS */}
        {/* ========================================================================= */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Dashboard Overview</h1>
                <p className="text-xs text-slate-500 mt-0.5">Live metrics and management summary for Wanderly Travel Co.</p>
              </div>
              <button
                type="button"
                onClick={triggerRefresh}
                className="bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold px-3.5 py-2 rounded-xl border border-slate-200 transition flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Refresh Data</span>
              </button>
            </div>

            {/* Stat Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Total Bookings
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-extrabold text-slate-900">{stats.totalBookings}</span>
                  {stats.pendingBookings > 0 && (
                    <span className="bg-amber-100 text-amber-800 text-[11px] font-bold px-2 py-0.5 rounded-full">
                      {stats.pendingBookings} pending
                    </span>
                  )}
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Confirmed Revenue
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600">
                    ৳{stats.totalRevenue.toLocaleString('en-US')}
                  </span>
                  <span className="text-xs text-slate-400 font-bold">BDT</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Active Tour Packages
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-extrabold text-blue-600">{stats.activePackages}</span>
                  <span className="text-xs text-slate-400 font-medium">of {packages.length} total</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  New Enquiries & Msgs
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-extrabold text-purple-600">
                    {stats.newEnquiries + stats.unreadMessages}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">Unread</span>
                </div>
              </div>

            </div>

            {/* Recent Bookings and Quick Audit Log */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="text-base font-extrabold text-slate-900">Recent Tour Bookings</h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('bookings')}
                    className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                  >
                    View All →
                  </button>
                </div>

                <div className="space-y-3">
                  {bookings.slice(0, 4).map((b) => (
                    <div key={b.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                      <div>
                        <strong className="text-slate-900 block text-sm">{b.packageName}</strong>
                        <span className="text-slate-500">{b.customerName} • {b.bookingReference}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-extrabold text-slate-900 block">৳{b.totalPrice.toLocaleString('en-US')}</span>
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          b.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' :
                          b.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {b.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity Audit Trail */}
              <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="text-base font-extrabold text-slate-900">Admin Audit Logs</h3>
                  <span className="text-xs text-slate-400">Pillar 2 & 4</span>
                </div>

                {logs.length > 0 ? (
                  <div className="space-y-2 max-h-72 overflow-y-auto">
                    {logs.slice(0, 6).map((log) => (
                      <div key={log.id} className="text-xs p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                        <div className="flex justify-between font-semibold text-slate-800">
                          <span className="text-purple-700 uppercase text-[10px]">{log.action}</span>
                          <span className="text-slate-400 text-[10px]">{new Date(log.timestamp).toLocaleTimeString()}</span>
                        </div>
                        <p className="text-slate-600 mt-0.5 line-clamp-1">{log.details}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">No admin actions recorded yet.</p>
                )}
              </div>

            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 2. PACKAGES CRUD */}
        {/* ========================================================================= */}
        {activeTab === 'packages' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">Package CRUD Management</h1>
                <p className="text-xs text-slate-500">Create, edit, toggle published status, and adjust BDT rates</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingTransportTab('bus');
                  setEditingPackage({
                    name: '',
                    destinationId: destinations[0]?.id || 'dest-coxs-bazar',
                    destinationName: destinations[0]?.name || "Cox's Bazar",
                    category: 'Beach',
                    durationDays: 3,
                    durationNights: 2,
                    currentPrice: 15000,
                    originalPrice: 18000,
                    availableSeats: 12,
                    featured: false,
                    published: true,
                    currency: 'BDT',
                    description: 'Comprehensive travel itinerary with verified accommodations and tours.',
                    inclusions: ['Resort stay', 'Daily breakfast', 'All local transports'],
                    exclusions: ['Personal camera fees']
                  });
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>+ Add Tour Package</span>
              </button>
            </div>

            {/* Packages Table */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Package</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Duration</th>
                    <th className="p-4">Rate (BDT)</th>
                    <th className="p-4">Seats</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {packages.map((pkg) => (
                    <tr key={pkg.id} className="hover:bg-slate-50/70 transition">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={pkg.mainImage} alt="" className="w-12 h-12 rounded-lg object-cover shrink-0" />
                          <div>
                            <strong className="text-slate-900 text-sm block">{pkg.name}</strong>
                            <span className="text-slate-400">{pkg.destinationName}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-semibold">
                          {pkg.category}
                        </span>
                      </td>
                      <td className="p-4 text-slate-700 font-medium">
                        {pkg.durationDays}D / {pkg.durationNights}N
                      </td>
                      <td className="p-4">
                        <strong className="text-blue-600 font-extrabold text-sm block">
                          From ৳{Math.min(...getPackageTransportOptions(pkg).map(o => o.price)).toLocaleString('en-US')}
                        </strong>
                        <div className="text-[10px] text-slate-500 mt-0.5 space-x-1.5">
                          {getPackageTransportOptions(pkg).map(opt => (
                            <span key={opt.mode}>
                              {opt.mode.toUpperCase()}: ৳{opt.price.toLocaleString('en-US')}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="p-4 text-slate-700">
                        <div className="space-y-0.5 text-[11px] font-bold">
                          {getPackageTransportOptions(pkg).map(opt => (
                            <div key={opt.mode} className="whitespace-nowrap">
                              <span className="text-slate-400">{opt.mode.toUpperCase()}:</span>{' '}
                              <span className="text-slate-800">{getPackageAvailableSeats(pkg, opt.mode)}</span>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                          pkg.published ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {pkg.published ? 'Live' : 'Draft'}
                        </span>
                        {pkg.featured && (
                          <span className="ml-1 bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold uppercase text-[10px]">
                            Featured
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingTransportTab('bus');
                              setEditingPackage({ ...pkg });
                            }}
                            className="p-1.5 hover:bg-blue-50 text-blue-600 rounded-lg transition cursor-pointer"
                            title="Edit Package"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeletePackage(pkg.id)}
                            className="p-1.5 hover:bg-rose-50 text-rose-600 rounded-lg transition cursor-pointer"
                            title="Delete Package"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 3. DESTINATION CRUD */}
        {/* ========================================================================= */}
        {activeTab === 'destinations' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">Destination CRUD Management</h1>
                <p className="text-xs text-slate-500">Manage domestic (Bangladesh) and international getaways</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingDestination({
                  name: '',
                  country: 'Bangladesh',
                  category: 'Bangladesh',
                  tagline: '',
                  description: '',
                  image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
                  featured: false,
                  published: true
                })}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>+ Add Destination</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {destinations.map((dest) => (
                <div key={dest.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="relative h-44">
                      <img src={dest.image} alt="" className="w-full h-full object-cover" />
                      <div className="absolute top-2 left-2 bg-slate-950/70 text-white font-bold text-[10px] px-2 py-0.5 rounded">
                        {dest.category}
                      </div>
                    </div>
                    <div className="p-5">
                      <span className="text-xs font-semibold text-blue-600">{dest.country}</span>
                      <h3 className="text-base font-bold text-slate-900 mt-0.5">{dest.name}</h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">{dest.description}</p>
                    </div>
                  </div>
                  <div className="p-5 pt-0 border-t border-slate-100 flex justify-between items-center text-xs">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      dest.published ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {dest.published ? 'Published' : 'Draft'}
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingDestination({ ...dest })}
                        className="p-1 text-blue-600 hover:bg-blue-50 rounded cursor-pointer"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteDestination(dest.id)}
                        className="p-1 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 4. BOOKINGS MANAGEMENT */}
        {/* ========================================================================= */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">Booking Management</h1>
              <p className="text-xs text-slate-500">Confirm, complete, or cancel passenger reservations with BDT price validation</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Reference</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Package</th>
                    <th className="p-4">Date & Pax</th>
                    <th className="p-4">Total (BDT)</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Update Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50/70 transition">
                      <td className="p-4 font-mono font-bold text-blue-600">
                        {b.bookingReference}
                      </td>
                      <td className="p-4">
                        <strong className="text-slate-900 block">{b.customerName}</strong>
                        <span className="text-slate-400">{b.customerPhone}</span>
                      </td>
                      <td className="p-4 font-semibold text-slate-800">
                        <div>{b.packageName}</div>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-bold">
                          {b.transportLabel || (b.transportMode ? TRAVEL_MODE_LABELS[b.transportMode] : 'By Bus')}
                        </span>
                      </td>
                      <td className="p-4 text-slate-600">
                        <div>{b.travelDate}</div>
                        <div className="text-[10px] text-slate-400">
                          {b.numberOfAdults} Adults{b.numberOfChildren > 0 ? `, ${b.numberOfChildren} Kids` : ''}
                        </div>
                      </td>
                      <td className="p-4 font-extrabold text-slate-900">
                        ৳{b.totalPrice.toLocaleString('en-US')}
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                          b.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' :
                          b.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                          b.status === 'cancelled' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setStatusModalBooking(b);
                            setNewStatus(b.status);
                            setStatusAdminNote(b.adminNotes || '');
                          }}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3 py-1.5 rounded-lg text-xs cursor-pointer"
                        >
                          Change Status
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 5. CUSTOMER MANAGEMENT */}
        {/* ========================================================================= */}
        {activeTab === 'customers' && (() => {
          const registeredCustomers = StorageService.getRegisteredCustomers();
          return (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">Customer Management</h1>
                <p className="text-xs text-slate-500">Registered Firebase travelers and live reservation history</p>
              </div>

              {registeredCustomers.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {registeredCustomers.map((cust) => {
                    const custBookingsCount = bookings.filter(
                      (b) => b.userId === cust.userId || b.customerEmail.toLowerCase() === cust.email.toLowerCase()
                    ).length;
                    return (
                      <div key={cust.userId} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm shrink-0">
                            {cust.fullName.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-sm font-bold text-slate-900 truncate">{cust.fullName}</h3>
                            <span className="text-[11px] text-slate-400">{cust.city || 'Dhaka'}, Bangladesh</span>
                          </div>
                        </div>
                        <div className="text-xs space-y-1 text-slate-600 pt-2 border-t border-slate-100">
                          <div className="truncate">Email: <strong className="text-slate-800">{cust.email}</strong></div>
                          <div>Phone: <strong className="text-slate-800">{cust.phone || 'Not provided'}</strong></div>
                          <div>Reservations Placed: <strong className="text-blue-600">{custBookingsCount}</strong></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white p-10 rounded-2xl border border-slate-200 text-center text-xs text-slate-500">
                  No registered customer accounts synced from Cloud Firestore yet. Customers appear here automatically when they sign in with Google.
                </div>
              )}
            </div>
          );
        })()}

        {/* ========================================================================= */}
        {/* 6. TOUR ENQUIRIES */}
        {/* ========================================================================= */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">Enquiry Management</h1>
              <p className="text-xs text-slate-500">Leads and inquiries for custom tour itineraries</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Package</th>
                    <th className="p-4">Pax / Date</th>
                    <th className="p-4">Note</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {enquiries.map((enq) => (
                    <tr key={enq.id} className="hover:bg-slate-50/70 transition">
                      <td className="p-4">
                        <strong className="text-slate-900 block">{enq.customerName}</strong>
                        <span className="text-slate-400">{enq.phone} • {enq.email}</span>
                      </td>
                      <td className="p-4 font-semibold text-blue-600">
                        <div>{enq.packageName}</div>
                        {enq.transportMode && (
                          <span className="inline-block mt-1 px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">
                            {TRAVEL_MODE_LABELS[enq.transportMode]}
                            {enq.estimatedUnitPrice ? ` (৳${enq.estimatedUnitPrice.toLocaleString('en-US')})` : ''}
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-slate-700">
                        {enq.numberOfTravelers} travelers • {enq.preferredDate || 'Flexible'}
                      </td>
                      <td className="p-4 text-slate-600 max-w-xs truncate">
                        {enq.note || 'No notes'}
                      </td>
                      <td className="p-4">
                        <select
                          value={enq.status}
                          onChange={(e) => {
                            StorageService.updateEnquiryStatus(enq.id, e.target.value as EnquiryStatus, adminUser?.email);
                            triggerRefresh();
                          }}
                          className="px-2 py-1 rounded border border-slate-200 text-xs font-semibold bg-white"
                        >
                          <option value="new">New</option>
                          <option value="in-progress">In-Progress</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm('Delete enquiry?')) {
                              StorageService.deleteEnquiry(enq.id, adminUser?.email);
                              triggerRefresh();
                            }
                          }}
                          className="p-1 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 7. CONTACT MESSAGES */}
        {/* ========================================================================= */}
        {activeTab === 'messages' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">Contact Message Management</h1>
              <p className="text-xs text-slate-500">Public messages submitted via the Contact Us page</p>
            </div>

            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`bg-white rounded-2xl p-6 border transition ${
                    !msg.read ? 'border-blue-400 shadow-sm bg-blue-50/20' : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slate-900 text-sm">{msg.fullName}</h3>
                      <span className="text-xs text-slate-400">({msg.email} • {msg.phone})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-bold uppercase">
                        {msg.subject}
                      </span>
                      <span className="text-xs text-slate-400">
                        {new Date(msg.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
                    {msg.message}
                  </p>

                  <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => {
                        StorageService.markMessageRead(msg.id, !msg.read);
                        triggerRefresh();
                      }}
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer"
                    >
                      {msg.read ? 'Mark as Unread' : 'Mark as Read'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        StorageService.deleteContactMessage(msg.id);
                        triggerRefresh();
                      }}
                      className="text-xs text-rose-600 hover:bg-rose-50 px-3 py-1.5 rounded-lg cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 8. TESTIMONIAL MODERATION */}
        {/* ========================================================================= */}
        {activeTab === 'testimonials' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">Testimonial Moderation</h1>
              <p className="text-xs text-slate-500">Approve or reject customer reviews before public display</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map((test) => (
                <div key={test.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{test.customerName}</h4>
                        <span className="text-xs text-slate-400">{test.customerTitle || 'Customer'}</span>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        test.approved ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {test.approved ? 'Approved (Live)' : 'Pending Moderation'}
                      </span>
                    </div>

                    <div className="flex text-amber-400 text-xs mb-3">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed italic mb-4">
                      "{test.reviewText}"
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
                    <button
                      type="button"
                      onClick={() => handleDeleteTestimonial(test.id)}
                      className="text-rose-600 hover:underline cursor-pointer"
                    >
                      Delete
                    </button>

                    <button
                      type="button"
                      onClick={() => handleApproveTestimonial(test.id, !test.approved)}
                      className={`font-bold px-3 py-1.5 rounded-lg cursor-pointer ${
                        test.approved
                          ? 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                          : 'bg-emerald-600 text-white hover:bg-emerald-700'
                      }`}
                    >
                      {test.approved ? 'Reject / Unpublish' : 'Approve & Publish'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 9. TEAM MANAGEMENT */}
        {/* ========================================================================= */}
        {activeTab === 'team' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">Team Management</h1>
                <p className="text-xs text-slate-500">Staff, licensed tour guides, and leadership roster</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingTeam({ name: '', designation: '', bio: '', photo: '' })}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Member</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {team.map((m) => (
                <div key={m.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs text-center flex flex-col justify-between">
                  <div>
                    <img src={m.photo} alt="" className="w-24 h-24 rounded-full mx-auto object-cover mb-4 border-2 border-slate-100" />
                    <h3 className="font-bold text-slate-900 text-sm">{m.name}</h3>
                    <p className="text-xs font-semibold text-blue-600 mb-2">{m.designation}</p>
                    <p className="text-xs text-slate-500 line-clamp-3">{m.bio}</p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingTeam({ ...m })}
                      className="p-1 text-blue-600 hover:bg-blue-50 rounded cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('Delete member?')) {
                          StorageService.deleteTeamMember(m.id, adminUser?.email);
                          triggerRefresh();
                        }
                      }}
                      className="p-1 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 10. NEWSLETTER SUBSCRIBERS */}
        {/* ========================================================================= */}
        {activeTab === 'newsletter' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">Newsletter Subscribers</h1>
                <p className="text-xs text-slate-500">{subscribers.length} total email subscribers</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const emails = subscribers.map(s => s.email).join(', ');
                  navigator.clipboard.writeText(emails);
                  setCopiedEmails(true);
                  setTimeout(() => setCopiedEmails(false), 2500);
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2 rounded-xl transition cursor-pointer"
              >
                {copiedEmails ? `Copied ${subscribers.length} Emails!` : 'Copy All Emails'}
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Email Address</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Subscribed At</th>
                    <th className="p-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {subscribers.map((sub) => (
                    <tr key={sub.id} className="hover:bg-slate-50 transition">
                      <td className="p-4 font-bold text-slate-900">{sub.email}</td>
                      <td className="p-4">
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                          {sub.status}
                        </span>
                      </td>
                      <td className="p-4 text-slate-500">
                        {new Date(sub.subscribedAt).toLocaleDateString()}
                      </td>
                      <td className="p-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            StorageService.deleteSubscriber(sub.id);
                            triggerRefresh();
                          }}
                          className="text-rose-600 hover:bg-rose-50 p-1 rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 11. WEBSITE SETTINGS */}
        {/* ========================================================================= */}
        {activeTab === 'settings' && (
          <div className="max-w-3xl space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">Website Global Settings</h1>
              <p className="text-xs text-slate-500">Update company phone, WhatsApp hotline, and Dhaka headquarters address</p>
            </div>

            {settingsSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3.5 rounded-xl flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Site settings updated across the system!</span>
              </div>
            )}

            <form onSubmit={handleSaveSettings} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Company / Brand Name</label>
                <input
                  type="text"
                  value={formSettings.siteName}
                  onChange={(e) => setFormSettings({ ...formSettings, siteName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Hotline Phone</label>
                  <input
                    type="text"
                    value={formSettings.phone}
                    onChange={(e) => setFormSettings({ ...formSettings, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">WhatsApp Business</label>
                  <input
                    type="text"
                    value={formSettings.whatsapp}
                    onChange={(e) => setFormSettings({ ...formSettings, whatsapp: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Contact Email</label>
                <input
                  type="email"
                  value={formSettings.email}
                  onChange={(e) => setFormSettings({ ...formSettings, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Office Address (Dhaka, Bangladesh)</label>
                <input
                  type="text"
                  value={formSettings.officeAddress}
                  onChange={(e) => setFormSettings({ ...formSettings, officeAddress: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Working Hours</label>
                <input
                  type="text"
                  value={formSettings.workingHours}
                  onChange={(e) => setFormSettings({ ...formSettings, workingHours: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  required
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl transition cursor-pointer"
                >
                  Save Settings
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 12. CMS CONTENT MANAGEMENT */}
        {/* ========================================================================= */}
        {activeTab === 'content' && (
          <div className="max-w-3xl space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">Content Management System</h1>
              <p className="text-xs text-slate-500">Edit homepage hero banner, Bangladesh story, and legal policy</p>
            </div>

            {contentSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3.5 rounded-xl flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Website content published!</span>
              </div>
            )}

            <form onSubmit={handleSaveContent} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Hero Main Subheading</label>
                <textarea
                  value={formContent.heroSubheading}
                  onChange={(e) => setFormContent({ ...formContent, heroSubheading: e.target.value })}
                  rows={2}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">About Story (Our Mission)</label>
                <textarea
                  value={formContent.aboutStory}
                  onChange={(e) => setFormContent({ ...formContent, aboutStory: e.target.value })}
                  rows={4}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Cancellation & Refund Policy</label>
                <textarea
                  value={formContent.cancellationPolicy}
                  onChange={(e) => setFormContent({ ...formContent, cancellationPolicy: e.target.value })}
                  rows={4}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  required
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl transition cursor-pointer"
                >
                  Publish Content Changes
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 13. ADMIN PROFILE & AUDIT LOGS */}
        {/* ========================================================================= */}
        {activeTab === 'profile' && (
          <div className="max-w-4xl space-y-8">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">Admin Profile & Access Control</h1>
              <p className="text-xs text-slate-500">Administrator role privileges and immutable audit log</p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-purple-600 text-white font-bold flex items-center justify-center text-xl shadow-md">
                  {adminUser?.fullName?.charAt(0) || 'A'}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{adminUser?.fullName}</h3>
                  <p className="text-xs text-purple-600 font-bold uppercase">{adminUser?.role} • Active</p>
                  <p className="text-xs text-slate-500 mt-0.5">{adminUser?.email}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-base font-extrabold text-slate-900">System Activity Audit Trail</h3>
              <p className="text-xs text-slate-500">Logs every administrative mutation (Testing Pillar 2.14 & 4.3)</p>
              
              <div className="space-y-2">
                {logs.map((log) => (
                  <div key={log.id} className="text-xs p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-purple-700 uppercase text-[10px] mr-2">[{log.action}]</span>
                      <strong className="text-slate-800">{log.targetCollection}</strong>: {log.details}
                    </div>
                    <span className="text-[10px] text-slate-400 shrink-0 ml-4">{new Date(log.timestamp).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Package Edit/Add Modal */}
      {editingPackage && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-extrabold text-slate-900 mb-4">
              {editingPackage.id ? 'Edit Tour Package' : 'Create New Tour Package'}
            </h3>
            <form onSubmit={handleSavePackage} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Package Name *</label>
                <input
                  type="text"
                  value={editingPackage.name}
                  onChange={(e) => setEditingPackage({ ...editingPackage, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Destination *</label>
                  <select
                    value={editingPackage.destinationId}
                    onChange={(e) => {
                      const d = destinations.find(x => x.id === e.target.value);
                      setEditingPackage({
                        ...editingPackage,
                        destinationId: e.target.value,
                        destinationName: d ? d.name : editingPackage.destinationName
                      });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {destinations.map(d => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Category</label>
                  <select
                    value={editingPackage.category}
                    onChange={(e) => setEditingPackage({ ...editingPackage, category: e.target.value as PackageCategory })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {['Beach', 'Mountain', 'City', 'Adventure', 'Culture'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Base Rate (BDT) *</label>
                  <input
                    type="number"
                    value={editingPackage.currentPrice}
                    onChange={(e) => setEditingPackage({ ...editingPackage, currentPrice: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Original Rate</label>
                  <input
                    type="number"
                    value={editingPackage.originalPrice}
                    onChange={(e) => setEditingPackage({ ...editingPackage, originalPrice: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Seats Available</label>
                  <input
                    type="number"
                    value={editingPackage.availableSeats}
                    onChange={(e) => setEditingPackage({ ...editingPackage, availableSeats: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    required
                  />
                </div>
              </div>

              {/* Dynamic Travel Mode Configuration (Price, Seats & Itinerary per Mode) */}
              {(() => {
                const currentOpts = getPackageTransportOptions(editingPackage as TourPackage);
                const activeOpt = currentOpts.find(o => o.mode === editingTransportTab) || currentOpts[0];

                const updateActiveOption = (patch: Partial<typeof activeOpt>) => {
                  const updatedOpts = currentOpts.map(o =>
                    o.mode === editingTransportTab ? { ...o, ...patch } : o
                  );
                  setEditingPackage({
                    ...editingPackage,
                    transportOptions: updatedOpts,
                  });
                };

                return (
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-slate-700 uppercase text-[10px] tracking-wider">
                        Per-Mode Price, Seats & Itinerary
                      </span>
                      <div className="flex gap-1 bg-white p-1 rounded-xl border border-slate-200">
                        {(['bus', 'train', 'air'] as TravelMode[]).map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setEditingTransportTab(mode)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                              editingTransportTab === mode
                                ? 'bg-blue-600 text-white'
                                : 'text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            {TRAVEL_MODE_LABELS[mode]}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                          {activeOpt.label} Price (BDT)
                        </label>
                        <input
                          type="number"
                          value={activeOpt.price}
                          onChange={(e) => updateActiveOption({ price: Number(e.target.value) })}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold bg-white"
                          required
                        />
                      </div>
                      <div>
                        <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                          {activeOpt.label} Available Seats
                        </label>
                        <input
                          type="number"
                          min="0"
                          value={activeOpt.availableSeats ?? 10}
                          onChange={(e) => updateActiveOption({ availableSeats: Number(e.target.value) })}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold bg-white"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                        {activeOpt.label} Highlight Note
                      </label>
                      <input
                        type="text"
                        value={activeOpt.note || ''}
                        onChange={(e) => updateActiveOption({ note: e.target.value })}
                        placeholder="e.g. AC Sleeper Coach / Scenic Express Rail / Round-Trip Flight"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>

                    <div className="pt-2 border-t border-slate-200/80 space-y-2.5">
                      <span className="font-bold text-blue-700 uppercase text-[10px] tracking-wider block">
                        Assigned Tour Guide ({activeOpt.label})
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                            Guide Name
                          </label>
                          <input
                            type="text"
                            value={activeOpt.tourGuideName || ''}
                            onChange={(e) => updateActiveOption({ tourGuideName: e.target.value })}
                            placeholder="e.g. Rezaul Karim"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                          />
                        </div>
                        <div>
                          <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                            Guide Role / Specialty
                          </label>
                          <input
                            type="text"
                            value={activeOpt.tourGuideRole || ''}
                            onChange={(e) => updateActiveOption({ tourGuideRole: e.target.value })}
                            placeholder="e.g. Senior Highway & Overland Escort"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                          />
                        </div>
                        <div>
                          <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                            Guide Phone / WhatsApp
                          </label>
                          <input
                            type="text"
                            value={activeOpt.tourGuidePhone || ''}
                            onChange={(e) => updateActiveOption({ tourGuidePhone: e.target.value })}
                            placeholder="+880 1711-000000"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                          />
                        </div>
                        <div>
                          <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                            Guide Photo URL
                          </label>
                          <input
                            type="url"
                            value={activeOpt.tourGuidePhoto || ''}
                            onChange={(e) => updateActiveOption({ tourGuidePhoto: e.target.value })}
                            placeholder="https://..."
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                          Guide Responsibilities / Bio
                        </label>
                        <textarea
                          rows={2}
                          value={activeOpt.tourGuideBio || ''}
                          onChange={(e) => updateActiveOption({ tourGuideBio: e.target.value })}
                          placeholder={`Describe how this guide assists ${activeOpt.label} travelers...`}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                        />
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200/80 space-y-2.5">
                      <span className="font-bold text-amber-700 uppercase text-[10px] tracking-wider block">
                        Hotel Stay Info &amp; Details ({activeOpt.label})
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                            Hotel / Resort Name
                          </label>
                          <input
                            type="text"
                            value={activeOpt.hotelName || ''}
                            onChange={(e) => updateActiveOption({ hotelName: e.target.value })}
                            placeholder="e.g. Ocean Paradise Hotel & Resort"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                          />
                        </div>
                        <div>
                          <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                            Hotel Rating / Category
                          </label>
                          <input
                            type="text"
                            value={activeOpt.hotelCategory || ''}
                            onChange={(e) => updateActiveOption({ hotelCategory: e.target.value })}
                            placeholder="e.g. 4★ Premium Sea-View Resort"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                          />
                        </div>
                        <div>
                          <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                            Room Type
                          </label>
                          <input
                            type="text"
                            value={activeOpt.hotelRoomType || ''}
                            onChange={(e) => updateActiveOption({ hotelRoomType: e.target.value })}
                            placeholder="e.g. Premier Sea-Facing Balcony Room"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                          />
                        </div>
                        <div>
                          <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                            Location / Distance
                          </label>
                          <input
                            type="text"
                            value={activeOpt.hotelLocation || ''}
                            onChange={(e) => updateActiveOption({ hotelLocation: e.target.value })}
                            placeholder="e.g. Kolatoli Marine Drive"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                          />
                        </div>
                        <div>
                          <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                            Check-in / Check-out
                          </label>
                          <input
                            type="text"
                            value={activeOpt.hotelCheckInOut || ''}
                            onChange={(e) => updateActiveOption({ hotelCheckInOut: e.target.value })}
                            placeholder="Check-in: 1:00 PM · Check-out: 11:00 AM"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                          />
                        </div>
                        <div>
                          <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                            Hotel Photo URL
                          </label>
                          <input
                            type="url"
                            value={activeOpt.hotelPhoto || ''}
                            onChange={(e) => updateActiveOption({ hotelPhoto: e.target.value })}
                            placeholder="https://..."
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                          Hotel Amenities (comma-separated)
                        </label>
                        <input
                          type="text"
                          value={activeOpt.hotelAmenities || ''}
                          onChange={(e) => updateActiveOption({ hotelAmenities: e.target.value })}
                          placeholder="Daily Buffet Breakfast, Swimming Pool, Free Wi-Fi"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                          Hotel Details &amp; Description
                        </label>
                        <textarea
                          rows={2}
                          value={activeOpt.hotelDescription || ''}
                          onChange={(e) => updateActiveOption({ hotelDescription: e.target.value })}
                          placeholder={`Accommodation details for ${activeOpt.label} travelers...`}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                        />
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200/80">
                      <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                        {activeOpt.label} Unique Mode Benefits (one per line)
                      </label>
                      <textarea
                        rows={3}
                        value={(activeOpt.modeBenefits || []).join('\n')}
                        onChange={(e) =>
                          updateActiveOption({
                            modeBenefits: e.target.value
                              .split('\n')
                              .map((line) => line.trim())
                              .filter(Boolean),
                          })
                        }
                        placeholder={`List unique benefits when choosing ${activeOpt.label}...`}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-slate-600 block mb-1 text-[11px]">
                        {activeOpt.label} Package Itinerary & Overview
                      </label>
                      <textarea
                        rows={4}
                        value={activeOpt.itineraryOverview || ''}
                        onChange={(e) => updateActiveOption({ itineraryOverview: e.target.value })}
                        placeholder={`Tailored itinerary and overview when traveling ${activeOpt.label}...`}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                  </div>
                );
              })()}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Days</label>
                  <input
                    type="number"
                    value={editingPackage.durationDays}
                    onChange={(e) => setEditingPackage({ ...editingPackage, durationDays: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Nights</label>
                  <input
                    type="number"
                    value={editingPackage.durationNights}
                    onChange={(e) => setEditingPackage({ ...editingPackage, durationNights: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Cover Image URL</label>
                <input
                  type="url"
                  value={editingPackage.mainImage}
                  onChange={(e) => setEditingPackage({ ...editingPackage, mainImage: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Overview Description</label>
                <textarea
                  value={editingPackage.description}
                  onChange={(e) => setEditingPackage({ ...editingPackage, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingPackage.published}
                    onChange={(e) => setEditingPackage({ ...editingPackage, published: e.target.checked })}
                    className="rounded"
                  />
                  <span className="font-semibold text-slate-700">Published to public website</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingPackage.featured}
                    onChange={(e) => setEditingPackage({ ...editingPackage, featured: e.target.checked })}
                    className="rounded"
                  />
                  <span className="font-semibold text-slate-700">Featured package</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingPackage(null)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-xl"
                >
                  Save Package
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Destination Edit/Add Modal */}
      {editingDestination && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl">
            <h3 className="text-xl font-extrabold text-slate-900 mb-4">
              {editingDestination.id ? 'Edit Destination' : 'Add Destination'}
            </h3>
            <form onSubmit={handleSaveDestination} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Destination Name *</label>
                <input
                  type="text"
                  value={editingDestination.name}
                  onChange={(e) => setEditingDestination({ ...editingDestination, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Country *</label>
                  <input
                    type="text"
                    value={editingDestination.country}
                    onChange={(e) => setEditingDestination({ ...editingDestination, country: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Category</label>
                  <select
                    value={editingDestination.category}
                    onChange={(e) => setEditingDestination({ ...editingDestination, category: e.target.value as DestinationCategory })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {['Bangladesh', 'Islands', 'Asia', 'Europe', 'Middle East'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Tagline</label>
                <input
                  type="text"
                  value={editingDestination.tagline}
                  onChange={(e) => setEditingDestination({ ...editingDestination, tagline: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Image URL</label>
                <input
                  type="url"
                  value={editingDestination.image}
                  onChange={(e) => setEditingDestination({ ...editingDestination, image: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Description</label>
                <textarea
                  value={editingDestination.description}
                  onChange={(e) => setEditingDestination({ ...editingDestination, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingDestination(null)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-xl"
                >
                  Save Destination
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Booking Status Update Modal */}
      {statusModalBooking && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl">
            <h3 className="text-lg font-extrabold text-slate-900 mb-1">
              Update Booking: {statusModalBooking.bookingReference}
            </h3>
            <p className="text-xs text-slate-500 mb-4">{statusModalBooking.customerName} • {statusModalBooking.packageName}</p>

            <form onSubmit={handleUpdateBookingStatus} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Status Transition</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as BookingStatus)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold bg-white"
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed (Seat Allocated)</option>
                  <option value="completed">Completed (Trip Finished)</option>
                  <option value="cancelled">Cancelled (Replenish Seats)</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Coordinator Notes</label>
                <textarea
                  value={statusAdminNote}
                  onChange={(e) => setStatusAdminNote(e.target.value)}
                  placeholder="e.g. Verified by Dhaka desk. bKash TRX recorded."
                  rows={3}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStatusModalBooking(null)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-xl"
                >
                  Save Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Team Member Edit Modal */}
      {editingTeam && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl">
            <h3 className="text-lg font-extrabold text-slate-900 mb-4">
              {editingTeam.id ? 'Edit Team Member' : 'Add Team Member'}
            </h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              StorageService.saveTeamMember(editingTeam, adminUser?.email);
              setEditingTeam(null);
              triggerRefresh();
            }} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Name</label>
                <input
                  type="text"
                  value={editingTeam.name}
                  onChange={(e) => setEditingTeam({ ...editingTeam, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  required
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Designation</label>
                <input
                  type="text"
                  value={editingTeam.designation}
                  onChange={(e) => setEditingTeam({ ...editingTeam, designation: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  required
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Photo URL</label>
                <input
                  type="url"
                  value={editingTeam.photo}
                  onChange={(e) => setEditingTeam({ ...editingTeam, photo: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 uppercase block mb-1">Bio</label>
                <textarea
                  value={editingTeam.bio}
                  onChange={(e) => setEditingTeam({ ...editingTeam, bio: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingTeam(null)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-xl"
                >
                  Save Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

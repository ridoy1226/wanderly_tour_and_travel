import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Compass,
  Calendar,
  User,
  ShieldCheck,
  Menu,
  X,
  LogOut,
  ChevronDown,
  ArrowRight
} from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, params?: any) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const { currentUser, isAdmin, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'destinations', label: 'Destinations' },
    { id: 'packages', label: 'Tour Packages' },
    { id: 'about', label: 'About' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-slate-200/70 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-8">
          
          {/* Zone 1: Brand Wordmark (Single Text Element with subtle icon) */}
          <div
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-950 text-white flex items-center justify-center shadow-sm group-hover:bg-blue-600 transition-colors duration-300">
              <Compass className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45" />
            </div>
            <div className="flex items-baseline">
              <span className="text-xl font-extrabold tracking-tight text-slate-950 font-display">
                Wanderly
              </span>
              <span className="text-xl font-bold text-blue-600">.</span>
            </div>
          </div>

          {/* Zone 2: Clean 4–5 Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = currentView === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`px-3.5 py-2 rounded-lg text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-blue-600 bg-blue-50/80 font-bold'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/60'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Actions, Auth & Admin */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            {/* My Bookings link */}
            <button
              type="button"
              onClick={() => onNavigate('my-bookings')}
              className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                currentView === 'my-bookings'
                  ? 'bg-blue-50 text-blue-700 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>My Bookings</span>
            </button>

            {/* Admin Switcher */}
            {isAdmin ? (
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-lg transition shadow-xs cursor-pointer ${
                  currentView.startsWith('admin')
                    ? 'bg-purple-700 text-white'
                    : 'bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200/80'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-purple-600" />
                <span>Admin Dashboard</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('admin-login')}
                className="flex items-center gap-1 text-xs text-slate-500 hover:text-purple-700 px-2.5 py-1.5 rounded-lg transition cursor-pointer hover:bg-purple-50/60"
                title="Admin Portal Access"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400 hover:text-purple-600" />
                <span>Admin</span>
              </button>
            )}

            {/* Customer Auth Account or Sign In */}
            {currentUser ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-slate-200/80 hover:border-slate-300 hover:bg-slate-50 transition cursor-pointer"
                >
                  <div className="w-7 h-7 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
                    {currentUser.fullName.charAt(0)}
                  </div>
                  <span className="text-xs font-semibold text-slate-800 max-w-[100px] truncate">
                    {currentUser.fullName.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl py-2 z-50 border border-slate-100 overflow-hidden">
                    <div className="px-4 py-2.5 border-b border-slate-100 bg-slate-50/50">
                      <p className="text-xs font-bold text-slate-900 truncate">{currentUser.fullName}</p>
                      <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => { onNavigate('profile'); setUserDropdownOpen(false); }}
                      className="w-full text-left px-4 py-2.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-700 flex items-center gap-2 cursor-pointer transition"
                    >
                      <User className="w-3.5 h-3.5 text-blue-600" />
                      <span>My Profile</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => { onNavigate('my-bookings'); setUserDropdownOpen(false); }}
                      className="w-full text-left px-4 py-2.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-700 flex items-center gap-2 cursor-pointer transition"
                    >
                      <Calendar className="w-3.5 h-3.5 text-blue-600" />
                      <span>My Tour Bookings</span>
                    </button>
                    <div className="border-t border-slate-100 mt-1 pt-1">
                      <button
                        type="button"
                        onClick={() => { logout(); setUserDropdownOpen(false); onNavigate('home'); }}
                        className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2 cursor-pointer transition"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="text-xs font-semibold text-slate-700 hover:text-slate-950 px-3 py-2 rounded-lg transition cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('packages')}
                  className="bg-slate-950 hover:bg-blue-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <span>Book Tour</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 px-5 pt-3 pb-6 space-y-1.5 shadow-xl">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => {
                onNavigate(link.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                currentView === link.id
                  ? 'bg-blue-50 text-blue-700 font-bold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <button
              type="button"
              onClick={() => { onNavigate('my-bookings'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3.5 py-2 rounded-xl text-sm text-slate-700 font-medium hover:bg-slate-50 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>My Bookings</span>
            </button>
            <button
              type="button"
              onClick={() => { onNavigate('admin-login'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3.5 py-2 rounded-xl text-sm text-purple-700 font-bold hover:bg-purple-50 flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-purple-600" />
              <span>Admin Portal</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

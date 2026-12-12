import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  Compass,
  Calendar,
  User,
  ShieldCheck,
  Menu,
  X,
  LogOut,
  ChevronDown,
  ArrowRight,
  Sun,
  Moon
} from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, params?: any) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const { currentUser, isAdmin, logout } = useAuth();
  const { theme, isDark, toggleTheme } = useTheme();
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
    <header className="sticky top-0 z-50 bg-white/85 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200/70 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4 lg:gap-8">
          
          {/* Zone 1: Brand Wordmark (Single Text Element with subtle icon) */}
          <div
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-950 dark:bg-blue-600 text-white flex items-center justify-center shadow-sm group-hover:bg-blue-600 dark:group-hover:bg-blue-500 transition-colors duration-300">
              <Compass className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45" />
            </div>
            <div className="flex items-baseline">
              <span className="text-xl font-extrabold tracking-tight text-slate-950 dark:text-white font-display">
                Wanderly
              </span>
              <span className="text-xl font-bold text-blue-600 dark:text-blue-400">.</span>
            </div>
          </div>

          {/* Zone 2: Navigation Links */}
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
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50/80 dark:bg-blue-950/60 font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Actions, Auth & Admin */}
          <div className="hidden sm:flex items-center gap-2 lg:gap-2.5 shrink-0">
            {/* 7. Book Tour */}
            <button
              type="button"
              onClick={() => onNavigate('packages')}
              className="bg-slate-950 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>Book Tour</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* 8. Sign In / Customer Account */}
            {currentUser ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-slate-200/80 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  <div className="w-7 h-7 rounded-full bg-slate-900 dark:bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                    {currentUser.fullName.charAt(0)}
                  </div>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 max-w-[90px] truncate">
                    {currentUser.fullName.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-xl py-2 z-50 border border-slate-100 dark:border-slate-800 overflow-hidden">
                    <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{currentUser.fullName}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{currentUser.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => { onNavigate('profile'); setUserDropdownOpen(false); }}
                      className="w-full text-left px-4 py-2.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 flex items-center gap-2 cursor-pointer transition"
                    >
                      <User className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      <span>My Profile</span>
                    </button>
                    <div className="border-t border-slate-100 dark:border-slate-800 mt-1 pt-1">
                      <button
                        type="button"
                        onClick={() => { logout(); setUserDropdownOpen(false); onNavigate('home'); }}
                        className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center gap-2 cursor-pointer transition"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800 px-3 py-2 rounded-lg transition cursor-pointer"
              >
                Sign In
              </button>
            )}

            {/* 9. Admin */}
            {isAdmin ? (
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-lg transition shadow-xs cursor-pointer ${
                  currentView.startsWith('admin')
                    ? 'bg-purple-700 text-white'
                    : 'bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 hover:bg-purple-100 border border-purple-200/80 dark:border-purple-800'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>Admin Dashboard</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('admin-login')}
                className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 hover:text-purple-700 dark:hover:text-purple-300 px-2.5 py-1.5 rounded-lg transition cursor-pointer hover:bg-purple-50/60 dark:hover:bg-purple-950/40"
                title="Admin Portal Access"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 hover:text-purple-600" />
                <span>Admin</span>
              </button>
            )}

            {/* Dark / Day Mode Toggle Icon Only */}
            <button
              type="button"
              onClick={toggleTheme}
              className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-amber-300 hover:bg-slate-700 hover:text-amber-200 shadow-xs'
                  : 'bg-slate-100 border-slate-200/80 text-slate-700 hover:bg-slate-200 hover:text-slate-950 shadow-xs'
              }`}
              title={isDark ? 'Switch to Day Mode' : 'Switch to Dark Mode'}
              aria-label={isDark ? 'Switch to Day Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-300 transition-transform hover:rotate-45" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700 transition-transform hover:-rotate-12" />
              )}
            </button>
          </div>

          {/* Mobile Actions: Dark/Day toggle + Hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-amber-300'
                  : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
              aria-label="Toggle Theme Mode"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 px-5 pt-3 pb-6 space-y-1.5 shadow-xl">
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
                  ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 font-bold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
            {/* 7. Book Tour */}
            <button
              type="button"
              onClick={() => { onNavigate('packages'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-bold bg-slate-950 dark:bg-blue-600 text-white hover:bg-blue-600 flex items-center justify-between"
            >
              <span>Book Tour</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* 8. Sign In */}
            {currentUser ? (
              <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => { onNavigate('profile'); setMobileMenuOpen(false); }}
                  className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2"
                >
                  <User className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>{currentUser.fullName}</span>
                </button>
                <button
                  type="button"
                  onClick={() => { logout(); setMobileMenuOpen(false); onNavigate('home'); }}
                  className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => { onNavigate('login'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3.5 py-2 rounded-xl text-sm text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <User className="w-4 h-4 text-slate-400" />
                <span>Sign In</span>
              </button>
            )}

            {/* 9. Admin */}
            <button
              type="button"
              onClick={() => { onNavigate(isAdmin ? 'admin' : 'admin-login'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3.5 py-2 rounded-xl text-sm text-purple-700 dark:text-purple-400 font-bold hover:bg-purple-50 dark:hover:bg-purple-950/40 flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span>{isAdmin ? 'Admin Dashboard' : 'Admin'}</span>
            </button>

            {/* Theme Mode Option in Mobile Drawer */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between px-3.5 py-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Appearance
              </span>
              <button
                type="button"
                onClick={toggleTheme}
                className={`p-2 rounded-xl border transition cursor-pointer flex items-center justify-center ${
                  isDark
                    ? 'bg-slate-800 text-amber-300 border-slate-700'
                    : 'bg-slate-100 text-slate-800 border-slate-200'
                }`}
                title={isDark ? 'Switch to Day Mode' : 'Switch to Dark Mode'}
                aria-label={isDark ? 'Switch to Day Mode' : 'Switch to Dark Mode'}
              >
                {isDark ? (
                  <Sun className="w-4 h-4 text-amber-300" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-700" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

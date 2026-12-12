import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Compass, ShieldCheck, AlertCircle, CheckCircle2, LogOut, ArrowRight, User } from 'lucide-react';

interface AuthPageProps {
  initialTab?: 'login' | 'register' | 'admin';
  onNavigate: (view: string, params?: any) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ initialTab = 'login', onNavigate }) => {
  const { currentUser, isAdmin, authReady, loginWithGoogle, logout } = useAuth();
  const [tab, setTab] = useState<'login' | 'register' | 'admin'>(initialTab);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setTab(initialTab);
    setError(null);
  }, [initialTab]);

  const handleGoogleCustomer = async () => {
    setError(null);
    setLoading(true);
    const res = await loginWithGoogle('customer');
    setLoading(false);

    if (res.success) {
      onNavigate(tab === 'register' ? 'profile' : 'home');
    } else if (res.error) {
      setError(res.error);
    }
  };

  const handleGoogleAdmin = async () => {
    setError(null);
    setLoading(true);
    const res = await loginWithGoogle('admin');
    setLoading(false);

    if (res.success && res.isAdmin) {
      onNavigate('admin');
    } else if (res.error) {
      setError(res.error);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-xl">

        {/* Brand Icon */}
        <div className="text-center mb-6">
          <div className={`w-12 h-12 rounded-2xl text-white flex items-center justify-center mx-auto mb-3 shadow-md ${
            tab === 'admin'
              ? 'bg-gradient-to-tr from-purple-700 to-indigo-700 shadow-purple-500/20'
              : 'bg-gradient-to-tr from-blue-700 to-indigo-600 shadow-blue-500/20'
          }`}>
            {tab === 'admin' ? <ShieldCheck className="w-6 h-6" /> : <Compass className="w-6 h-6" />}
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white font-display">
            {tab === 'login' && 'Customer Sign In'}
            {tab === 'register' && 'Create Customer Account'}
            {tab === 'admin' && 'Admin Portal Access'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {tab === 'login' && 'Sign in with Google to access your tour reservations and profile'}
            {tab === 'register' && 'Join Wanderly Travel Co. with Google to book and track your tours'}
            {tab === 'admin' && 'Sign in with an authorized administrator Google account'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => { setTab('login'); setError(null); }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
              tab === 'login'
                ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Customer Sign In
          </button>
          <button
            type="button"
            onClick={() => { setTab('register'); setError(null); }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
              tab === 'register'
                ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Register
          </button>
          <button
            type="button"
            onClick={() => { setTab('admin'); setError(null); }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
              tab === 'admin'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-purple-700 dark:hover:text-purple-400'
            }`}
          >
            Admin
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs p-3.5 rounded-xl mb-5 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Customer Sign In / Register with Google */}
        {(tab === 'login' || tab === 'register') && (
          <div className="space-y-4">
            {authReady && currentUser ? (
              <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-sm shrink-0">
                    {currentUser.fullName.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>Signed in via Google</span>
                    </div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{currentUser.fullName}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{currentUser.email}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('profile')}
                    className="flex-1 bg-slate-950 dark:bg-blue-600 hover:bg-blue-600 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>My Profile</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => logout()}
                    className="bg-white dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 border border-slate-200 dark:border-slate-700 font-bold py-2.5 px-3 rounded-xl text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900 rounded-2xl p-4 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  One-click verified access powered by Firebase Authentication. Your bookings, traveler profile, and reviews sync securely to Cloud Firestore.
                </div>

                <button
                  type="button"
                  onClick={handleGoogleCustomer}
                  disabled={loading}
                  className="w-full bg-slate-950 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 disabled:opacity-60 text-white font-bold py-3.5 px-4 rounded-xl transition shadow-md text-sm cursor-pointer flex items-center justify-center gap-2.5"
                >
                  <svg className="w-4 h-4 bg-white rounded-full p-0.5 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                  </svg>
                  <span>{loading ? 'Connecting to Google...' : 'Continue with Google'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        )}

        {/* Admin Portal Sign In */}
        {tab === 'admin' && (
          <div className="space-y-4">
            <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900 rounded-2xl p-4 text-xs text-purple-900 dark:text-purple-200">
              <div className="flex items-center gap-2 font-bold mb-1">
                <ShieldCheck className="w-4 h-4 text-purple-700 dark:text-purple-400" />
                <span>Verified Administrator Access</span>
              </div>
              <p className="text-purple-700/90 dark:text-purple-300/90 text-[11px] leading-relaxed">
                Administrative CRUD controls, booking confirmations, and CMS settings are protected by Firebase role verification.
              </p>
            </div>

            {authReady && isAdmin ? (
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-3 rounded-xl transition shadow-md text-sm cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Open Admin Console</span>
                </button>
                <button
                  type="button"
                  onClick={() => logout()}
                  className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600 font-bold py-2.5 rounded-xl transition text-xs cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleGoogleAdmin}
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:opacity-60 text-white font-bold py-3.5 rounded-xl transition shadow-md shadow-purple-500/20 text-sm cursor-pointer flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{loading ? 'Verifying Google Account...' : 'Sign In with Google'}</span>
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

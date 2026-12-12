import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Compass, ShieldCheck, User, Lock, Mail, Phone, CheckCircle2, AlertCircle, ArrowRight, KeyRound } from 'lucide-react';

interface AuthPageProps {
  initialTab?: 'login' | 'register' | 'admin';
  onNavigate: (view: string, params?: any) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ initialTab = 'login', onNavigate }) => {
  const { loginAsCustomer, loginAsAdmin, registerCustomer } = useAuth();
  const [tab, setTab] = useState<'login' | 'register' | 'admin'>(initialTab);

  // Form states for Customer
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Form states for Admin
  const [adminPassword, setAdminPassword] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Customer Login Handler
  const handleCustomerLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError('Please provide your customer email and password.');
      return;
    }

    setLoading(true);
    const res = await loginAsCustomer(email, password);
    setLoading(false);

    if (res.success) {
      onNavigate('home');
    } else {
      setError(res.error || 'Failed to sign in.');
    }
  };

  // Customer Registration Handler
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    const res = await registerCustomer(name, email, phone, password);
    setLoading(false);

    if (res.success) {
      onNavigate('profile');
    } else {
      setError(res.error || 'Failed to create customer account.');
    }
  };

  // Admin Sign-in Handler: Just password or nothing!
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    loginAsAdmin(adminPassword);
    onNavigate('admin');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-slate-50">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xl">
        
        {/* Brand Icon */}
        <div className="text-center mb-6">
          <div className={`w-12 h-12 rounded-2xl text-white flex items-center justify-center mx-auto mb-3 shadow-md ${
            tab === 'admin'
              ? 'bg-gradient-to-tr from-purple-700 to-indigo-700 shadow-purple-500/20'
              : 'bg-gradient-to-tr from-blue-700 to-indigo-600 shadow-blue-500/20'
          }`}>
            {tab === 'admin' ? <ShieldCheck className="w-6 h-6" /> : <Compass className="w-6 h-6" />}
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            {tab === 'login' && 'Customer Sign In'}
            {tab === 'register' && 'Create Customer Account'}
            {tab === 'admin' && 'Admin Portal Access'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {tab === 'login' && 'Sign in to access your tour reservations and profile'}
            {tab === 'register' && 'Join Wanderly Travel Co. to book and track your tours'}
            {tab === 'admin' && 'Enter admin password or click Unlock directly'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => { setTab('login'); setError(null); }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
              tab === 'login' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Customer Sign In
          </button>
          <button
            type="button"
            onClick={() => { setTab('register'); setError(null); }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
              tab === 'register' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Register
          </button>
          <button
            type="button"
            onClick={() => { setTab('admin'); setError(null); }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
              tab === 'admin' ? 'bg-purple-600 text-white shadow-xs' : 'text-slate-600 hover:text-purple-700'
            }`}
          >
            Admin
          </button>
        </div>

        {/* Form Error */}
        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3 rounded-xl mb-4 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* 1. CUSTOMER SIGN IN */}
        {tab === 'login' && (
          <form onSubmit={handleCustomerLogin} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
                Customer Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  required
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Password reset instructions will be sent to your registered email address.');
                  }}
                  className="text-[11px] text-blue-600 font-semibold hover:underline"
                >
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  required
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-md shadow-blue-500/20 text-sm cursor-pointer mt-2 flex items-center justify-center gap-2"
            >
              <span>{loading ? 'Signing in...' : 'Sign In as Customer'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Don't have an account?</span>
              <button
                type="button"
                onClick={() => setTab('register')}
                className="text-blue-600 font-bold hover:underline cursor-pointer"
              >
                Register Here
              </button>
            </div>
          </form>
        )}

        {/* 2. CUSTOMER REGISTRATION */}
        {tab === 'register' && (
          <form onSubmit={handleRegister} className="space-y-3.5">
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Tanvir Ahmed"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
                Customer Email Address *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
                Contact Mobile Number *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+880 1712 345678"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
                  Password *
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
                  Confirm *
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-md shadow-blue-500/20 text-sm cursor-pointer mt-2"
            >
              {loading ? 'Creating account...' : 'Create Customer Account'}
            </button>

            <div className="pt-3 border-t border-slate-100 text-center text-xs text-slate-500">
              <span>Already have an account? </span>
              <button
                type="button"
                onClick={() => setTab('login')}
                className="text-blue-600 font-bold hover:underline cursor-pointer"
              >
                Sign In
              </button>
            </div>
          </form>
        )}

        {/* 3. ADMIN SIGN IN (Just Password or Nothing!) */}
        {tab === 'admin' && (
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4 text-xs text-purple-900 mb-2">
              <div className="flex items-center gap-2 font-bold mb-1">
                <KeyRound className="w-4 h-4 text-purple-700" />
                <span>Admin Direct Authentication</span>
              </div>
              <p className="text-purple-700/90 text-[11px] leading-relaxed">
                Sign in to the administrative control centre using your admin password, or simply click Unlock to enter directly.
              </p>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
                Admin Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Enter admin password (or leave blank to enter)"
                  className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-purple-600 focus:outline-none"
                  autoFocus
                />
                <Lock className="w-4 h-4 text-purple-500 absolute left-3 top-3.5" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-3 rounded-xl transition shadow-md shadow-purple-500/20 text-sm cursor-pointer mt-2 flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Unlock Admin Dashboard</span>
            </button>

            <div className="pt-4 border-t border-slate-100 text-center">
              <button
                type="button"
                onClick={() => setTab('login')}
                className="text-xs text-slate-500 hover:text-slate-800 font-semibold cursor-pointer"
              >
                Return to Customer Sign In
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};

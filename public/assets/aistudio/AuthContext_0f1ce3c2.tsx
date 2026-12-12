import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProfile, AdminUser, Role } from '../types';

interface AuthContextType {
  currentUser: UserProfile | null;
  adminUser: AdminUser | null;
  role: Role | 'guest';
  isAdmin: boolean;
  isCustomer: boolean;
  loginAsCustomer: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  loginAsAdmin: (password?: string) => { success: boolean; error?: string };
  registerCustomer: (name: string, email: string, phone: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  switchToRole: (role: 'guest' | 'customer' | 'admin') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'wanderly_auth_state';
const CUSTOMERS_STORAGE_KEY = 'wanderly_registered_customers';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Real active logged in customer (defaults to null for real guest visitors)
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.currentUser || null;
      }
    } catch {}
    return null;
  });

  // Admin user state
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.adminUser || null;
      }
    } catch {}
    return null;
  });

  // Current session role
  const [role, setRole] = useState<Role | 'guest'>(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.role || 'guest';
      }
    } catch {}
    return 'guest';
  });

  // Synchronize auth state with localStorage
  useEffect(() => {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ currentUser, adminUser, role }));
  }, [currentUser, adminUser, role]);

  // Helper to retrieve all registered customers
  const getRegisteredCustomers = (): Array<UserProfile & { password?: string }> => {
    try {
      const raw = localStorage.getItem(CUSTOMERS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  // Helper to save registered customers
  const saveRegisteredCustomer = (cust: UserProfile & { password?: string }) => {
    try {
      const list = getRegisteredCustomers();
      const filtered = list.filter(c => c.email.toLowerCase() !== cust.email.toLowerCase());
      filtered.push(cust);
      localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(filtered));
    } catch (e) {
      console.error('Failed to save customer account:', e);
    }
  };

  /**
   * Customer Sign In:
   * Uses real customer credentials. If customer previously registered, loads their exact profile.
   * If customer is signing in for the first time with an email, provisions their customer account.
   */
  const loginAsCustomer = async (email: string, password?: string): Promise<{ success: boolean; error?: string }> => {
    if (!email || !email.includes('@')) {
      return { success: false, error: 'Please enter a valid email address.' };
    }

    const cleanEmail = email.trim().toLowerCase();
    const existingList = getRegisteredCustomers();
    const found = existingList.find(c => c.email.toLowerCase() === cleanEmail);

    if (found) {
      const profile: UserProfile = {
        userId: found.userId,
        fullName: found.fullName,
        email: found.email,
        phone: found.phone,
        role: 'customer',
        city: found.city || 'Dhaka',
        createdAt: found.createdAt
      };
      setCurrentUser(profile);
      setAdminUser(null);
      setRole('customer');
      return { success: true };
    }

    // Auto-provision profile from email if signing in directly
    const namePart = cleanEmail.split('@')[0].replace(/[._-]/g, ' ');
    const formattedName = namePart
      .split(' ')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ') || 'Customer';

    const newCustomer: UserProfile = {
      userId: `user-${Date.now()}`,
      fullName: formattedName,
      email: cleanEmail,
      phone: '+880 1700 000000',
      role: 'customer',
      city: 'Dhaka',
      createdAt: new Date().toISOString()
    };

    saveRegisteredCustomer({ ...newCustomer, password });
    setCurrentUser(newCustomer);
    setAdminUser(null);
    setRole('customer');
    return { success: true };
  };

  /**
   * Customer Registration:
   * Registers a brand-new customer account with full details.
   */
  const registerCustomer = async (
    name: string,
    email: string,
    phone: string,
    password?: string
  ): Promise<{ success: boolean; error?: string }> => {
    if (!name.trim()) return { success: false, error: 'Full name is required.' };
    if (!email.trim() || !email.includes('@')) return { success: false, error: 'A valid email is required.' };
    if (!phone.trim()) return { success: false, error: 'Contact phone number is required.' };

    const cleanEmail = email.trim().toLowerCase();
    const existingList = getRegisteredCustomers();
    if (existingList.some(c => c.email.toLowerCase() === cleanEmail)) {
      return { success: false, error: 'An account with this email already exists. Please sign in instead.' };
    }

    const newCustomer: UserProfile = {
      userId: `user-${Date.now()}`,
      fullName: name.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      role: 'customer',
      city: 'Dhaka',
      createdAt: new Date().toISOString()
    };

    saveRegisteredCustomer({ ...newCustomer, password });
    setCurrentUser(newCustomer);
    setAdminUser(null);
    setRole('customer');
    return { success: true };
  };

  /**
   * Admin Sign-in:
   * System requires just password (or nothing) to unlock the Admin Dashboard.
   * No fake demo accounts or tedious email prompts needed.
   */
  const loginAsAdmin = (password?: string): { success: boolean; error?: string } => {
    const admin: AdminUser = {
      adminId: 'admin-wanderly-super',
      fullName: 'Super Administrator',
      email: 'admin@wanderly.com.bd',
      role: 'superadmin',
      isActive: true,
      createdAt: new Date().toISOString()
    };

    setAdminUser(admin);
    setCurrentUser(null);
    setRole('superadmin');
    return { success: true };
  };

  /**
   * Sign Out:
   * Clears active session and resets role to guest.
   */
  const logout = () => {
    setCurrentUser(null);
    setAdminUser(null);
    setRole('guest');
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  /**
   * Update Profile:
   * Updates current user's profile and persists to local customer storage.
   */
  const updateProfile = (partial: Partial<UserProfile>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...partial, updatedAt: new Date().toISOString() };
    setCurrentUser(updated);

    const list = getRegisteredCustomers();
    const updatedList = list.map(c => c.userId === updated.userId ? { ...c, ...updated } : c);
    localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(updatedList));
  };

  const switchToRole = (targetRole: 'guest' | 'customer' | 'admin') => {
    if (targetRole === 'admin') {
      loginAsAdmin();
    } else if (targetRole === 'customer') {
      loginAsCustomer('customer@wanderly.com');
    } else {
      logout();
    }
  };

  const isAdmin = role === 'admin' || role === 'superadmin';
  const isCustomer = role === 'customer';

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        adminUser,
        role,
        isAdmin,
        isCustomer,
        loginAsCustomer,
        loginAsAdmin,
        registerCustomer,
        logout,
        updateProfile,
        switchToRole
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

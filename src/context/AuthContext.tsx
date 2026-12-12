import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import { UserProfile, AdminUser, Role } from '../types';

const BOOTSTRAPPED_ADMIN_EMAIL = 'demotes89@gmail.com';

interface AuthContextType {
  currentUser: UserProfile | null;
  adminUser: AdminUser | null;
  firebaseUser: FirebaseUser | null;
  authReady: boolean;
  role: Role | 'guest';
  isAdmin: boolean;
  isCustomer: boolean;
  loginWithGoogle: (intent?: 'customer' | 'admin') => Promise<{ success: boolean; error?: string; isAdmin?: boolean }>;
  logout: () => Promise<void>;
  updateProfile: (profile: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function toIso(val: unknown): string {
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === 'string' && val.length > 0) return val;
  return new Date().toISOString();
}

function clamp(val: string | undefined | null, max: number): string {
  return (val || '').trim().slice(0, max);
}

const inFlightSyncByUid = new Map<string, Promise<{ isAdminUser: boolean }>>();

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [role, setRole] = useState<Role | 'guest'>('guest');
  const [authReady, setAuthReady] = useState(false);

  const performSyncFromFirebase = async (fbUser: FirebaseUser): Promise<{ isAdminUser: boolean }> => {
    const uid = fbUser.uid;
    const email = (fbUser.email || '').trim().toLowerCase();
    const isVerified = fbUser.emailVerified === true;

    // 1. Ensure customer profile exists at /users/{uid}
    const userPath = `users/${uid}`;
    const userRef = doc(db, 'users', uid);
    let profile: UserProfile | null = null;

    let snap;
    try {
      snap = await getDoc(userRef);
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, userPath);
    }

    if (snap && snap.exists()) {
      const d = snap.data();
      profile = {
        userId: uid,
        fullName: d.fullName || fbUser.displayName || 'Traveler',
        email: d.email || email,
        phone: d.phone || '',
        photoURL: d.photoURL || fbUser.photoURL || '',
        city: d.city || 'Dhaka',
        address: d.address || '',
        role: 'customer',
        createdAt: toIso(d.createdAt),
        updatedAt: toIso(d.updatedAt),
      };
    } else {
      const displayName = clamp(fbUser.displayName || email.split('@')[0] || 'Wanderly Traveler', 100);
      const safeEmail = clamp(email, 150);
      const safePhoto = clamp(fbUser.photoURL || '', 1000);
      const payload: Record<string, unknown> = {
        userId: uid,
        fullName: displayName,
        email: safeEmail,
        phone: clamp(fbUser.phoneNumber || '', 20),
        photoURL: safePhoto,
        city: 'Dhaka',
        address: '',
        role: 'customer',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      try {
        await setDoc(userRef, payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, userPath);
      }
      profile = {
        userId: uid,
        fullName: displayName,
        email: safeEmail,
        phone: clamp(fbUser.phoneNumber || '', 20),
        photoURL: safePhoto,
        city: 'Dhaka',
        address: '',
        role: 'customer',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }

    // 2. Check Admin privileges (/admins/{uid} or bootstrapped runtime admin email)
    const adminRef = doc(db, 'admins', uid);
    let resolvedAdmin: AdminUser | null = null;

    try {
      const adminSnap = await getDoc(adminRef);
      if (adminSnap.exists()) {
        const ad = adminSnap.data();
        if (ad.isActive !== false) {
          resolvedAdmin = {
            adminId: uid,
            fullName: ad.fullName || fbUser.displayName || 'Administrator',
            email: ad.email || email,
            role: (ad.role === 'admin' || ad.role === 'editor' || ad.role === 'superadmin') ? ad.role : 'superadmin',
            isActive: true,
            createdAt: toIso(ad.createdAt),
            updatedAt: toIso(ad.updatedAt),
          };
        }
      } else if (email === BOOTSTRAPPED_ADMIN_EMAIL && isVerified) {
        const adminPayload = {
          adminId: uid,
          fullName: clamp(fbUser.displayName || 'Super Administrator', 100),
          email: clamp(email, 150),
          role: 'superadmin',
          isActive: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        await setDoc(adminRef, adminPayload);
        resolvedAdmin = {
          adminId: uid,
          fullName: adminPayload.fullName,
          email: adminPayload.email,
          role: 'superadmin',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
      }
    } catch (err) {
      console.warn('Admin check notice:', err);
    }

    setCurrentUser(profile);
    if (resolvedAdmin) {
      setAdminUser(resolvedAdmin);
      setRole(resolvedAdmin.role);
      return { isAdminUser: true };
    }

    setAdminUser(null);
    setRole('customer');
    return { isAdminUser: false };
  };

  const syncUserFromFirebase = (fbUser: FirebaseUser): Promise<{ isAdminUser: boolean }> => {
    const existingPromise = inFlightSyncByUid.get(fbUser.uid);
    if (existingPromise) {
      return existingPromise;
    }
    const promise = performSyncFromFirebase(fbUser).finally(() => {
      inFlightSyncByUid.delete(fbUser.uid);
    });
    inFlightSyncByUid.set(fbUser.uid, promise);
    return promise;
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        try {
          await syncUserFromFirebase(fbUser);
        } catch (err) {
          console.error('Auth profile sync error:', err);
        }
      } else {
        setCurrentUser(null);
        setAdminUser(null);
        setRole('guest');
      }
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async (
    intent: 'customer' | 'admin' = 'customer'
  ): Promise<{ success: boolean; error?: string; isAdmin?: boolean }> => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const fbUser = result.user;
      const { isAdminUser } = await syncUserFromFirebase(fbUser);

      if (intent === 'admin' && !isAdminUser) {
        return {
          success: false,
          isAdmin: false,
          error: `Signed in as ${fbUser.email}, which does not have Admin privileges. Only authorized admin accounts (${BOOTSTRAPPED_ADMIN_EMAIL}) can access the Admin Console.`,
        };
      }

      return { success: true, isAdmin: isAdminUser };
    } catch (error: any) {
      const code = error?.code || '';
      if (code === 'auth/popup-closed-by-user') {
        return { success: false, error: 'Google sign-in popup was closed before completing.' };
      }
      if (code === 'auth/popup-blocked') {
        return { success: false, error: 'Popup was blocked by your browser. Please allow popups and try again.' };
      }
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Google Sign-In failed.',
      };
    }
  };

  const logout = async () => {
    await signOut(auth);
    setCurrentUser(null);
    setAdminUser(null);
    setRole('guest');
  };

  const updateProfile = async (partial: Partial<UserProfile>) => {
    if (!currentUser || !auth.currentUser) return;
    const uid = auth.currentUser.uid;
    const path = `users/${uid}`;

    const fullName = clamp(partial.fullName ?? currentUser.fullName, 100);
    const phone = clamp(partial.phone ?? currentUser.phone, 20);
    const city = clamp(partial.city ?? currentUser.city ?? 'Dhaka', 80);
    const address = clamp(partial.address ?? currentUser.address ?? '', 250);

    try {
      await updateDoc(doc(db, 'users', uid), {
        fullName,
        phone,
        city,
        address,
        updatedAt: serverTimestamp(),
      });
      setCurrentUser({
        ...currentUser,
        fullName,
        phone,
        city,
        address,
        updatedAt: new Date().toISOString(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const isAdmin = role === 'admin' || role === 'superadmin';
  const isCustomer = role === 'customer';

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        adminUser,
        firebaseUser,
        authReady,
        role,
        isAdmin,
        isCustomer,
        loginWithGoogle,
        logout,
        updateProfile,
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

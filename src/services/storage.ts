import {
  collection,
  doc,
  getDocs,
  onSnapshot,
  query,
  where,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
  Timestamp,
  Unsubscribe,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import {
  Destination,
  TourPackage,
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
  AdminActivityLog,
  DashboardStats,
  TravelMode,
  TransportOption,
  UserProfile,
} from '../types';
import {
  buildDefaultTransportOptions,
  getPackageAvailableSeats,
  getPackageHotel,
  getPackageTourGuide,
  getPackageTransportOptions,
  getTransportOption,
} from '../utils/pricing';
import {
  initialDestinations,
  initialPackages,
  initialBookings,
  initialEnquiries,
  initialContactMessages,
  initialTestimonials,
  initialTeamMembers,
  initialSubscribers,
  initialSiteSettings,
  initialWebsiteContent,
  initialAdminLogs,
} from '../data/seedData';

function toIso(val: unknown): string {
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === 'string' && val.length > 0) return val;
  return new Date().toISOString();
}

function clamp(val: string | undefined | null, max: number): string {
  return (val || '').trim().slice(0, max);
}

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').replace(/-+/g, '-').slice(0, 120);
  return cleaned || `id-${Date.now()}`;
}

function stripUndefined<T extends Record<string, any>>(obj: T): T {
  const out: Record<string, any> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) {
      out[k] = v;
    }
  }
  return out as T;
}

function hydratePackage(pkg: TourPackage): TourPackage {
  const seedMatch = initialPackages.find((sp) => sp.id === pkg.id);
  const needsHydration =
    !pkg.transportOptions ||
    pkg.transportOptions.length === 0 ||
    pkg.transportOptions.some(
      (o) =>
        typeof o.availableSeats !== 'number' ||
        !o.itineraryOverview ||
        !o.tourGuideName ||
        !o.hotelName ||
        !Array.isArray(o.modeBenefits) ||
        o.modeBenefits.length === 0
    );

  if (!needsHydration) return pkg;

  const fallbackOptions = getPackageTransportOptions({
    ...pkg,
    transportOptions:
      pkg.transportOptions && pkg.transportOptions.length > 0
        ? pkg.transportOptions.map((opt) => {
            const seedOpt = seedMatch?.transportOptions?.find((so) => so.mode === opt.mode);
            return {
              ...opt,
              availableSeats:
                typeof opt.availableSeats === 'number' ? opt.availableSeats : seedOpt?.availableSeats,
              itineraryOverview: opt.itineraryOverview || seedOpt?.itineraryOverview,
              tourGuideName: opt.tourGuideName || seedOpt?.tourGuideName,
              tourGuideRole: opt.tourGuideRole || seedOpt?.tourGuideRole,
              tourGuidePhone: opt.tourGuidePhone || seedOpt?.tourGuidePhone,
              tourGuidePhoto: opt.tourGuidePhoto || seedOpt?.tourGuidePhoto,
              tourGuideBio: opt.tourGuideBio || seedOpt?.tourGuideBio,
              hotelName: opt.hotelName || seedOpt?.hotelName,
              hotelCategory: opt.hotelCategory || seedOpt?.hotelCategory,
              hotelLocation: opt.hotelLocation || seedOpt?.hotelLocation,
              hotelRoomType: opt.hotelRoomType || seedOpt?.hotelRoomType,
              hotelCheckInOut: opt.hotelCheckInOut || seedOpt?.hotelCheckInOut,
              hotelAmenities: opt.hotelAmenities || seedOpt?.hotelAmenities,
              hotelPhoto: opt.hotelPhoto || seedOpt?.hotelPhoto,
              hotelDescription: opt.hotelDescription || seedOpt?.hotelDescription,
              modeBenefits: opt.modeBenefits || seedOpt?.modeBenefits,
            };
          })
        : seedMatch?.transportOptions,
  });

  return {
    ...pkg,
    transportOptions: fallbackOptions,
  };
}

// Reactive in-memory store synchronized with Cloud Firestore
const store = {
  destinations: [...initialDestinations] as Destination[],
  packages: initialPackages.map(hydratePackage) as TourPackage[],
  bookings: [] as Booking[],
  enquiries: [] as Enquiry[],
  messages: [] as ContactMessage[],
  testimonials: [...initialTestimonials] as Testimonial[],
  team: [...initialTeamMembers] as TeamMember[],
  subscribers: [] as Subscriber[],
  users: [] as UserProfile[],
  settings: { ...initialSiteSettings } as SiteSettings,
  content: { ...initialWebsiteContent } as WebsiteContent,
  logs: [...initialAdminLogs] as AdminActivityLog[],
};

const listeners = new Set<() => void>();
function notifyListeners() {
  listeners.forEach((fn) => fn());
}

let seededSession = false;

export class StorageService {
  // React subscription for live Firestore updates
  static subscribeToChanges(listener: () => void): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }

  // -------------------------------------------------------------
  // FIRESTORE REAL-TIME LISTENERS & INITIAL SEEDING
  // -------------------------------------------------------------
  static startPublicSync(): Unsubscribe {
    const unsubs: Unsubscribe[] = [];

    unsubs.push(
      onSnapshot(
        query(collection(db, 'destinations'), where('published', '==', true)),
        (snap) => {
          if (!snap.empty) {
            store.destinations = snap.docs.map((d) => {
              const data = d.data() as any;
              return {
                ...data,
                id: data.id || d.id,
                createdAt: toIso(data.createdAt),
                updatedAt: toIso(data.updatedAt),
              } as Destination;
            });
            notifyListeners();
          }
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'destinations')
      )
    );

    unsubs.push(
      onSnapshot(
        query(collection(db, 'packages'), where('published', '==', true)),
        (snap) => {
          if (!snap.empty) {
            store.packages = snap.docs.map((d) => {
              const data = d.data() as any;
              return hydratePackage({
                ...data,
                id: data.id || d.id,
                createdAt: toIso(data.createdAt),
                updatedAt: toIso(data.updatedAt),
              } as TourPackage);
            });
            notifyListeners();
          }
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'packages')
      )
    );

    unsubs.push(
      onSnapshot(
        query(collection(db, 'testimonials'), where('approved', '==', true)),
        (snap) => {
          if (!snap.empty) {
            store.testimonials = snap.docs.map((d) => {
              const data = d.data() as any;
              return {
                ...data,
                id: data.id || d.id,
                createdAt: toIso(data.createdAt),
                updatedAt: toIso(data.updatedAt),
              } as Testimonial;
            });
            notifyListeners();
          }
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'testimonials')
      )
    );

    unsubs.push(
      onSnapshot(
        collection(db, 'teamMembers'),
        (snap) => {
          if (!snap.empty) {
            store.team = snap.docs
              .map((d) => {
                const data = d.data() as any;
                return {
                  ...data,
                  id: data.id || d.id,
                  createdAt: toIso(data.createdAt),
                } as TeamMember;
              })
              .sort((a, b) => (a.order || 99) - (b.order || 99));
            notifyListeners();
          }
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'teamMembers')
      )
    );

    unsubs.push(
      onSnapshot(
        collection(db, 'siteSettings'),
        (snap) => {
          if (!snap.empty) {
            const d = snap.docs[0];
            const data = d.data() as any;
            store.settings = {
              ...data,
              id: data.id || d.id,
              updatedAt: toIso(data.updatedAt),
            } as SiteSettings;
            notifyListeners();
          }
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'siteSettings')
      )
    );

    unsubs.push(
      onSnapshot(
        collection(db, 'websiteContent'),
        (snap) => {
          if (!snap.empty) {
            const d = snap.docs[0];
            const data = d.data() as any;
            store.content = {
              ...data,
              id: data.id || d.id,
              updatedAt: toIso(data.updatedAt),
            } as WebsiteContent;
            notifyListeners();
          }
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'websiteContent')
      )
    );

    return () => {
      unsubs.forEach((u) => u());
    };
  }

  static startCustomerSync(uid: string): Unsubscribe {
    return onSnapshot(
      query(collection(db, 'bookings'), where('userId', '==', uid)),
      (snap) => {
        store.bookings = snap.docs
          .map((d) => {
            const data = d.data() as any;
            return {
              ...data,
              id: data.id || d.id,
              createdAt: toIso(data.createdAt),
              updatedAt: toIso(data.updatedAt),
            } as Booking;
          })
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        notifyListeners();
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'bookings')
    );
  }

  static startAdminSync(adminUid: string, adminEmail?: string): Unsubscribe {
    const unsubs: Unsubscribe[] = [];

    // Seed Firestore automatically once when an Admin connects to an empty database
    this.seedFirestoreIfEmpty(adminUid, adminEmail).catch((err) => {
      console.error('Firestore initial seed notice:', err);
    });

    unsubs.push(
      onSnapshot(
        collection(db, 'destinations'),
        (snap) => {
          if (!snap.empty) {
            store.destinations = snap.docs.map((d) => {
              const data = d.data() as any;
              return {
                ...data,
                id: data.id || d.id,
                createdAt: toIso(data.createdAt),
                updatedAt: toIso(data.updatedAt),
              } as Destination;
            });
            notifyListeners();
          }
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'destinations')
      )
    );

    unsubs.push(
      onSnapshot(
        collection(db, 'packages'),
        (snap) => {
          if (!snap.empty) {
            store.packages = snap.docs.map((d) => {
              const data = d.data() as any;
              return hydratePackage({
                ...data,
                id: data.id || d.id,
                createdAt: toIso(data.createdAt),
                updatedAt: toIso(data.updatedAt),
              } as TourPackage);
            });
            notifyListeners();
          }
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'packages')
      )
    );

    unsubs.push(
      onSnapshot(
        collection(db, 'bookings'),
        (snap) => {
          store.bookings = snap.docs
            .map((d) => {
              const data = d.data() as any;
              return {
                ...data,
                id: data.id || d.id,
                createdAt: toIso(data.createdAt),
                updatedAt: toIso(data.updatedAt),
              } as Booking;
            })
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
          notifyListeners();
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'bookings')
      )
    );

    unsubs.push(
      onSnapshot(
        collection(db, 'enquiries'),
        (snap) => {
          store.enquiries = snap.docs
            .map((d) => {
              const data = d.data() as any;
              return {
                ...data,
                id: data.id || d.id,
                createdAt: toIso(data.createdAt),
                updatedAt: toIso(data.updatedAt),
              } as Enquiry;
            })
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
          notifyListeners();
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'enquiries')
      )
    );

    unsubs.push(
      onSnapshot(
        collection(db, 'contactMessages'),
        (snap) => {
          store.messages = snap.docs
            .map((d) => {
              const data = d.data() as any;
              return {
                ...data,
                id: data.id || d.id,
                createdAt: toIso(data.createdAt),
                updatedAt: toIso(data.updatedAt),
              } as ContactMessage;
            })
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
          notifyListeners();
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'contactMessages')
      )
    );

    unsubs.push(
      onSnapshot(
        collection(db, 'testimonials'),
        (snap) => {
          if (!snap.empty) {
            store.testimonials = snap.docs
              .map((d) => {
                const data = d.data() as any;
                return {
                  ...data,
                  id: data.id || d.id,
                  createdAt: toIso(data.createdAt),
                  updatedAt: toIso(data.updatedAt),
                } as Testimonial;
              })
              .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
            notifyListeners();
          }
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'testimonials')
      )
    );

    unsubs.push(
      onSnapshot(
        collection(db, 'subscribers'),
        (snap) => {
          store.subscribers = snap.docs
            .map((d) => {
              const data = d.data() as any;
              return {
                ...data,
                id: data.id || d.id,
                subscribedAt: toIso(data.subscribedAt),
              } as Subscriber;
            })
            .sort((a, b) => b.subscribedAt.localeCompare(a.subscribedAt));
          notifyListeners();
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'subscribers')
      )
    );

    unsubs.push(
      onSnapshot(
        collection(db, 'users'),
        (snap) => {
          store.users = snap.docs.map((d) => {
            const data = d.data() as any;
            return {
              ...data,
              userId: data.userId || d.id,
              createdAt: toIso(data.createdAt),
              updatedAt: toIso(data.updatedAt),
            } as UserProfile;
          });
          notifyListeners();
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'users')
      )
    );

    unsubs.push(
      onSnapshot(
        collection(db, 'adminActivityLogs'),
        (snap) => {
          if (!snap.empty) {
            store.logs = snap.docs
              .map((d) => {
                const data = d.data() as any;
                return {
                  ...data,
                  id: data.id || d.id,
                  timestamp: toIso(data.timestamp),
                } as AdminActivityLog;
              })
              .sort((a, b) => b.timestamp.localeCompare(a.timestamp));
            notifyListeners();
          }
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'adminActivityLogs')
      )
    );

    return () => {
      unsubs.forEach((u) => u());
    };
  }

  static async seedFirestoreIfEmpty(adminUid: string, adminEmail?: string): Promise<void> {
    if (seededSession) return;
    seededSession = true;

    try {
      const pkgSnap = await getDocs(collection(db, 'packages'));
      if (!pkgSnap.empty) {
        return; // Already seeded
      }

      const batch = writeBatch(db);

      for (const dest of initialDestinations) {
        const id = sanitizeId(dest.id);
        batch.set(
          doc(db, 'destinations', id),
          stripUndefined({
            id,
            name: clamp(dest.name, 120),
            slug: clamp(dest.slug, 120),
            country: clamp(dest.country, 80),
            category: dest.category,
            tagline: clamp(dest.tagline, 200),
            description: clamp(dest.description, 3000),
            image: clamp(dest.image, 1000),
            featured: Boolean(dest.featured),
            published: Boolean(dest.published),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          })
        );
      }

      for (const rawPkg of initialPackages) {
        const pkg = hydratePackage(rawPkg);
        const id = sanitizeId(pkg.id);
        batch.set(
          doc(db, 'packages', id),
          stripUndefined({
            id,
            name: clamp(pkg.name, 150),
            slug: clamp(pkg.slug, 150),
            destinationId: sanitizeId(pkg.destinationId),
            destinationName: clamp(pkg.destinationName, 120),
            category: pkg.category,
            description: clamp(pkg.description, 5000),
            durationDays: Number(pkg.durationDays) || 3,
            durationNights: Number(pkg.durationNights) || 2,
            currentPrice: Number(pkg.currentPrice) || 0,
            originalPrice: Number(pkg.originalPrice) || Number(pkg.currentPrice) || 0,
            discountPercentage: Number(pkg.discountPercentage) || 0,
            currency: 'BDT',
            mainImage: clamp(pkg.mainImage, 1000),
            availableSeats: Number(pkg.availableSeats) || 12,
            featured: Boolean(pkg.featured),
            published: Boolean(pkg.published),
            inclusions: (pkg.inclusions || []).slice(0, 30),
            exclusions: (pkg.exclusions || []).slice(0, 30),
            transportOptions: (pkg.transportOptions || []).slice(0, 5),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          })
        );
      }

      for (const tm of initialTeamMembers) {
        const id = sanitizeId(tm.id);
        batch.set(
          doc(db, 'teamMembers', id),
          stripUndefined({
            id,
            name: clamp(tm.name, 100),
            designation: clamp(tm.designation, 120),
            photo: clamp(tm.photo, 1000),
            bio: clamp(tm.bio, 1000),
            order: Number(tm.order) || 1,
            createdAt: serverTimestamp(),
          })
        );
      }

      for (const test of initialTestimonials) {
        const id = sanitizeId(test.id);
        batch.set(
          doc(db, 'testimonials', id),
          stripUndefined({
            id,
            customerName: clamp(test.customerName, 100),
            customerTitle: clamp(test.customerTitle || 'Verified Traveler', 120),
            customerPhoto: clamp(test.customerPhoto || '', 1000),
            rating: Math.min(5, Math.max(1, Number(test.rating) || 5)),
            reviewText: clamp(test.reviewText, 1500),
            approved: Boolean(test.approved),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          })
        );
      }

      for (const enq of initialEnquiries) {
        const id = sanitizeId(enq.id);
        batch.set(
          doc(db, 'enquiries', id),
          stripUndefined({
            id,
            packageId: sanitizeId(enq.packageId),
            packageName: clamp(enq.packageName, 150),
            customerName: clamp(enq.customerName, 100),
            email: clamp(enq.email, 150),
            phone: clamp(enq.phone, 20),
            numberOfTravelers: Math.max(1, Number(enq.numberOfTravelers) || 2),
            preferredDate: enq.preferredDate ? clamp(enq.preferredDate, 20) : undefined,
            note: clamp(enq.note || '', 2000),
            status: 'new',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          })
        );
      }

      for (const msg of initialContactMessages) {
        const id = sanitizeId(msg.id);
        batch.set(
          doc(db, 'contactMessages', id),
          stripUndefined({
            id,
            fullName: clamp(msg.fullName, 100),
            email: clamp(msg.email, 150),
            phone: clamp(msg.phone, 20),
            subject: clamp(msg.subject, 150),
            message: clamp(msg.message, 3000),
            read: false,
            status: 'new',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          })
        );
      }

      for (const sub of initialSubscribers) {
        const id = sanitizeId(sub.id);
        batch.set(
          doc(db, 'subscribers', id),
          stripUndefined({
            id,
            email: clamp(sub.email, 150),
            status: 'active',
            subscribedAt: serverTimestamp(),
          })
        );
      }

      batch.set(
        doc(db, 'siteSettings', 'global'),
        stripUndefined({
          id: 'global',
          siteName: clamp(initialSiteSettings.siteName, 100),
          tagline: clamp(initialSiteSettings.tagline, 200),
          logoUrl: clamp(initialSiteSettings.logoUrl, 1000),
          phone: clamp(initialSiteSettings.phone, 30),
          whatsapp: clamp(initialSiteSettings.whatsapp, 30),
          email: clamp(initialSiteSettings.email, 100),
          officeAddress: clamp(initialSiteSettings.officeAddress, 300),
          workingHours: clamp(initialSiteSettings.workingHours, 100),
          currency: 'BDT',
          updatedAt: serverTimestamp(),
        })
      );

      batch.set(
        doc(db, 'websiteContent', 'global'),
        stripUndefined({
          id: 'global',
          heroHeading: clamp(initialWebsiteContent.heroHeading, 200),
          heroSubheading: clamp(initialWebsiteContent.heroSubheading, 400),
          heroBgImage: clamp(initialWebsiteContent.heroBgImage, 1000),
          aboutStory: clamp(initialWebsiteContent.aboutStory, 5000),
          termsAndConditions: clamp(initialWebsiteContent.termsAndConditions, 10000),
          cancellationPolicy: clamp(initialWebsiteContent.cancellationPolicy, 10000),
          updatedAt: serverTimestamp(),
        })
      );

      batch.set(
        doc(db, 'adminActivityLogs', `log-seed-${Date.now()}`),
        {
          id: `log-seed-${Date.now()}`,
          adminId: adminUid,
          adminEmail: clamp(adminEmail || 'admin@wanderly.com.bd', 150),
          action: 'SEED_DATABASE',
          targetCollection: 'all',
          details: 'Initialized Firestore catalog, packages, destinations, and CMS settings.',
          timestamp: serverTimestamp(),
        }
      );

      // Seed sample bookings referencing existing packages
      for (const b of initialBookings) {
        const id = sanitizeId(b.id);
        batch.set(
          doc(db, 'bookings', id),
          stripUndefined({
            id,
            bookingReference: clamp(b.bookingReference, 32),
            userId: adminUid,
            customerName: clamp(b.customerName, 100),
            customerEmail: clamp(b.customerEmail, 150),
            customerPhone: clamp(b.customerPhone, 20),
            packageId: sanitizeId(b.packageId),
            packageName: clamp(b.packageName, 150),
            travelDate: clamp(b.travelDate, 20),
            transportMode: b.transportMode || 'bus',
            transportLabel: clamp(b.transportLabel || 'By Bus', 40),
            numberOfAdults: Math.max(1, Number(b.numberOfAdults) || 2),
            numberOfChildren: Math.max(0, Number(b.numberOfChildren) || 0),
            unitPrice: Number(b.unitPrice) || 0,
            totalPrice: Number(b.totalPrice) || 0,
            currency: 'BDT',
            specialRequests: clamp(b.specialRequests || '', 1000),
            status: 'pending',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          })
        );
      }

      await batch.commit();
    } catch (error) {
      seededSession = false;
      handleFirestoreError(error, OperationType.WRITE, 'seedBatch');
    }
  }

  // -------------------------------------------------------------
  // DESTINATIONS
  // -------------------------------------------------------------
  static getDestinations(): Destination[] {
    return store.destinations;
  }

  static getDestinationById(id: string): Destination | undefined {
    return store.destinations.find((d) => d.id === id);
  }

  static saveDestination(
    data: Partial<Destination>,
    adminEmail?: string
  ): { success: boolean; destination?: Destination; error?: string } {
    const isNew = !data.id || !store.destinations.some((d) => d.id === data.id);
    const id = sanitizeId(data.id || `dest-${Date.now()}`);
    const name = clamp(data.name || 'New Destination', 120);
    const slug = clamp(
      data.slug ||
        name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, ''),
      120
    );

    const target: Destination = {
      id,
      name,
      slug: slug || id,
      country: clamp(data.country || 'Bangladesh', 80),
      category: data.category || 'Bangladesh',
      tagline: clamp(data.tagline || '', 200),
      description: clamp(data.description || '', 3000),
      image: clamp(
        data.image ||
          'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
        1000
      ),
      featured: data.featured ?? false,
      published: data.published ?? true,
      createdAt: data.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (isNew) {
      store.destinations = [target, ...store.destinations];
    } else {
      store.destinations = store.destinations.map((d) => (d.id === target.id ? target : d));
    }
    notifyListeners();

    const docRef = doc(db, 'destinations', id);
    const basePayload = {
      id,
      name: target.name,
      slug: target.slug,
      country: target.country,
      category: target.category,
      tagline: target.tagline,
      description: target.description,
      image: target.image,
      featured: target.featured,
      published: target.published,
    };

    if (isNew) {
      setDoc(docRef, {
        ...basePayload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }).catch((err) => handleFirestoreError(err, OperationType.CREATE, `destinations/${id}`));
      this.logAdminActivity('CREATE_DESTINATION', `Added destination: ${target.name}`, 'destinations', id, adminEmail);
    } else {
      updateDoc(docRef, {
        ...basePayload,
        updatedAt: serverTimestamp(),
      }).catch((err) => handleFirestoreError(err, OperationType.UPDATE, `destinations/${id}`));
      this.logAdminActivity('UPDATE_DESTINATION', `Updated destination: ${target.name}`, 'destinations', id, adminEmail);
    }

    return { success: true, destination: target };
  }

  static deleteDestination(id: string, adminEmail?: string): { success: boolean } {
    store.destinations = store.destinations.filter((d) => d.id !== id);
    notifyListeners();

    deleteDoc(doc(db, 'destinations', id)).catch((err) =>
      handleFirestoreError(err, OperationType.DELETE, `destinations/${id}`)
    );
    this.logAdminActivity('DELETE_DESTINATION', `Deleted destination ID: ${id}`, 'destinations', id, adminEmail);
    return { success: true };
  }

  // -------------------------------------------------------------
  // TOUR PACKAGES
  // -------------------------------------------------------------
  static getPackages(): TourPackage[] {
    return store.packages;
  }

  static getPackageById(id: string): TourPackage | undefined {
    return store.packages.find((p) => p.id === id);
  }

  static savePackage(
    data: Partial<TourPackage>,
    adminEmail?: string
  ): { success: boolean; package?: TourPackage; error?: string } {
    const isNew = !data.id || !store.packages.some((p) => p.id === data.id);
    const id = sanitizeId(data.id || `pkg-${Date.now()}`);
    const name = clamp(data.name || 'New Tour Package', 150);
    const slug = clamp(
      data.slug ||
        name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, ''),
      150
    );

    const currentPrice = Math.max(0, Number(data.currentPrice) || 0);
    const originalPrice = Math.max(0, Number(data.originalPrice) || currentPrice);
    const discount =
      originalPrice > currentPrice
        ? Math.min(100, Math.round(((originalPrice - currentPrice) / originalPrice) * 100))
        : 0;
    const baseSeats = Math.max(0, Number(data.availableSeats) ?? 15);
    const durationDays = Math.max(1, Number(data.durationDays) || 3);
    const durationNights = Math.max(0, Number(data.durationNights) || 2);
    const destinationId = sanitizeId(data.destinationId || 'dest-coxs-bazar');
    const destinationName = clamp(data.destinationName || "Cox's Bazar", 120);

    const transportOptions: TransportOption[] =
      data.transportOptions && data.transportOptions.length > 0
        ? getPackageTransportOptions({
            ...(data as TourPackage),
            currentPrice,
            originalPrice,
            availableSeats: baseSeats,
            durationDays,
            durationNights,
            destinationName,
          })
        : buildDefaultTransportOptions(
            currentPrice,
            originalPrice,
            baseSeats,
            destinationName,
            durationDays,
            durationNights,
            data.description
          );

    const target: TourPackage = {
      id,
      name,
      slug: slug || id,
      destinationId,
      destinationName,
      category: data.category || 'Beach',
      description: clamp(data.description || '', 5000),
      durationDays,
      durationNights,
      currentPrice,
      originalPrice,
      discountPercentage: discount,
      currency: 'BDT',
      mainImage: clamp(
        data.mainImage ||
          'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
        1000
      ),
      availableSeats: baseSeats,
      featured: data.featured ?? false,
      published: data.published ?? true,
      inclusions: (Array.isArray(data.inclusions)
        ? data.inclusions
        : ['Resort accommodation', 'Buffet breakfast', 'Sightseeing transfers']
      ).slice(0, 30),
      exclusions: (Array.isArray(data.exclusions) ? data.exclusions : ['Personal expenses']).slice(0, 30),
      transportOptions: transportOptions.slice(0, 5),
      createdAt: data.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (isNew) {
      store.packages = [target, ...store.packages];
    } else {
      store.packages = store.packages.map((p) => (p.id === target.id ? target : p));
    }
    notifyListeners();

    const docRef = doc(db, 'packages', id);
    const basePayload = {
      id,
      name: target.name,
      slug: target.slug,
      destinationId: target.destinationId,
      destinationName: target.destinationName,
      category: target.category,
      description: target.description,
      durationDays: target.durationDays,
      durationNights: target.durationNights,
      currentPrice: target.currentPrice,
      originalPrice: target.originalPrice,
      discountPercentage: target.discountPercentage,
      currency: 'BDT',
      mainImage: target.mainImage,
      availableSeats: target.availableSeats,
      featured: target.featured,
      published: target.published,
      inclusions: target.inclusions,
      exclusions: target.exclusions,
      transportOptions: target.transportOptions,
    };

    if (isNew) {
      setDoc(docRef, {
        ...basePayload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }).catch((err) => handleFirestoreError(err, OperationType.CREATE, `packages/${id}`));
      this.logAdminActivity('CREATE_PACKAGE', `Created package: ${target.name} (৳${target.currentPrice})`, 'packages', id, adminEmail);
    } else {
      updateDoc(docRef, {
        ...basePayload,
        updatedAt: serverTimestamp(),
      }).catch((err) => handleFirestoreError(err, OperationType.UPDATE, `packages/${id}`));
      this.logAdminActivity('UPDATE_PACKAGE', `Updated package: ${target.name} (৳${target.currentPrice})`, 'packages', id, adminEmail);
    }

    return { success: true, package: target };
  }

  static deletePackage(id: string, adminEmail?: string): { success: boolean } {
    store.packages = store.packages.filter((p) => p.id !== id);
    notifyListeners();

    deleteDoc(doc(db, 'packages', id)).catch((err) =>
      handleFirestoreError(err, OperationType.DELETE, `packages/${id}`)
    );
    this.logAdminActivity('DELETE_PACKAGE', `Deleted tour package ID: ${id}`, 'packages', id, adminEmail);
    return { success: true };
  }

  // -------------------------------------------------------------
  // BOOKINGS (Authenticated Firestore Booking Engine)
  // -------------------------------------------------------------
  static getBookings(): Booking[] {
    return store.bookings;
  }

  static getRegisteredCustomers(): UserProfile[] {
    return store.users;
  }

  static createBooking(data: {
    packageId: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    travelDate: string;
    transportMode?: TravelMode;
    numberOfAdults: number;
    numberOfChildren?: number;
    specialRequests?: string;
    userId?: string;
  }): { success: boolean; booking?: Booking; error?: string } {
    const fbUser = auth.currentUser;
    if (!fbUser || !fbUser.emailVerified) {
      return {
        success: false,
        error: 'Please sign in with Google before submitting your reservation.',
      };
    }

    const pkg = this.getPackageById(data.packageId);
    if (!pkg) {
      return { success: false, error: 'Selected tour package was not found.' };
    }

    const adults = Math.min(50, Math.max(1, Number(data.numberOfAdults) || 1));
    const children = Math.min(50, Math.max(0, Number(data.numberOfChildren) || 0));
    const totalTravelers = adults + children;

    const selectedMode: TravelMode = data.transportMode || 'bus';
    const transportOpt = getTransportOption(pkg, selectedMode);
    const assignedGuide = getPackageTourGuide(pkg, selectedMode);
    const assignedHotel = getPackageHotel(pkg, selectedMode);
    const modeAvailableSeats = getPackageAvailableSeats(pkg, selectedMode);

    if (modeAvailableSeats < totalTravelers) {
      return {
        success: false,
        error: `Only ${modeAvailableSeats} seat(s) remaining for ${transportOpt.label} on this package. Cannot reserve for ${totalTravelers} travelers.`,
      };
    }

    const unitPrice = transportOpt.price;
    const adultsCost = adults * unitPrice;
    const childrenCost = Math.round(children * (unitPrice * 0.7));
    const totalPrice = adultsCost + childrenCost;

    const year = new Date().getFullYear();
    const randomHex = Math.floor(1000 + Math.random() * 9000);
    const bookingReference = `WND-${year}-${randomHex}`;
    const id = `book-${Date.now()}`;

    const newBooking: Booking = {
      id,
      bookingReference,
      userId: fbUser.uid,
      customerName: clamp(data.customerName, 100),
      customerEmail: clamp(data.customerEmail, 150),
      customerPhone: clamp(data.customerPhone, 20),
      packageId: pkg.id,
      packageName: clamp(pkg.name, 150),
      travelDate: clamp(data.travelDate, 20),
      transportMode: selectedMode,
      transportLabel: clamp(transportOpt.label, 40),
      tourGuideName: clamp(assignedGuide.name, 100),
      hotelName: clamp(assignedHotel.name, 120),
      numberOfAdults: adults,
      numberOfChildren: children,
      unitPrice,
      totalPrice,
      currency: 'BDT',
      specialRequests: clamp(data.specialRequests || '', 1000),
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    store.bookings = [newBooking, ...store.bookings];
    notifyListeners();

    const docRef = doc(db, 'bookings', id);
    setDoc(
      docRef,
      stripUndefined({
        id,
        bookingReference: newBooking.bookingReference,
        userId: fbUser.uid,
        customerName: newBooking.customerName,
        customerEmail: newBooking.customerEmail,
        customerPhone: newBooking.customerPhone,
        packageId: newBooking.packageId,
        packageName: newBooking.packageName,
        travelDate: newBooking.travelDate,
        transportMode: newBooking.transportMode,
        transportLabel: newBooking.transportLabel,
        tourGuideName: newBooking.tourGuideName,
        hotelName: newBooking.hotelName,
        numberOfAdults: newBooking.numberOfAdults,
        numberOfChildren: newBooking.numberOfChildren,
        unitPrice: newBooking.unitPrice,
        totalPrice: newBooking.totalPrice,
        currency: 'BDT',
        specialRequests: newBooking.specialRequests,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    ).catch((err) => handleFirestoreError(err, OperationType.CREATE, `bookings/${id}`));

    return { success: true, booking: newBooking };
  }

  static updateBookingStatus(
    id: string,
    newStatus: BookingStatus,
    adminNotes?: string,
    adminEmail?: string
  ): { success: boolean; error?: string } {
    const target = store.bookings.find((b) => b.id === id);
    if (!target) return { success: false, error: 'Booking not found.' };

    const oldStatus = target.status;
    const totalTravelers = target.numberOfAdults + target.numberOfChildren;
    const bookingMode: TravelMode = target.transportMode || 'bus';

    // Allocate seats when confirming a pending booking; replenish when cancelling a confirmed booking
    const seatDelta =
      newStatus === 'confirmed' && oldStatus === 'pending'
        ? -totalTravelers
        : newStatus === 'cancelled' && oldStatus === 'confirmed'
        ? totalTravelers
        : 0;

    if (seatDelta !== 0) {
      const pkg = this.getPackageById(target.packageId);
      if (pkg) {
        const updatedTransportOptions = getPackageTransportOptions(pkg).map((opt) => {
          if (opt.mode === bookingMode) {
            const currentModeSeats =
              typeof opt.availableSeats === 'number' ? opt.availableSeats : pkg.availableSeats;
            return {
              ...opt,
              availableSeats: Math.max(0, currentModeSeats + seatDelta),
            };
          }
          return opt;
        });
        const nextAvailableSeats = Math.max(0, pkg.availableSeats + seatDelta);

        store.packages = store.packages.map((p) =>
          p.id === pkg.id
            ? { ...p, availableSeats: nextAvailableSeats, transportOptions: updatedTransportOptions }
            : p
        );

        updateDoc(doc(db, 'packages', pkg.id), {
          availableSeats: nextAvailableSeats,
          transportOptions: updatedTransportOptions,
          updatedAt: serverTimestamp(),
        }).catch((err) => handleFirestoreError(err, OperationType.UPDATE, `packages/${pkg.id}`));
      }
    }

    const safeNotes = clamp(adminNotes !== undefined ? adminNotes : target.adminNotes || '', 1000);
    store.bookings = store.bookings.map((b) =>
      b.id === id
        ? {
            ...b,
            status: newStatus,
            adminNotes: safeNotes,
            updatedAt: new Date().toISOString(),
          }
        : b
    );
    notifyListeners();

    updateDoc(doc(db, 'bookings', id), {
      status: newStatus,
      adminNotes: safeNotes,
      updatedAt: serverTimestamp(),
    }).catch((err) => handleFirestoreError(err, OperationType.UPDATE, `bookings/${id}`));

    this.logAdminActivity(
      'UPDATE_BOOKING_STATUS',
      `Booking ${target.bookingReference} status changed from ${oldStatus} to ${newStatus}${safeNotes ? ` | Note: ${safeNotes}` : ''}`,
      'bookings',
      id,
      adminEmail
    );

    return { success: true };
  }

  // -------------------------------------------------------------
  // ENQUIRIES
  // -------------------------------------------------------------
  static getEnquiries(): Enquiry[] {
    return store.enquiries;
  }

  static createEnquiry(data: {
    packageId: string;
    customerName: string;
    email: string;
    phone: string;
    numberOfTravelers: number;
    preferredDate?: string;
    transportMode?: TravelMode;
    note?: string;
  }): { success: boolean; enquiry?: Enquiry; error?: string } {
    if (!data.customerName || !data.email || !data.phone) {
      return { success: false, error: 'Name, email, and phone are required.' };
    }

    const pkg = this.getPackageById(data.packageId);
    const packageId = sanitizeId(data.packageId || 'general-inquiry');
    const packageName = clamp(pkg ? pkg.name : 'General Tour Inquiry', 150);
    const selectedMode = data.transportMode || 'bus';
    const estimatedUnitPrice = pkg ? getTransportOption(pkg, selectedMode).price : undefined;
    const id = `enq-${Date.now()}`;

    const newEnquiry: Enquiry = {
      id,
      packageId,
      packageName,
      customerName: clamp(data.customerName, 100),
      email: clamp(data.email, 150),
      phone: clamp(data.phone, 20),
      numberOfTravelers: Math.min(100, Math.max(1, Number(data.numberOfTravelers) || 2)),
      preferredDate: data.preferredDate ? clamp(data.preferredDate, 20) : undefined,
      transportMode: selectedMode,
      estimatedUnitPrice,
      note: clamp(data.note || '', 2000),
      status: 'new',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    store.enquiries = [newEnquiry, ...store.enquiries];
    notifyListeners();

    setDoc(
      doc(db, 'enquiries', id),
      stripUndefined({
        id,
        packageId: newEnquiry.packageId,
        packageName: newEnquiry.packageName,
        customerName: newEnquiry.customerName,
        email: newEnquiry.email,
        phone: newEnquiry.phone,
        numberOfTravelers: newEnquiry.numberOfTravelers,
        preferredDate: newEnquiry.preferredDate,
        transportMode: newEnquiry.transportMode,
        estimatedUnitPrice: newEnquiry.estimatedUnitPrice,
        note: newEnquiry.note,
        status: 'new',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    ).catch((err) => handleFirestoreError(err, OperationType.CREATE, `enquiries/${id}`));

    return { success: true, enquiry: newEnquiry };
  }

  static updateEnquiryStatus(id: string, status: EnquiryStatus, adminEmail?: string): { success: boolean } {
    store.enquiries = store.enquiries.map((e) =>
      e.id === id ? { ...e, status, updatedAt: new Date().toISOString() } : e
    );
    notifyListeners();

    updateDoc(doc(db, 'enquiries', id), {
      status,
      updatedAt: serverTimestamp(),
    }).catch((err) => handleFirestoreError(err, OperationType.UPDATE, `enquiries/${id}`));

    this.logAdminActivity('UPDATE_ENQUIRY_STATUS', `Enquiry ${id} status set to ${status}`, 'enquiries', id, adminEmail);
    return { success: true };
  }

  static deleteEnquiry(id: string, adminEmail?: string): { success: boolean } {
    store.enquiries = store.enquiries.filter((e) => e.id !== id);
    notifyListeners();

    deleteDoc(doc(db, 'enquiries', id)).catch((err) =>
      handleFirestoreError(err, OperationType.DELETE, `enquiries/${id}`)
    );
    this.logAdminActivity('DELETE_ENQUIRY', `Deleted enquiry ID: ${id}`, 'enquiries', id, adminEmail);
    return { success: true };
  }

  // -------------------------------------------------------------
  // CONTACT MESSAGES
  // -------------------------------------------------------------
  static getContactMessages(): ContactMessage[] {
    return store.messages;
  }

  static createContactMessage(data: {
    fullName: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  }): { success: boolean; error?: string } {
    if (!data.fullName || !data.email || !data.message) {
      return { success: false, error: 'Full name, email, and message are required.' };
    }

    const id = `msg-${Date.now()}`;
    const newMsg: ContactMessage = {
      id,
      fullName: clamp(data.fullName, 100),
      email: clamp(data.email, 150),
      phone: clamp(data.phone, 20),
      subject: clamp(data.subject || 'General Inquiry', 150),
      message: clamp(data.message, 3000),
      read: false,
      status: 'new',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    store.messages = [newMsg, ...store.messages];
    notifyListeners();

    setDoc(doc(db, 'contactMessages', id), {
      id,
      fullName: newMsg.fullName,
      email: newMsg.email,
      phone: newMsg.phone,
      subject: newMsg.subject,
      message: newMsg.message,
      read: false,
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }).catch((err) => handleFirestoreError(err, OperationType.CREATE, `contactMessages/${id}`));

    return { success: true };
  }

  static markMessageRead(id: string, read: boolean = true): { success: boolean } {
    const status = read ? 'replied' : 'new';
    store.messages = store.messages.map((m) => (m.id === id ? { ...m, read, status } : m));
    notifyListeners();

    updateDoc(doc(db, 'contactMessages', id), {
      read,
      status,
      updatedAt: serverTimestamp(),
    }).catch((err) => handleFirestoreError(err, OperationType.UPDATE, `contactMessages/${id}`));

    return { success: true };
  }

  static deleteContactMessage(id: string, adminEmail?: string): { success: boolean } {
    store.messages = store.messages.filter((m) => m.id !== id);
    notifyListeners();

    deleteDoc(doc(db, 'contactMessages', id)).catch((err) =>
      handleFirestoreError(err, OperationType.DELETE, `contactMessages/${id}`)
    );
    this.logAdminActivity('DELETE_MESSAGE', `Deleted message ID: ${id}`, 'contactMessages', id, adminEmail);
    return { success: true };
  }

  // -------------------------------------------------------------
  // TESTIMONIALS
  // -------------------------------------------------------------
  static getTestimonials(onlyApproved: boolean = false): Testimonial[] {
    return onlyApproved ? store.testimonials.filter((t) => t.approved) : store.testimonials;
  }

  static submitReview(data: {
    customerName: string;
    customerTitle?: string;
    rating: number;
    reviewText: string;
  }): { success: boolean; error?: string } {
    const fbUser = auth.currentUser;
    if (!fbUser || !fbUser.emailVerified) {
      return { success: false, error: 'Please sign in with Google to submit a verified review.' };
    }

    if (!data.customerName || !data.reviewText) {
      return { success: false, error: 'Please provide your name and review details.' };
    }

    const id = `test-${Date.now()}`;
    const newTestimonial: Testimonial = {
      id,
      customerName: clamp(data.customerName, 100),
      customerTitle: clamp(data.customerTitle || 'Verified Traveler', 120),
      customerPhoto: clamp(
        fbUser.photoURL ||
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        1000
      ),
      rating: Math.min(5, Math.max(1, Number(data.rating) || 5)),
      reviewText: clamp(data.reviewText, 1500),
      approved: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    store.testimonials = [newTestimonial, ...store.testimonials];
    notifyListeners();

    setDoc(doc(db, 'testimonials', id), {
      id,
      userId: fbUser.uid,
      customerName: newTestimonial.customerName,
      customerTitle: newTestimonial.customerTitle,
      customerPhoto: newTestimonial.customerPhoto,
      rating: newTestimonial.rating,
      reviewText: newTestimonial.reviewText,
      approved: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }).catch((err) => handleFirestoreError(err, OperationType.CREATE, `testimonials/${id}`));

    return { success: true };
  }

  static setTestimonialApproval(id: string, approved: boolean, adminEmail?: string): { success: boolean } {
    store.testimonials = store.testimonials.map((t) =>
      t.id === id ? { ...t, approved, updatedAt: new Date().toISOString() } : t
    );
    notifyListeners();

    updateDoc(doc(db, 'testimonials', id), {
      approved,
      updatedAt: serverTimestamp(),
    }).catch((err) => handleFirestoreError(err, OperationType.UPDATE, `testimonials/${id}`));

    this.logAdminActivity(
      'MODERATE_TESTIMONIAL',
      `Testimonial ${id} approved state set to: ${approved}`,
      'testimonials',
      id,
      adminEmail
    );
    return { success: true };
  }

  static deleteTestimonial(id: string, adminEmail?: string): { success: boolean } {
    store.testimonials = store.testimonials.filter((t) => t.id !== id);
    notifyListeners();

    deleteDoc(doc(db, 'testimonials', id)).catch((err) =>
      handleFirestoreError(err, OperationType.DELETE, `testimonials/${id}`)
    );
    this.logAdminActivity('DELETE_TESTIMONIAL', `Deleted testimonial ID: ${id}`, 'testimonials', id, adminEmail);
    return { success: true };
  }

  // -------------------------------------------------------------
  // TEAM MEMBERS
  // -------------------------------------------------------------
  static getTeam(): TeamMember[] {
    return store.team;
  }

  static saveTeamMember(
    data: Partial<TeamMember>,
    adminEmail?: string
  ): { success: boolean; member?: TeamMember } {
    const isNew = !data.id || !store.team.some((m) => m.id === data.id);
    const id = sanitizeId(data.id || `tm-${Date.now()}`);

    const target: TeamMember = {
      id,
      name: clamp(data.name || 'Team Member', 100),
      designation: clamp(data.designation || 'Staff Guide', 120),
      photo: clamp(
        data.photo ||
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        1000
      ),
      bio: clamp(data.bio || '', 1000),
      order: Math.max(0, Number(data.order) || store.team.length + 1),
      createdAt: data.createdAt || new Date().toISOString(),
    };

    store.team = isNew
      ? [...store.team, target]
      : store.team.map((m) => (m.id === target.id ? target : m));
    notifyListeners();

    const docRef = doc(db, 'teamMembers', id);
    const basePayload = {
      id,
      name: target.name,
      designation: target.designation,
      photo: target.photo,
      bio: target.bio,
      order: target.order,
    };

    if (isNew) {
      setDoc(docRef, {
        ...basePayload,
        createdAt: serverTimestamp(),
      }).catch((err) => handleFirestoreError(err, OperationType.CREATE, `teamMembers/${id}`));
    } else {
      updateDoc(docRef, basePayload).catch((err) =>
        handleFirestoreError(err, OperationType.UPDATE, `teamMembers/${id}`)
      );
    }

    this.logAdminActivity('SAVE_TEAM_MEMBER', `Saved team member: ${target.name}`, 'teamMembers', id, adminEmail);
    return { success: true, member: target };
  }

  static deleteTeamMember(id: string, adminEmail?: string): { success: boolean } {
    store.team = store.team.filter((m) => m.id !== id);
    notifyListeners();

    deleteDoc(doc(db, 'teamMembers', id)).catch((err) =>
      handleFirestoreError(err, OperationType.DELETE, `teamMembers/${id}`)
    );
    this.logAdminActivity('DELETE_TEAM_MEMBER', `Deleted team member ID: ${id}`, 'teamMembers', id, adminEmail);
    return { success: true };
  }

  // -------------------------------------------------------------
  // NEWSLETTER SUBSCRIBERS
  // -------------------------------------------------------------
  static getSubscribers(): Subscriber[] {
    return store.subscribers;
  }

  static subscribe(email: string): { success: boolean; message: string } {
    if (!email || !email.includes('@')) {
      return { success: false, message: 'Please provide a valid email address.' };
    }

    const cleanEmail = clamp(email.toLowerCase(), 150);
    if (store.subscribers.some((s) => s.email.toLowerCase() === cleanEmail)) {
      return { success: true, message: 'You are already subscribed to Wanderly travel alerts!' };
    }

    const id = `sub-${Date.now()}`;
    const newSub: Subscriber = {
      id,
      email: cleanEmail,
      status: 'active',
      subscribedAt: new Date().toISOString(),
    };

    store.subscribers = [newSub, ...store.subscribers];
    notifyListeners();

    setDoc(doc(db, 'subscribers', id), {
      id,
      email: cleanEmail,
      status: 'active',
      subscribedAt: serverTimestamp(),
    }).catch((err) => handleFirestoreError(err, OperationType.CREATE, `subscribers/${id}`));

    return {
      success: true,
      message: 'Thank you for subscribing! Exclusive holiday deals will arrive in your inbox.',
    };
  }

  static deleteSubscriber(id: string, adminEmail?: string): { success: boolean } {
    store.subscribers = store.subscribers.filter((s) => s.id !== id);
    notifyListeners();

    deleteDoc(doc(db, 'subscribers', id)).catch((err) =>
      handleFirestoreError(err, OperationType.DELETE, `subscribers/${id}`)
    );
    this.logAdminActivity('DELETE_SUBSCRIBER', `Deleted subscriber ID: ${id}`, 'subscribers', id, adminEmail);
    return { success: true };
  }

  // -------------------------------------------------------------
  // SITE SETTINGS & CMS CONTENT
  // -------------------------------------------------------------
  static getSiteSettings(): SiteSettings {
    return store.settings;
  }

  static updateSiteSettings(
    data: Partial<SiteSettings>,
    adminEmail?: string
  ): { success: boolean; settings: SiteSettings } {
    const updated: SiteSettings = {
      ...store.settings,
      ...data,
      updatedAt: new Date().toISOString(),
    };
    store.settings = updated;
    notifyListeners();

    setDoc(
      doc(db, 'siteSettings', 'global'),
      stripUndefined({
        id: 'global',
        siteName: clamp(updated.siteName, 100),
        tagline: clamp(updated.tagline, 200),
        logoUrl: clamp(updated.logoUrl, 1000),
        phone: clamp(updated.phone, 30),
        whatsapp: clamp(updated.whatsapp, 30),
        email: clamp(updated.email, 100),
        officeAddress: clamp(updated.officeAddress, 300),
        workingHours: clamp(updated.workingHours, 100),
        currency: 'BDT',
        updatedAt: serverTimestamp(),
      }),
      { merge: true }
    ).catch((err) => handleFirestoreError(err, OperationType.WRITE, 'siteSettings/global'));

    this.logAdminActivity('UPDATE_SITE_SETTINGS', 'Global business and contact settings updated', 'siteSettings', undefined, adminEmail);
    return { success: true, settings: updated };
  }

  static getWebsiteContent(): WebsiteContent {
    return store.content;
  }

  static updateWebsiteContent(
    data: Partial<WebsiteContent>,
    adminEmail?: string
  ): { success: boolean; content: WebsiteContent } {
    const updated: WebsiteContent = {
      ...store.content,
      ...data,
      updatedAt: new Date().toISOString(),
    };
    store.content = updated;
    notifyListeners();

    setDoc(
      doc(db, 'websiteContent', 'global'),
      stripUndefined({
        id: 'global',
        heroHeading: clamp(updated.heroHeading, 200),
        heroSubheading: clamp(updated.heroSubheading, 400),
        heroBgImage: clamp(updated.heroBgImage, 1000),
        aboutStory: clamp(updated.aboutStory, 5000),
        termsAndConditions: clamp(updated.termsAndConditions, 10000),
        cancellationPolicy: clamp(updated.cancellationPolicy, 10000),
        updatedAt: serverTimestamp(),
      }),
      { merge: true }
    ).catch((err) => handleFirestoreError(err, OperationType.WRITE, 'websiteContent/global'));

    this.logAdminActivity('UPDATE_WEBSITE_CONTENT', 'Homepage and policy CMS content updated', 'websiteContent', undefined, adminEmail);
    return { success: true, content: updated };
  }

  // -------------------------------------------------------------
  // ADMIN ACTIVITY AUDIT LOG
  // -------------------------------------------------------------
  static getAdminLogs(): AdminActivityLog[] {
    return store.logs;
  }

  static logAdminActivity(
    action: string,
    details: string,
    targetCollection?: string,
    targetId?: string,
    adminEmail?: string
  ): void {
    const fbUser = auth.currentUser;
    const id = `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const newLog: AdminActivityLog = {
      id,
      adminId: fbUser?.uid || 'admin-wanderly-super',
      adminEmail: clamp(adminEmail || fbUser?.email || 'admin@wanderly.com.bd', 150),
      action: clamp(action, 100),
      targetCollection: targetCollection ? clamp(targetCollection, 100) : undefined,
      targetId: targetId ? clamp(targetId, 128) : undefined,
      details: clamp(details, 1000),
      timestamp: new Date().toISOString(),
    };

    store.logs = [newLog, ...store.logs.slice(0, 99)];
    notifyListeners();

    if (fbUser && fbUser.emailVerified) {
      setDoc(
        doc(db, 'adminActivityLogs', id),
        stripUndefined({
          id,
          adminId: fbUser.uid,
          adminEmail: newLog.adminEmail,
          action: newLog.action,
          targetCollection: newLog.targetCollection,
          targetId: newLog.targetId,
          details: newLog.details,
          timestamp: serverTimestamp(),
        })
      ).catch((err) => handleFirestoreError(err, OperationType.CREATE, `adminActivityLogs/${id}`));
    }
  }

  // -------------------------------------------------------------
  // DASHBOARD AGGREGATED METRICS
  // -------------------------------------------------------------
  static getDashboardStats(): DashboardStats {
    const bookings = this.getBookings();
    const totalBookings = bookings.length;
    const pendingBookings = bookings.filter((b) => b.status === 'pending').length;
    const totalRevenue = bookings
      .filter((b) => b.status === 'confirmed' || b.status === 'completed')
      .reduce((sum, b) => sum + b.totalPrice, 0);

    const activePackages = this.getPackages().filter((p) => p.published).length;
    const unreadMessages = this.getContactMessages().filter((m) => !m.read).length;
    const newEnquiries = this.getEnquiries().filter((e) => e.status === 'new').length;
    const pendingEnquiries = newEnquiries;
    const subscribersCount = this.getSubscribers().length;

    return {
      totalBookings,
      pendingBookings,
      totalRevenue,
      activePackages,
      unreadMessages,
      newEnquiries,
      pendingEnquiries,
      subscribersCount,
    };
  }
}

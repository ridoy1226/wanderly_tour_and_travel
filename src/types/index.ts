/**
 * Wanderly Travel Co. - Type Definitions
 * Covers all entities matching firebase-blueprint.json, StorageService, and AuthContext.
 */

export type Role = 'superadmin' | 'admin' | 'editor' | 'customer';

export interface UserProfile {
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  photoURL?: string;
  role: 'customer';
  address?: string;
  city?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AdminUser {
  adminId: string;
  fullName: string;
  email: string;
  role: 'superadmin' | 'admin' | 'editor';
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}

export type DestinationCategory = 'Bangladesh' | 'Islands' | 'Asia' | 'Europe' | 'Middle East' | string;

export interface Destination {
  id: string;
  name: string;
  slug: string;
  country: string;
  category: DestinationCategory;
  tagline: string;
  description: string;
  image: string;
  featured: boolean;
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type PackageCategory = 'Beach' | 'Mountain' | 'City' | 'Adventure' | 'Culture' | string;

export type TravelMode = 'bus' | 'train' | 'air';

export interface TransportOption {
  mode: TravelMode;
  label: string;
  price: number;
  originalPrice?: number;
  availableSeats?: number;
  itineraryOverview?: string;
  note?: string;
  tourGuideName?: string;
  tourGuideRole?: string;
  tourGuidePhone?: string;
  tourGuidePhoto?: string;
  tourGuideBio?: string;
  hotelName?: string;
  hotelCategory?: string;
  hotelLocation?: string;
  hotelRoomType?: string;
  hotelCheckInOut?: string;
  hotelAmenities?: string;
  hotelPhoto?: string;
  hotelDescription?: string;
  modeBenefits?: string[];
}

export interface TourPackage {
  id: string;
  name: string;
  slug: string;
  destinationId: string;
  destinationName: string;
  category: PackageCategory;
  description: string;
  durationDays: number;
  durationNights: number;
  currentPrice: number;
  originalPrice: number;
  discountPercentage?: number;
  currency: 'BDT';
  mainImage: string;
  availableSeats: number;
  featured: boolean;
  published: boolean;
  inclusions: string[];
  exclusions?: string[];
  transportOptions?: TransportOption[];
  createdAt?: string;
  updatedAt?: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface Booking {
  id: string;
  bookingReference: string;
  userId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  packageId: string;
  packageName: string;
  travelDate: string;
  transportMode?: TravelMode;
  transportLabel?: string;
  tourGuideName?: string;
  hotelName?: string;
  numberOfAdults: number;
  numberOfChildren: number;
  unitPrice: number;
  totalPrice: number;
  currency: 'BDT';
  specialRequests?: string;
  adminNotes?: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt?: string;
}

export type EnquiryStatus = 'new' | 'in-progress' | 'confirmed' | 'cancelled';

export interface Enquiry {
  id: string;
  packageId: string;
  packageName: string;
  customerName: string;
  email: string;
  phone: string;
  numberOfTravelers: number;
  preferredDate?: string;
  transportMode?: TravelMode;
  estimatedUnitPrice?: number;
  note?: string;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt?: string;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  read: boolean;
  status?: 'new' | 'replied' | 'archived';
  createdAt: string;
  updatedAt?: string;
}

export interface Testimonial {
  id: string;
  customerName: string;
  customerTitle: string;
  customerPhoto?: string;
  rating: number;
  reviewText: string;
  approved: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  photo: string;
  bio?: string;
  order?: number;
  createdAt?: string;
}

export interface Subscriber {
  id: string;
  email: string;
  status: 'active' | 'unsubscribed';
  subscribedAt: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  logoUrl?: string;
  phone: string;
  whatsapp: string;
  email: string;
  officeAddress: string;
  workingHours: string;
  currency: 'BDT';
  updatedAt?: string;
}

export interface WebsiteContent {
  heroHeading: string;
  heroSubheading: string;
  heroBgImage: string;
  aboutStory: string;
  termsAndConditions: string;
  cancellationPolicy: string;
  updatedAt?: string;
}

export interface AdminActivityLog {
  id: string;
  adminId: string;
  adminEmail: string;
  action: string;
  targetCollection?: string;
  targetId?: string;
  details: string;
  timestamp: string;
}

export interface DashboardStats {
  totalBookings: number;
  pendingBookings: number;
  totalRevenue: number;
  activePackages: number;
  unreadMessages: number;
  newEnquiries: number;
  pendingEnquiries: number;
  subscribersCount: number;
}

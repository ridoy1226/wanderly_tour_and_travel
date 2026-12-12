# Wanderly Travel Co. – Enterprise Tour & Travel Management System

A production-grade, full-stack travel booking and tourism management platform built with React 19, TypeScript, Tailwind CSS, and Google Firebase (Authentication, Cloud Firestore, Firebase Storage, Firebase Hosting, and 2nd Gen Cloud Functions).

Designed specifically for Bangladesh domestic tourism (Cox's Bazar, Saint Martin, Sajek Valley, Sreemangal, Sundarbans) and premium international destinations (Bali, Dubai, Switzerland) with real-time seat inventory reservation, dynamic BDT pricing, customer self-service portals, and a 14-module administrative control centre.

---

## 1. Project Overview

Wanderly Travel Co. delivers an end-to-end travel experience:
- **Public Travel Experience**: High-converting hero exploration, multi-criteria filtering by category, duration, and BDT budget, detailed itineraries with daily highlights, instant online booking requests, custom tour enquiries, customer reviews, and newsletter subscriptions.
- **Customer Self-Service Hub**: Firebase Authentication (Email/Password & Google Sign-In), profile management, and "My Bookings" with live status tracking (Pending, Confirmed, Cancelled, Completed) and cancellation requests.
- **14-Module Admin Dashboard**: Enterprise management dashboard protected by role-based access control (Superadmin / Manager / Agent) with metrics, live package CRUD, destination management, booking workflow with atomic seat replenishment on cancellation, enquiry lead routing, contact inbox, testimonial moderation, team management, newsletter subscriber CSV export, site settings editor, CMS content updates, and tamper-resistant audit logs.

---

## 2. Technology Stack

- **Frontend Core**: React 19 (`react`, `react-dom`), TypeScript 5.8+, Vite 8
- **Styling & UI**: Tailwind CSS v4, Lucide React icons, Framer Motion animations
- **Backend & Cloud Platform**: Google Firebase Suite
  - **Firebase Authentication**: Secure user identity and session management
  - **Cloud Firestore**: High-performance NoSQL database with strict schema rules and composite indexes
  - **Firebase Storage**: Secure media storage with MIME-type and file-size constraints
  - **Cloud Functions (2nd Gen)**: Node.js 20 microservices with atomic Firestore transactions
  - **Firebase Hosting**: Worldwide CDN with custom headers, caching policies, and SPA routing
- **Utilities & Tooling**: TypeScript (`tsx`), dotenv, Express, CORS

---

## 3. Project Folder Structure

```
├── .env.example                # Template for environment variables
├── .firebaserc.example         # Template for Firebase project aliases
├── firebase.json               # Firebase CLI configuration (Hosting, Rules, Functions, Emulators)
├── firebase-blueprint.json     # Schema blueprint definition for Firestore collections
├── firestore.rules             # Production security rules for Cloud Firestore
├── firestore.indexes.json      # Composite index definitions for multi-field queries
├── storage.rules               # Production security rules for Firebase Storage
├── package.json                # Project dependencies and operational scripts
├── tsconfig.json               # TypeScript compiler configuration
├── vite.config.ts              # Vite bundler build pipeline and alias resolution
├── index.html                  # HTML entry point with typography and OpenGraph meta
├── public/                     # Static assets (favicons, fallback images)
├── functions/                  # Firebase Cloud Functions (2nd Gen, Node.js 20)
│   ├── package.json            # Cloud Functions dependencies and scripts
│   ├── index.js                # Serverless Express API & Firestore background triggers
│   └── .gitignore              # Functions build ignore list
├── scripts/
│   └── seed.ts                 # Production Firestore database seeder
└── src/
    ├── main.tsx                # React DOM root initialization
    ├── App.tsx                 # Core application shell and client routing
    ├── index.css               # Global Tailwind CSS imports and fonts
    ├── types/
    │   └── index.ts            # Strict TypeScript interfaces for all data models
    ├── data/
    │   └── seedData.ts         # Comprehensive Bangladesh & global travel dataset
    ├── context/
    │   └── AuthContext.tsx     # Role-based authentication provider & state
    ├── services/
    │   ├── firebase.ts         # Firebase SDK initialization & diagnostic suite
    │   └── storage.ts          # Unified persistence layer with XSS sanitization
    ├── components/
    │   ├── Navbar.tsx          # Responsive navigation header and user drawer
    │   └── Footer.tsx          # Footer with Bangladesh emergency hotline & newsletter
    └── pages/
        ├── HomePage.tsx               # Public homepage with featured tours & hero
        ├── DestinationsPage.tsx       # Browse all destinations with category filters
        ├── DestinationDetailsPage.tsx # Single destination overview & related packages
        ├── PackagesPage.tsx           # Tour package catalog with price & duration filter
        ├── PackageDetailsPage.tsx     # Full package itinerary, highlights, and inclusions
        ├── BookingPage.tsx            # Multi-step booking form with BDT price breakdown
        ├── EnquiryPage.tsx            # Custom trip enquiry and bespoke quote form
        ├── AboutPage.tsx              # Company mission, core values, and team showcase
        ├── ContactPage.tsx            # Contact form, Dhaka office address, map location
        ├── AuthPage.tsx               # Sign In / Sign Up tabbed authentication portal
        ├── ProfilePage.tsx            # Customer profile management
        ├── MyBookingsPage.tsx         # Customer personal booking history & status
        ├── TestimonialsPage.tsx       # Verified traveler reviews & feedback submission
        ├── TermsPage.tsx              # Terms of Service & Cancellation policies
        └── AdminDashboard.tsx         # 14-module administrative management suite
```

---

## 4. Firebase Project Setup

1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Click **Add Project** and name it (e.g. `wanderly-travel-prod`).
3. Enable **Google Analytics** (optional, recommended for tracking).
4. In the project dashboard, enable the following services:
   - **Authentication**: Click *Get Started* -> Select *Email/Password* (enable both Email/Password and Email link if desired) and *Google*.
   - **Firestore Database**: Click *Create Database* -> Choose your regional location (e.g., `asia-southeast1` for lowest latency in Bangladesh/Asia) -> Select *Start in production mode*.
   - **Storage**: Click *Get Started* -> Choose your bucket location -> Start in production mode.
   - **Hosting**: Click *Get Started* to initiate hosting provisioning.

---

## 5. Firebase Configuration Instructions

1. In the Firebase Console, navigate to **Project Settings** (gear icon) -> **General** -> **Your apps**.
2. Click the **Web** icon (`</>`) to register a new web application. Enter `Wanderly Web App`.
3. Copy the configuration object provided.
4. Duplicate `.env.example` to create your local `.env` file:
   ```bash
   cp .env.example .env
   ```
5. Fill in your Firebase configuration parameters:
   ```env
   VITE_FIREBASE_API_KEY="AIzaSyYourActualApiKeyHere"
   VITE_FIREBASE_AUTH_DOMAIN="wanderly-travel-prod.firebaseapp.com"
   VITE_FIREBASE_PROJECT_ID="wanderly-travel-prod"
   VITE_FIREBASE_STORAGE_BUCKET="wanderly-travel-prod.appspot.com"
   VITE_FIREBASE_MESSAGING_SENDER_ID="123456789012"
   VITE_FIREBASE_APP_ID="1:123456789012:web:abcdef123456"
   VITE_FIREBASE_MEASUREMENT_ID="G-XXXXXXXXXX"
   VITE_USE_FIREBASE_EMULATOR="false"
   ```

---

## 6. Authentication Setup

### Email & Password
- Enabled directly from Firebase Console > Authentication > Sign-in method.
- Passwords must be at least 6 characters.

### Google Sign-In
- Add your authorized domains under Authentication > Settings > Authorized Domains (e.g., `localhost`, your Cloud Run URL, and `wanderly-travel-prod.web.app`).

### Custom Claims & Admin RBAC
Admin permissions are validated via two layers:
1. Document existence in the `/admins/{userId}` Firestore collection.
2. Optional Firebase Auth Custom Claim: `{ admin: true, role: "superadmin" }`.

---

## 7. Cloud Firestore Database Structure

| Collection | Document ID | Description & Key Fields | Read Access | Write Access |
|---|---|---|---|---|
| `admins` | `adminId` (`uid`) | Admin credentials, permissions list, active status | Admins only | Admins only |
| `users` | `userId` (`uid`) | Customer profile: email, fullName, phone, address | Owner + Admin | Owner create/update |
| `destinations` | `dest-[slug]` | Name, slug, country, category, images, featured | Public (published) | Admin only |
| `packages` | `pkg-[slug]` | Itinerary, pricing (BDT), available seats, inclusions | Public (published) | Admin only |
| `bookings` | `bookingId` | Reference code, packageId, traveler count, price, status | Owner + Admin | Public create (pending), Admin status update |
| `enquiries` | `enquiryId` | Custom requests, travelers, budget, notes, status | Admin only | Public create |
| `contactMessages` | `msgId` | Customer inquiries from contact form | Admin only | Public create |
| `testimonials` | `testimonialId` | Traveler reviews, star ratings, approval flag | Public (approved) | User create (unapproved), Admin approve |
| `teamMembers` | `memberId` | Leadership and guide profiles | Public | Admin only |
| `subscribers` | `subscriberId` | Newsletter subscriber emails and status | Admin only | Public create (active) |
| `siteSettings` | `main` | Office address, emergency phone, social URLs | Public | Admin only |
| `websiteContent` | `main` | Dynamic banners, hero headlines, promotional copy | Public | Admin only |
| `adminActivityLogs`| `logId` | Tamper-resistant audit history of admin operations | Admin only | Admin create only (Immutable) |

---

## 8. Firebase Storage Configuration

Security rules in `storage.rules` enforce:
- Max file size limit: **5MB** per upload.
- Allowed MIME types: `image/jpeg`, `image/png`, `image/webp`, `image/svg+xml`.
- Public read access for published assets under `/packages/**`, `/destinations/**`, `/branding/**`, `/team/**`.
- Write/delete operations strictly restricted to authenticated administrators.

---

## 9. Cloud Functions Setup & Billing Notice

### ⚠️ IMPORTANT BILLING REQUIREMENT
> **Firebase Cloud Functions (2nd Generation)** runs on Google Cloud Run and Google Cloud Build.
> Deploying Cloud Functions **REQUIRES** upgrading your Firebase Project from the free Spark plan to the **pay-as-you-go Blaze plan**.
> 
> *Google Cloud provides a generous free tier every month (2M function invocations, 400,000 GB-seconds memory, 5GB outbound networking).*
> *If you are on the free Spark plan, the client application will use its built-in client-side Firestore fallbacks automatically.*

### Cloud Functions Features (`functions/index.js`)
- **Node.js 20 Compatibility**: Modern runtime engine.
- **`POST /api/bookings`**: Server-side atomic transaction verifying available seats and locking booking reference.
- **`PATCH /api/bookings/:id/status`**: Role-validated status updates with seat replenishment if cancelled.
- **`POST /api/subscribers`**: Deduplicated newsletter subscription handler.
- **`POST /api/contact`**: Contact message ingestion with sanitization.
- **`POST /api/admin/bootstrap`**: Secure one-time initial Superadmin provisioning.
- **`onBookingCreated` Trigger**: Automatic logging and destination booking counter incrementation.

---

## 10. Local Development Instructions

### Prerequisites
- Node.js 20+ installed
- npm or bun package manager

### Running the Frontend
1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Start the local development server:
   ```bash
   npm run dev
   ```
3. Open your browser at `http://localhost:3000`.

---

## 11. Firebase Local Emulator Instructions

The repository includes pre-configured emulators for Auth, Firestore, Storage, Hosting, Functions, and the Emulator UI.

1. Install Firebase CLI globally (if not already installed):
   ```bash
   npm install -g firebase-tools
   ```
2. Log in to Firebase:
   ```bash
   firebase login
   ```
3. Set your project alias:
   ```bash
   firebase use --add
   ```
4. Start the emulators:
   ```bash
   firebase emulators:start
   ```
5. Access points:
   - **Emulator UI**: `http://localhost:4000`
   - **Firestore Emulator**: `localhost:8080`
   - **Auth Emulator**: `localhost:9099`
   - **Functions Emulator**: `localhost:5001`
   - **Storage Emulator**: `localhost:9199`
   - **Hosting Emulator**: `localhost:5000`

6. In your `.env` file, toggle:
   ```env
   VITE_USE_FIREBASE_EMULATOR="true"
   ```

---

## 12. Deployment Instructions

### Step 1: Build the Production Frontend
Compile and bundle the production distribution:
```bash
npm run build
```
This will generate optimized production assets in the `/dist` directory.

### Step 2: Deploy Cloud Firestore Rules & Indexes
Deploy security rules and composite indexes:
```bash
firebase deploy --only firestore:rules,firestore:indexes
```

### Step 3: Deploy Firebase Storage Rules
Deploy media upload constraints:
```bash
firebase deploy --only storage
```

### Step 4: Deploy Cloud Functions (Requires Blaze Plan)
Install function dependencies and deploy:
```bash
cd functions
npm install
cd ..
firebase deploy --only functions
```

### Step 5: Deploy Firebase Hosting
Deploy the bundled web application to Firebase's global CDN:
```bash
firebase deploy --only hosting
```

### Deploy Everything Together
```bash
firebase deploy
```

---

## 13. Initial Superadmin Account Creation Instructions

To log in to the Admin Dashboard for the first time:

### Method A: Using the Automated Database Seeder
Run the database seed script to populate initial collections and create the root superadmin profile:
```bash
npm run seed
```
This provisions the superadmin document at `/admins/admin-super`.

### Method B: Via Firebase Console
1. In Firebase Console, go to **Authentication** > **Add user**.
2. Create an account with your desired admin email (e.g. `admin@wanderly.com`) and secure password.
3. Copy the generated **UID**.
4. Go to **Firestore Database** > Start collection `admins`.
5. Create a document with the Document ID set to the user's **UID**:
   ```json
   {
     "id": "<COPIED_UID>",
     "email": "admin@wanderly.com",
     "fullName": "Executive Superadmin",
     "role": "superadmin",
     "permissions": ["ALL"],
     "isActive": true,
     "createdAt": "2026-01-01T00:00:00Z"
   }
   ```
6. Log in to Wanderly Travel Co. and click **Admin** in the top navigation bar.

---

## 14. Troubleshooting Guide

| Issue | Cause | Solution |
|---|---|---|
| `Missing or insufficient permissions` | Firestore or Storage rule denial | Verify the user is logged in and, for admin routes, that their UID exists in the `/admins` collection. |
| Cloud Functions deployment errors | Firebase project is on Spark plan | Cloud Functions requires the Firebase Blaze pay-as-you-go plan. Upgrade project billing in Firebase Console. |
| Page refresh returns 404 on Hosting | Missing SPA rewrite rule | Verify `firebase.json` has `"rewrites": [{"source": "**", "destination": "/index.html"}]`. |
| Seed script fails with Auth error | Missing Firebase API keys in `.env` | Ensure `.env` is populated with valid Firebase project credentials. |
| Storage image upload rejected | File exceeds 5MB or invalid MIME | Ensure image is JPEG, PNG, WebP, or SVG and under 5 megabytes. |

---

## 15. License & Support

Distributed under the Apache-2.0 License.  
For technical support or inquiries, contact **support@wanderlytravel.com** or call the 24/7 Dhaka Headquarters Hotline: **+880 1711-000000**.

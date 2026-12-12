# Wanderly Travel Co. – Firebase Project Setup & Architecture Guide

A production-grade, full-stack Tour & Travel Management System built for the Bangladesh travel market, powered by Firebase Authentication, Cloud Firestore, Firebase Storage, and Node.js Cloud Functions.

---

## 1. Prerequisites
- **Node.js**: v20 or higher
- **Firebase CLI**: Installed globally via `npm install -g firebase-tools`
- **Google / Firebase Account**: [Firebase Console](https://console.firebase.google.com/)

---

## 2. Firebase Console Setup (Step-by-Step)

### Step 1: Create a Firebase Project
1. Go to the [Firebase Console](https://console.firebase.google.com/) and click **"Add project"**.
2. Name your project: `wanderly-travel-bd` (or your preferred name).
3. Disable Google Analytics (optional for initial setup) and click **Create project**.

### Step 2: Register a Web App
1. On the Project Overview page, click the **Web icon (`</>`)** to add an app.
2. App nickname: `Wanderly Travel Web`.
3. Check the box for **"Also set up Firebase Hosting for this app"**.
4. Click **Register app**.
5. Copy the `firebaseConfig` object values provided in the console.

### Step 3: Enable Firebase Authentication
1. In the left navigation, select **Build > Authentication**.
2. Click **Get Started**.
3. Under the **Sign-in method** tab:
   - Enable **Email/Password** (Email/Password ON; Email link optional).
   - Enable **Google** (recommended for seamless customer login).
4. Save your configuration.

### Step 4: Create Cloud Firestore Database
1. Select **Build > Firestore Database** and click **Create database**.
2. **Database location**: Choose `asia-south1` (Mumbai) or `asia-southeast1` (Singapore) for optimal low-latency performance in Bangladesh.
3. Start in **Production mode** (Security rules will be deployed in Step 6).

### Step 5: Enable Firebase Storage
1. Select **Build > Storage** and click **Get Started**.
2. Choose **Production mode** and accept the default bucket location.
3. Click **Done**.

---

## 3. Local Environment Configuration

Copy the example environment template:
```bash
cp .env.example .env
```

Open `.env` and insert your actual Firebase Web configuration keys:
```env
VITE_FIREBASE_API_KEY="AIzaSyYourActualApiKeyHere"
VITE_FIREBASE_AUTH_DOMAIN="your-project-id.firebaseapp.com"
VITE_FIREBASE_PROJECT_ID="your-project-id"
VITE_FIREBASE_STORAGE_BUCKET="your-project-id.appspot.com"
VITE_FIREBASE_MESSAGING_SENDER_ID="123456789012"
VITE_FIREBASE_APP_ID="1:123456789012:web:abcdef123456"
VITE_FIREBASE_MEASUREMENT_ID="G-XXXXXXXXXX"

# Set to "false" for live cloud; "true" when running local emulators
VITE_USE_FIREBASE_EMULATOR="false"
```

For plain standalone HTML pages, update `public/assets/js/firebase/firebase-config.js` with the same credentials.

---

## 4. Deploying Firebase Security Rules & Indexes

Login to the Firebase CLI in your terminal:
```bash
firebase login
```

Associate your workspace with your Firebase project:
```bash
firebase use --add
# Select your newly created project from the list and give it alias 'default'
```

Deploy security rules and database indexes:
```bash
# Deploy Firestore security rules
firebase deploy --only firestore:rules

# Deploy Firestore composite indexes
firebase deploy --only firestore:indexes

# Deploy Firebase Storage security rules
firebase deploy --only storage
```

---

## 5. Firebase Cloud Functions Setup (Node.js)

1. Navigate to the functions directory and install dependencies:
   ```bash
   cd functions
   npm install
   cd ..
   ```
2. Deploy the backend functions:
   ```bash
   firebase deploy --only functions
   ```

### Functions Overview:
- `createBookingRequest`: Validates traveler count and package seat availability, calculates the official price in BDT (৳) on the server, and creates the booking within an atomic transaction.
- `updateBookingStatus`: Allows verified admins to confirm, complete, or cancel bookings, automatically replenishing seats if cancelled.
- `getDashboardMetrics`: Aggregates active packages, destinations, new enquiries, unread messages, and subscribers for the admin overview.
- `bootstrapAdmin`: Securely grants custom admin claims to the primary administrator.

---

## 6. Initial Administrator Account Provisioning

Security rules enforce that only accounts registered in `/admins/{uid}` can access the dashboard. To initialize your first admin:
1. Register a user in your web app or Firebase Auth Console (e.g. `admin@wanderly.com.bd`).
2. Run the secure bootstrapping function or manually create a document in Cloud Firestore:
   - **Collection**: `admins`
   - **Document ID**: `[UID of the created user]`
   - **Fields**:
     ```json
     {
       "adminId": "[UID]",
       "fullName": "Super Administrator",
       "email": "admin@wanderly.com.bd",
       "role": "superadmin",
       "isActive": true,
       "createdAt": "[Current Timestamp]"
     }
     ```

---

## 7. Local Firebase Emulator Suite (Offline Development)

To test locally without touching live production quotas:
```bash
firebase emulators:start
```
The emulator UI will be available at: `http://localhost:4000`
- Auth Emulator: `localhost:9099`
- Firestore Emulator: `localhost:8080`
- Storage Emulator: `localhost:9199`
- Cloud Functions: `localhost:5001`

To connect the application to the emulators, set:
```env
VITE_USE_FIREBASE_EMULATOR="true"
```

---

## 8. Verifying Connectivity
The centralized module `src/services/firebase.ts` exposes a built-in diagnostic test:
```typescript
import { testFirebaseConnection } from './services/firebase';

const result = await testFirebaseConnection();
console.log(result.message);
```
- **Placeholder Warning**: Alerts when `AIzaSy_PLACEHOLDER_API_KEY` is detected.
- **Server Reachability**: Confirms Firestore read/write network capability.
- **Security Rule Enforcement**: Confirms the Zero-Trust rule engine is actively filtering requests.

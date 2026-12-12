/**
 * Wanderly Travel Co. - Firebase Cloud Functions (2nd Gen)
 * Runtime: Node.js 20
 * Billing Requirement: Google Cloud / Firebase Blaze Plan (Pay-as-you-go)
 */

const { onRequest } = require('firebase-functions/v2/https');
const { onDocumentCreated, onDocumentUpdated } = require('firebase-functions/v2/firestore');
const logger = require('firebase-functions/logger');
const admin = require('firebase-admin');
const express = require('express');
const cors = require('cors');

// Initialize Firebase Admin SDK
admin.initializeApp();
const db = admin.firestore();
const auth = admin.auth();

// Express Application Setup
const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

// -----------------------------------------------------------------------------
// Middleware: Admin Authorization Check
// -----------------------------------------------------------------------------
async function requireAdmin(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized: Missing or invalid token format' });
    }

    const idToken = authHeader.split('Bearer ')[1];
    const decodedToken = await auth.verifyIdToken(idToken);
    req.user = decodedToken;

    // Check custom claims or admin document
    if (decodedToken.admin === true) {
      return next();
    }

    const adminDoc = await db.collection('admins').doc(decodedToken.uid).get();
    if (adminDoc.exists && adminDoc.data().isActive) {
      req.adminData = adminDoc.data();
      return next();
    }

    return res.status(403).json({ error: 'Forbidden: Admin access required' });
  } catch (error) {
    logger.error('Authentication verification failed:', error);
    return res.status(401).json({ error: 'Unauthorized: Invalid authentication token' });
  }
}

// -----------------------------------------------------------------------------
// Endpoint: Health Check
// -----------------------------------------------------------------------------
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    service: 'Wanderly Cloud Functions API',
    timestamp: new Date().toISOString(),
    nodeVersion: process.version,
  });
});

// -----------------------------------------------------------------------------
// Endpoint: Create Booking (Atomic Transaction with Seat Reservation)
// -----------------------------------------------------------------------------
app.post('/bookings', async (req, res) => {
  try {
    const {
      packageId,
      customerName,
      customerEmail,
      customerPhone,
      numberOfAdults,
      numberOfChildren = 0,
      travelDate,
      specialRequests = '',
      userId = null,
    } = req.body;

    // Basic Validation
    if (!packageId || !customerName || !customerEmail || !customerPhone || !travelDate || !numberOfAdults) {
      return res.status(400).json({ error: 'Missing required booking fields' });
    }

    const adultCount = Number(numberOfAdults);
    const childCount = Number(numberOfChildren);
    const totalTravelers = adultCount + childCount;

    if (adultCount < 1 || totalTravelers > 20) {
      return res.status(400).json({ error: 'Invalid traveler count (minimum 1 adult, max 20 travelers)' });
    }

    // Atomic Firestore Transaction
    const packageRef = db.collection('packages').doc(packageId);
    const newBookingRef = db.collection('bookings').doc();

    const bookingResult = await db.runTransaction(async (transaction) => {
      const packageDoc = await transaction.get(packageRef);
      if (!packageDoc.exists) {
        throw new Error('Selected tour package not found');
      }

      const pkg = packageDoc.data();
      if (!pkg.published) {
        throw new Error('This tour package is currently not available for booking');
      }

      const availableSeats = Number(pkg.availableSeats ?? 10);
      if (availableSeats < totalTravelers) {
        throw new Error(`Only ${availableSeats} seat(s) remaining for this package.`);
      }

      // Calculate server-authoritative BDT price
      const adultPrice = pkg.currentPrice || 0;
      const childPrice = Math.round(adultPrice * 0.7);
      const subtotal = (adultPrice * adultCount) + (childPrice * childCount);
      const tax = Math.round(subtotal * 0.05); // 5% Govt Tax/Tourism levy
      const totalPrice = subtotal + tax;

      // Deduct seats
      transaction.update(packageRef, {
        availableSeats: availableSeats - totalTravelers,
        updatedAt: new Date().toISOString(),
      });

      // Generate human-friendly booking reference
      const bookingRefCode = `WTC-${Math.floor(100000 + Math.random() * 900000)}`;

      const bookingData = {
        id: newBookingRef.id,
        bookingReference: bookingRefCode,
        packageId,
        packageName: pkg.name,
        destinationName: pkg.destinationName || 'Bangladesh Tour',
        userId: userId || null,
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim().toLowerCase(),
        customerPhone: customerPhone.trim(),
        numberOfAdults: adultCount,
        numberOfChildren: childCount,
        travelDate,
        totalPrice,
        currency: 'BDT',
        status: 'pending',
        specialRequests: specialRequests.trim().substring(0, 500),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      transaction.set(newBookingRef, bookingData);
      return bookingData;
    });

    logger.info(`Booking created successfully: ${bookingResult.bookingReference}`, {
      bookingId: bookingResult.id,
      packageId,
      totalPrice: bookingResult.totalPrice,
    });

    return res.status(201).json({
      success: true,
      message: 'Booking request created successfully. Our team will verify and contact you shortly.',
      booking: bookingResult,
    });
  } catch (error) {
    logger.error('Error creating booking transaction:', error);
    return res.status(400).json({ error: error.message || 'Failed to complete booking' });
  }
});

// -----------------------------------------------------------------------------
// Endpoint: Update Booking Status (Admin Only with Seat Replenishment)
// -----------------------------------------------------------------------------
app.patch('/bookings/:bookingId/status', requireAdmin, async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { status, adminNotes = '' } = req.body;

    const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
    }

    const bookingRef = db.collection('bookings').doc(bookingId);

    await db.runTransaction(async (transaction) => {
      const bookingDoc = await transaction.get(bookingRef);
      if (!bookingDoc.exists) {
        throw new Error('Booking record not found');
      }

      const booking = bookingDoc.data();
      const previousStatus = booking.status;

      // If transition to cancelled and not previously cancelled, replenish package seats
      if (status === 'cancelled' && previousStatus !== 'cancelled') {
        const pkgRef = db.collection('packages').doc(booking.packageId);
        const pkgDoc = await transaction.get(pkgRef);
        if (pkgDoc.exists) {
          const totalSeatsToReturn = (booking.numberOfAdults || 1) + (booking.numberOfChildren || 0);
          const currentSeats = Number(pkgDoc.data().availableSeats || 0);
          transaction.update(pkgRef, {
            availableSeats: currentSeats + totalSeatsToReturn,
            updatedAt: new Date().toISOString(),
          });
        }
      }

      // Update booking
      transaction.update(bookingRef, {
        status,
        adminNotes: adminNotes.trim(),
        updatedAt: new Date().toISOString(),
      });

      // Audit Log
      const auditRef = db.collection('adminActivityLogs').doc();
      transaction.set(auditRef, {
        id: auditRef.id,
        adminId: req.user.uid,
        adminName: req.adminData?.fullName || req.user.email || 'Admin',
        action: 'UPDATE_BOOKING_STATUS',
        targetCollection: 'bookings',
        targetId: bookingId,
        details: `Updated booking ${booking.bookingReference || bookingId} status from ${previousStatus} to ${status}`,
        timestamp: new Date().toISOString(),
      });
    });

    return res.status(200).json({ success: true, message: `Booking status updated to ${status}` });
  } catch (error) {
    logger.error('Error updating booking status:', error);
    return res.status(400).json({ error: error.message || 'Failed to update booking status' });
  }
});

// -----------------------------------------------------------------------------
// Endpoint: Newsletter Subscription (Duplicate-Safe)
// -----------------------------------------------------------------------------
app.post('/subscribers', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'A valid email address is required' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const existing = await db.collection('subscribers')
      .where('email', '==', cleanEmail)
      .limit(1)
      .get();

    if (!existing.empty) {
      return res.status(200).json({
        success: true,
        message: 'You are already subscribed to Wanderly Travel Co. updates!',
      });
    }

    const subscriberRef = db.collection('subscribers').doc();
    await subscriberRef.set({
      id: subscriberRef.id,
      email: cleanEmail,
      subscribedAt: new Date().toISOString(),
      status: 'active',
      source: 'website_footer',
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you for subscribing to our Bangladesh and global travel newsletter!',
    });
  } catch (error) {
    logger.error('Error subscribing email:', error);
    return res.status(500).json({ error: 'Failed to record newsletter subscription' });
  }
});

// -----------------------------------------------------------------------------
// Endpoint: Contact Message Submission
// -----------------------------------------------------------------------------
app.post('/contact', async (req, res) => {
  try {
    const { fullName, email, phone = '', subject, message } = req.body;

    if (!fullName || !email || !subject || !message) {
      return res.status(400).json({ error: 'Full name, email, subject, and message are required' });
    }

    const contactRef = db.collection('contactMessages').doc();
    await contactRef.set({
      id: contactRef.id,
      fullName: fullName.trim().substring(0, 100),
      email: email.trim().toLowerCase().substring(0, 150),
      phone: phone.trim().substring(0, 20),
      subject: subject.trim().substring(0, 150),
      message: message.trim().substring(0, 3000),
      status: 'unread',
      createdAt: new Date().toISOString(),
    });

    return res.status(201).json({
      success: true,
      message: 'Your message has been sent to our customer care team in Dhaka. We will respond within 24 hours.',
    });
  } catch (error) {
    logger.error('Error submitting contact message:', error);
    return res.status(500).json({ error: 'Failed to submit contact message' });
  }
});

// -----------------------------------------------------------------------------
// Endpoint: Dashboard Aggregated Metrics (Admin Only)
// -----------------------------------------------------------------------------
app.get('/metrics', requireAdmin, async (req, res) => {
  try {
    const [bookingsSnap, packagesSnap, enquiriesSnap, subscribersSnap] = await Promise.all([
      db.collection('bookings').get(),
      db.collection('packages').get(),
      db.collection('enquiries').get(),
      db.collection('subscribers').get(),
    ]);

    let totalRevenue = 0;
    let pendingBookings = 0;
    let confirmedBookings = 0;

    bookingsSnap.forEach((doc) => {
      const data = doc.data();
      if (data.status === 'confirmed' || data.status === 'completed') {
        totalRevenue += Number(data.totalPrice || 0);
      }
      if (data.status === 'pending') pendingBookings++;
      if (data.status === 'confirmed') confirmedBookings++;
    });

    res.status(200).json({
      totalBookings: bookingsSnap.size,
      pendingBookings,
      confirmedBookings,
      totalRevenueBDT: totalRevenue,
      totalPackages: packagesSnap.size,
      totalEnquiries: enquiriesSnap.size,
      totalSubscribers: subscribersSnap.size,
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error fetching dashboard metrics:', error);
    res.status(500).json({ error: 'Failed to aggregate system metrics' });
  }
});

// -----------------------------------------------------------------------------
// Endpoint: Bootstrap First Superadmin (One-Time Setup Barrier)
// -----------------------------------------------------------------------------
app.post('/admin/bootstrap', async (req, res) => {
  try {
    const { email, password, fullName, setupSecret } = req.body;

    const expectedSecret = process.env.ADMIN_BOOTSTRAP_SECRET || 'wanderly-initial-setup-2025';
    if (!setupSecret || setupSecret !== expectedSecret) {
      return res.status(403).json({ error: 'Invalid or missing bootstrap setup secret' });
    }

    if (!email || !password || password.length < 6) {
      return res.status(400).json({ error: 'Valid email and minimum 6-character password required' });
    }

    // Check if any active superadmin already exists
    const existingAdmins = await db.collection('admins')
      .where('role', '==', 'superadmin')
      .where('isActive', '==', 'true')
      .limit(1)
      .get();

    if (!existingAdmins.empty) {
      return res.status(400).json({ error: 'Superadmin account already bootstrapped for this project.' });
    }

    // Create Firebase Auth User
    let userRecord;
    try {
      userRecord = await auth.getUserByEmail(email);
    } catch {
      userRecord = await auth.createUser({
        email,
        password,
        displayName: fullName || 'Super Administrator',
      });
    }

    // Set Custom Claims
    await auth.setCustomUserClaims(userRecord.uid, { admin: true, role: 'superadmin' });

    // Create Firestore Admin Record
    await db.collection('admins').doc(userRecord.uid).set({
      id: userRecord.uid,
      email: userRecord.email,
      fullName: fullName || 'Super Administrator',
      role: 'superadmin',
      permissions: ['ALL'],
      createdAt: new Date().toISOString(),
      isActive: true,
    });

    return res.status(201).json({
      success: true,
      message: `Superadmin account bootstrapped successfully for ${email}. You can now sign in to Admin Dashboard.`,
      uid: userRecord.uid,
    });
  } catch (error) {
    logger.error('Bootstrap error:', error);
    return res.status(500).json({ error: error.message || 'Failed to bootstrap superadmin' });
  }
});

// Export Express App as 2nd-Gen HTTP Cloud Function
exports.api = onRequest(
  {
    cors: true,
    region: 'us-central1',
    maxInstances: 10,
    memory: '256MiB',
    timeoutSeconds: 60,
  },
  app
);

// -----------------------------------------------------------------------------
// Background Event: onBookingCreated (Firestore Trigger)
// -----------------------------------------------------------------------------
exports.onBookingCreated = onDocumentCreated('bookings/{bookingId}', async (event) => {
  const snapshot = event.data;
  if (!snapshot) return;

  const booking = snapshot.data();
  logger.info(`New booking created trigger fired for reference: ${booking.bookingReference}`);

  // Update destination booking stats
  try {
    if (booking.packageId) {
      const pkgDoc = await db.collection('packages').doc(booking.packageId).get();
      if (pkgDoc.exists && pkgDoc.data().destinationId) {
        const destRef = db.collection('destinations').doc(pkgDoc.data().destinationId);
        await destRef.update({
          bookingCount: admin.firestore.FieldValue.increment(1),
        });
      }
    }
  } catch (err) {
    logger.warn('Could not increment destination booking count:', err);
  }
});

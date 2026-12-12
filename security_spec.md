# Security Specification & Payload TDD (`security_spec.md`)

## 1. Data Invariants
1. **Identity Integrity:** A user profile in `/users/{userId}` can only be created or updated by the authenticated, email-verified owner (`request.auth.uid == userId`), and `role` MUST remain `'customer'` (cannot self-elevate to `'admin'` or `'superadmin'`).
2. **Booking Ownership & Relational Reference:** A booking in `/bookings/{bookingId}` MUST reference an existing package (`exists(/databases/$(database)/documents/packages/$(incoming().packageId))`), MUST be created with `status == 'pending'`, `currency == 'BDT'`, and `userId == request.auth.uid`. Only an Admin can transition booking status (`pending` -> `confirmed` / `completed` / `cancelled`). Terminal states (`completed`, `cancelled`) are locked against non-admin updates.
3. **PII Isolation:** Collections containing personal contact details (`/users`, `/bookings`, `/enquiries`, `/contactMessages`, `/subscribers`) MUST NOT permit blanket public or `isSignedIn()` reads. Customers can only read their own `/users/{userId}` document and list `/bookings` where `resource.data.userId == request.auth.uid`.
4. **Public Catalog Integrity:** `/destinations` and `/packages` allow public reads ONLY where `resource.data.published == true` (or `isAdmin()`), and `/testimonials` allows public reads ONLY where `resource.data.approved == true` (or `isAdmin()`). New customer-submitted reviews MUST set `approved == false`.
5. **Immutable Audit Trail & Server Timestamps:** `/adminActivityLogs` permits create-only by Admins with `adminId == request.auth.uid` and forbids all `update`/`delete` operations. All `createdAt`/`updatedAt` timestamps on protected writes use `request.time`.

## 2. The "Dirty Dozen" Attack Payloads
1. **Privilege Escalation on Signup:** `/users/u1` create with `{ "userId": "u1", "email": "attacker@test.com", "role": "superadmin", "createdAt": "..." }` -> Rejected (`role != 'customer'`).
2. **Shadow Field Injection on Profile Update:** `/users/u1` update adding `{ "isAdmin": true }` -> Rejected (`affectedKeys().hasOnly(...)`).
3. **Spoofed Admin Email Unverified:** Request with `token.email == "demotes89@gmail.com"` and `email_verified == false` -> Rejected (`email_verified == true` required).
4. **ID Poisoning Attack:** Writing to `/packages/<2000-char-junk-id>` -> Rejected (`isValidId()` regex & length <= 128).
5. **Other User's Booking Read/List:** Customer `u2` listing `/bookings` without `where('userId', '==', 'u2')` -> Rejected (`resource.data.userId == request.auth.uid`).
6. **Booking Forged Initial Status:** Creating `/bookings/b1` with `{ "status": "confirmed" }` -> Rejected (`status == 'pending'` required on create).
7. **Booking Orphaned Package Reference:** Creating `/bookings/b1` with `packageId: "non-existent-pkg"` -> Rejected (`exists()` package check).
8. **Auto-Approved Review Bypass:** Customer creating `/testimonials/t1` with `{ "approved": true }` -> Rejected (`approved == false` enforced for non-admins).
9. **Immutable CreatedAt Tampering:** Updating `/users/u1` and changing `createdAt` -> Rejected (`incoming().createdAt == existing().createdAt`).
10. **PII Leak on Contact Messages:** Signed-in non-admin user trying `getDocs(collection(db, 'contactMessages'))` -> Rejected (`isAdmin()` only).
11. **Oversized String DoW Attack:** Creating `/contactMessages/m1` with a 50KB `message` string -> Rejected (`message.size() <= 3000`).
12. **Audit Log Deletion:** Admin attempting to delete `/adminActivityLogs/log1` -> Rejected (`allow update, delete: if false`).

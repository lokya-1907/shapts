# SHAPTS Architecture

## Stack
- **Frontend**: React + Vite + Tailwind + React Query + Zustand (contexts)
- **Backend**: Node.js + Express + Socket.IO
- **Database**: MongoDB Atlas (Mongoose models with AES encrypted fields)
- **Notifications**: NodeMailer + Twilio
- **Realtime**: Socket.IO for video signalling, WebRTC on client

## Layers
1. **API Gateway**: Express app with global middlewares (helmet, cors, compression)
2. **Domain Services**: Controllers delegate to services (AI, PDF, QR, Video, Backup)
3. **Persistence**: Mongoose schemas for Users, Doctors, Appointments, Prescriptions, Reports, Inventory, Notifications, AuditLog
4. **Workers**: Reminder job for SMS/email, backup job
5. **Frontend clients**: Role-based dashboards with router guards and Query cache

## Security
- JWT Access + Refresh tokens, stored client-side (localStorage for demo)
- RBAC middleware enforces role
- AES-256 encryption utility for sensitive profile fields
- Rate limiter middleware for brute-force protection
- Helmet + cors + compression baseline security
- AuditLog captures admin-sensitive changes (placeholder for now)

## Deployment
- **Frontend**: Vercel (build `npm run build`, output `dist`)
- **Backend**: Render (Node service + background worker for cron jobs)
- **Database**: MongoDB Atlas with daily backups + IP safelist
- **Env Management**: `.env` per service, secrets stored in platform settings

## Data Flow
1. Patient logs in → obtains JWT → React Query attaches Authorization header.
2. Booking request hits `/patients/appointments` → controller persists appointment → reminder job sends SMS/email.
3. Doctor updates availability & generates prescriptions → PDF + QR service produce downloadable artifact.
4. Admin dashboard aggregates metrics via `/admin/analytics` and can trigger `backupService`.
5. Utility routes supply video tokens & QR verification for pharmacists.


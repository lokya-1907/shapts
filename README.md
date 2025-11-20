# Smart Health Appointment & Prescription Tracker System (SHAPTS)

Modern MERN application enabling Patients, Doctors, and Admins to coordinate appointments, digital prescriptions, AI symptom checks, inventory, and notifications.

## Stack
- React + Vite + Tailwind + React Query + Socket.IO client
- Node.js + Express + Socket.IO + Mongoose
- MongoDB Atlas
- NodeMailer (email) & Twilio (SMS)
- PDFKit, AES-256 encryption utilities

## Folder Structure
```
shap/
├── backend/   # Express API, Mongoose models, services
├── frontend/  # React app with role-based dashboards
└── docs/      # API + architecture reference
```

## Getting Started
### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev   # http://localhost:5173
```

## Key Features
- Secure JWT auth with RBAC and rate limiting
- Patient: doctor catalog, booking lifecycle, AI symptom checker, report uploads, reminders, video token request
- Doctor: availability editor, digital prescriptions with QR/PDF, voice-to-text, patient records
- Admin: user & inventory management, analytics dashboards, broadcast notifications, backup trigger
- Notifications: email + SMS via NodeMailer/Twilio wrappers
- Documentation: `docs/api.md` and `docs/architecture.md`

## Deployment
- Frontend → Vercel (`npm run build`)
- Backend → Render (`npm run start`)
- Database → MongoDB Atlas
- Configure env vars for SMTP, Twilio, JWT secrets, AES key, Mongo URI.

## Future Enhancements
- HL7/FHIR integrations
- Insurance + payments
- Wearable data ingestion
- Offline-first mobile apps
- Blockchain prescription ledger


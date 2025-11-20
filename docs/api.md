# SHAPTS REST API Reference

Base URL: `https://<render-app>.onrender.com/api`

## Auth

| Method | Path            | Description                | Body                                                                 |
| ------ | --------------- | -------------------------- | -------------------------------------------------------------------- |
| POST   | `/auth/register`| Register patient/doctor    | `{name,email,phone,password,role}`                                   |
| POST   | `/auth/login`   | Login & receive JWT tokens | `{email,password}`                                                   |

## Patient Module

| Method | Path                        | Description                              |
| ------ | --------------------------- | ---------------------------------------- |
| GET    | `/patients/doctors`         | Query doctors `?specialty=&date=`        |
| POST   | `/patients/appointments`    | Book appointment `{doctorId, slot,...}`  |
| PATCH  | `/patients/appointments/:id`| Reschedule/cancel                        |
| GET    | `/patients/history`         | Combined appointments + prescriptions    |
| POST   | `/patients/reports`         | Upload reports (multipart)               |
| POST   | `/patients/symptom-check`   | AI symptom inference `{symptoms:[]}`     |

## Doctor Module

- `GET /doctors/appointments?date=` - fetch schedule
- `PUT /doctors/profile` - update profile/availability
- `POST /doctors/prescriptions` - create prescriptions (QR + PDF)

## Admin Module

- `GET /admin/users`
- `POST /admin/departments`
- `POST /admin/inventory`
- `GET /admin/analytics`
- `POST /admin/notifications`
- `POST /admin/backup`

## Utility

- `POST /utils/video/token` - generate WebRTC token
- `GET /utils/qr/:prescriptionId` - QR payload

> All protected routes require `Authorization: Bearer <JWT>`.


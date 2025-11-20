import { Router } from 'express';
import multer from 'multer';
import { body } from 'express-validator';
import * as patientController from '../controllers/patientController.js';
import { authenticate } from '../middleware/auth.js';
import { requireRoles } from '../middleware/rbac.js';
import { validate } from '../middleware/validate.js';

const upload = multer({ dest: 'uploads/' });
const router = Router();

router.use(authenticate, requireRoles(['patient']));

router.get('/doctors', patientController.listDoctors);

router.post(
  '/appointments',
  validate([
    body('doctorId').notEmpty(),
    body('slot.start').isISO8601(),
    body('slot.end').isISO8601()
  ]),
  patientController.bookAppointment
);

router.patch('/appointments/:id', patientController.updateAppointment);

router.get('/history', patientController.getHistory);

router.post('/reports', upload.single('file'), patientController.uploadReport);

router.post('/symptom-check', patientController.symptomCheck);

export default router;


import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { requireRoles } from '../middleware/rbac.js';
import * as doctorController from '../controllers/doctorController.js';

const router = Router();

router.use(authenticate, requireRoles(['doctor']));

router.get('/appointments', doctorController.getSchedule);
router.put('/profile', doctorController.updateProfile);
router.post('/prescriptions', doctorController.createPrescription);

export default router;


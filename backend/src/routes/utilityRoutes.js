import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import * as utilityController from '../controllers/utilityController.js';

const router = Router();

router.post('/video/token', authenticate, utilityController.createVideoToken);
router.get('/qr/:prescriptionId', utilityController.getQrPayload);

export default router;


import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { requireRoles } from '../middleware/rbac.js';
import * as adminController from '../controllers/adminController.js';

const router = Router();

router.use(authenticate, requireRoles(['admin']));

router.get('/users', adminController.listUsers);
router.post('/departments', adminController.createDepartment);
router.post('/inventory', adminController.manageInventory);
router.get('/analytics', adminController.analytics);
router.post('/notifications', adminController.broadcastNotification);
router.post('/backup', adminController.triggerBackup);

export default router;


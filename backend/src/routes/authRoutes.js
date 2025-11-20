import { Router } from 'express';
import { body } from 'express-validator';
import * as authController from '../controllers/authController.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.post(
  '/register',
  validate([
    body('name').notEmpty(),
    body('email').isEmail(),
    body('phone').notEmpty(),
    body('password').isLength({ min: 6 })
  ]),
  authController.register
);

router.post(
  '/login',
  validate([body('email').isEmail(), body('password').notEmpty()]),
  authController.login
);

export default router;


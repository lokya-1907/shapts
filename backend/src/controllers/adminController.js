import User from '../models/User.js';
import Doctor from '../models/Doctor.js';
import Appointment from '../models/Appointment.js';
import Inventory from '../models/Inventory.js';
import Notification from '../models/Notification.js';
import { runBackup } from '../services/backupService.js';
import { sendMail } from '../services/emailService.js';

export const listUsers = async (_req, res, next) => {
  try {
    const users = await User.find().select('-passwordHash');
    res.json({ data: users });
  } catch (error) {
    next(error);
  }
};

export const createDepartment = async (req, res) => {
  res.status(201).json({ message: 'Department saved (placeholder)', data: req.body });
};

export const manageInventory = async (req, res, next) => {
  try {
    const item = await Inventory.findOneAndUpdate({ itemName: req.body.itemName }, req.body, {
      upsert: true,
      new: true
    });
    res.json({ data: item });
  } catch (error) {
    next(error);
  }
};

export const analytics = async (_req, res, next) => {
  try {
    const [users, doctors, appointments] = await Promise.all([
      User.countDocuments({ role: 'patient' }),
      Doctor.countDocuments(),
      Appointment.countDocuments()
    ]);
    res.json({
      cards: [
        { label: 'Patients', value: users },
        { label: 'Doctors', value: doctors },
        { label: 'Appointments', value: appointments }
      ]
    });
  } catch (error) {
    next(error);
  }
};

export const broadcastNotification = async (req, res, next) => {
  try {
    const notification = await Notification.create({ ...req.body, sentBy: req.user.id });
    if (req.body.channels?.includes('email')) {
      const roleFilter =
        req.body.audience === 'all'
          ? { role: { $in: ['patient', 'doctor'] } }
          : { role: req.body.audience.replace(/s$/, '') };
      const recipients = await User.find(roleFilter);
      await Promise.all(
        recipients.map((recipient) =>
          sendMail({
            to: recipient.email,
            subject: req.body.title,
            html: `<p>${req.body.body}</p>`
          })
        )
      );
    }
    res.status(201).json({ data: notification });
  } catch (error) {
    next(error);
  }
};

export const triggerBackup = async (_req, res, next) => {
  try {
    const file = await runBackup();
    res.json({ message: 'Backup completed', file });
  } catch (error) {
    next(error);
  }
};

export default {
  listUsers,
  createDepartment,
  manageInventory,
  analytics,
  broadcastNotification,
  triggerBackup
};


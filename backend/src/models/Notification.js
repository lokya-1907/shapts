import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    title: String,
    body: String,
    audience: { type: String, enum: ['all', 'patients', 'doctors'], default: 'all' },
    channels: [{ type: String, enum: ['email', 'sms', 'in_app'] }],
    sentBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    metadata: Object,
    sentAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export const Notification = mongoose.model('Notification', notificationSchema);

export default Notification;


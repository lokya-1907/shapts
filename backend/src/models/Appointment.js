import mongoose from 'mongoose';

const slotSchema = new mongoose.Schema(
  {
    start: { type: Date, required: true },
    end: { type: Date, required: true },
    mode: { type: String, enum: ['in_person', 'virtual'], default: 'virtual' }
  },
  { _id: false }
);

const auditSchema = new mongoose.Schema(
  {
    action: String,
    actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    note: String,
    at: { type: Date, default: Date.now }
  },
  { _id: false }
);

const appointmentSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    slot: slotSchema,
    status: {
      type: String,
      enum: ['scheduled', 'completed', 'cancelled', 'no_show'],
      default: 'scheduled'
    },
    reason: String,
    notes: String,
    videoRoomId: String,
    reminderStatus: { type: String, default: 'pending' },
    auditTrail: [auditSchema]
  },
  { timestamps: true }
);

export const Appointment = mongoose.model('Appointment', appointmentSchema);

export default Appointment;


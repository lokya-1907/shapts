import mongoose from 'mongoose';

const availabilitySchema = new mongoose.Schema(
  {
    day: { type: String, required: true }, // e.g. Monday
    slots: [
      {
        start: String,
        end: String,
        mode: { type: String, enum: ['in_person', 'virtual'], default: 'virtual' }
      }
    ]
  },
  { _id: false }
);

const documentSchema = new mongoose.Schema(
  {
    name: String,
    url: String,
    verified: { type: Boolean, default: false }
  },
  { _id: false }
);

const doctorSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    specialties: [String],
    department: String,
    bio: String,
    consultationModes: [{ type: String, enum: ['in_person', 'virtual'] }],
    availability: [availabilitySchema],
    documents: [documentSchema],
    rating: { type: Number, default: 4.5 },
    experienceYears: Number,
    languages: [String],
    consultationFee: Number
  },
  { timestamps: true }
);

export const Doctor = mongoose.model('Doctor', doctorSchema);

export default Doctor;


import mongoose from 'mongoose';

const medicineSchema = new mongoose.Schema(
  {
    name: String,
    dosage: String,
    frequency: String,
    duration: String,
    notes: String
  },
  { _id: false }
);

const prescriptionSchema = new mongoose.Schema(
  {
    appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    medicines: [medicineSchema],
    investigations: [String],
    lifestyleAdvice: String,
    qrCode: String,
    pdfUrl: String,
    voiceTranscript: String
  },
  { timestamps: true }
);

export const Prescription = mongoose.model('Prescription', prescriptionSchema);

export default Prescription;


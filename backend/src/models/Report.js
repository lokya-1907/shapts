import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
    type: String,
    fileUrl: String,
    metadata: Object,
    encryptedData: String
  },
  { timestamps: true }
);

export const Report = mongoose.model('Report', reportSchema);

export default Report;


import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const encryptedFieldsSchema = new mongoose.Schema(
  {
    bloodGroup: String,
    allergies: [String],
    chronicConditions: [String]
  },
  { _id: false }
);

const deviceSchema = new mongoose.Schema(
  {
    deviceId: String,
    lastLoginAt: Date,
    ip: String
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String, required: true },
    role: {
      type: String,
      enum: ['patient', 'doctor', 'admin'],
      default: 'patient'
    },
    passwordHash: { type: String, required: true },
    status: {
      type: String,
      enum: ['active', 'inactive', 'blocked'],
      default: 'active'
    },
    encryptedProfile: encryptedFieldsSchema,
    otp: String,
    otpExpiresAt: Date,
    avatarUrl: String,
    devices: [deviceSchema],
    lastLogin: Date
  },
  { timestamps: true }
);

userSchema.methods.comparePassword = function comparePassword(plainText) {
  return bcrypt.compare(plainText, this.passwordHash);
};

userSchema.methods.toSafeJSON = function toSafeJSON() {
  const obj = this.toObject();
  delete obj.passwordHash;
  delete obj.otp;
  delete obj.otpExpiresAt;
  return obj;
};

export const User = mongoose.model('User', userSchema);

export default User;


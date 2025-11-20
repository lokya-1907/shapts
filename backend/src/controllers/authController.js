import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Doctor from '../models/Doctor.js';
import { signToken, signRefreshToken } from '../utils/jwt.js';

const hashPassword = async (password) => bcrypt.hash(password, 10);

const weekTemplate = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const defaultAvailability = weekTemplate.map((day) => ({
  day,
  slots: [{ start: '09:00', end: '11:00', mode: 'virtual' }]
}));

const parseListField = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.filter(Boolean).map((item) => item.trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value
      .split(/[,;]+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

const normalizeDay = (day = '') =>
  day.charAt(0).toUpperCase() + day.slice(1).toLowerCase();

const parseAvailability = (value) => {
  if (Array.isArray(value) && value.length) {
    return value;
  }
  if (typeof value === 'string' && value.trim()) {
    return value
      .split(/\n|;/)
      .map((segment) => {
        const parts = segment.trim().split(/\s+/);
        if (parts.length < 2) return null;
        const [rawDay, rawTime, rawMode] = parts;
        const [start, end] = (rawTime || '').split('-');
        if (!rawDay || !start || !end) return null;
        return {
          day: normalizeDay(rawDay),
          slots: [{ start, end, mode: rawMode || 'virtual' }]
        };
      })
      .filter(Boolean);
  }
  return defaultAvailability;
};

export const register = async (req, res, next) => {
  try {
    const {
      name,
      email,
      phone,
      password,
      role,
      specialties,
      department,
      consultationModes,
      languages,
      availability,
      experienceYears,
      consultationFee
    } = req.body;
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }
    const passwordHash = await hashPassword(password);
    const user = await User.create({ name, email, phone, passwordHash, role });
    if (role === 'doctor') {
      const normalizedSpecialties = parseListField(specialties);
      const normalizedLanguages = parseListField(languages);
      const parsedAvailability = parseAvailability(availability);
      const normalizedModes =
        Array.isArray(consultationModes) && consultationModes.length
          ? consultationModes
          : ['virtual'];

      if (!department || !normalizedSpecialties.length) {
        return res
          .status(422)
          .json({ message: 'Doctors require department and specialties' });
      }

      await Doctor.create({
        user: user._id,
        specialties: normalizedSpecialties,
        department,
        consultationModes: normalizedModes,
        availability: parsedAvailability,
        experienceYears: experienceYears ? Number(experienceYears) : undefined,
        consultationFee: consultationFee ? Number(consultationFee) : undefined,
        languages: normalizedLanguages.length ? normalizedLanguages : ['English']
      });
    }
    const accessToken = signToken(user);
    const refreshToken = signRefreshToken(user);
    res.status(201).json({ user: user.toSafeJSON(), accessToken, refreshToken });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const match = await user.comparePassword(password);
    if (!match) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    user.lastLogin = new Date();
    await user.save();
    const accessToken = signToken(user);
    const refreshToken = signRefreshToken(user);
    res.json({ user: user.toSafeJSON(), accessToken, refreshToken });
  } catch (error) {
    next(error);
  }
};

export const refresh = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.sub);
    const accessToken = signToken(user);
    res.json({ accessToken });
  } catch (error) {
    next(error);
  }
};

export default { register, login, refresh };


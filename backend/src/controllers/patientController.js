import Doctor from '../models/Doctor.js';
import Appointment from '../models/Appointment.js';
import Prescription from '../models/Prescription.js';
import Report from '../models/Report.js';
import { inferSymptoms } from '../services/aiService.js';
import { enqueueReminder } from '../jobs/reminderJob.js';

const fallbackAvailability = [
  {
    day: 'Monday',
    slots: [
      { start: '09:00', end: '10:30', mode: 'virtual' },
      { start: '14:00', end: '15:00', mode: 'in_person' }
    ]
  },
  {
    day: 'Wednesday',
    slots: [
      { start: '11:00', end: '13:00', mode: 'virtual' },
      { start: '16:00', end: '17:00', mode: 'virtual' }
    ]
  },
  {
    day: 'Friday',
    slots: [
      { start: '09:30', end: '11:30', mode: 'in_person' },
      { start: '19:00', end: '20:00', mode: 'virtual' }
    ]
  }
];

const sampleDoctors = [
  {
    id: 'demo-cardio',
    name: 'Dr. Aria Chen',
    department: 'Cardiology',
    specialties: ['Cardiology', 'Internal Medicine'],
    experienceYears: 12,
    rating: 4.9,
    consultationFee: 60,
    languages: ['English', 'Spanish'],
    consultationModes: ['virtual', 'in_person'],
    availability: fallbackAvailability,
    avatar: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=60'
  },
  {
    id: 'demo-derma',
    name: 'Dr. Mateo García',
    department: 'Dermatology',
    specialties: ['Dermatology', 'Allergy'],
    experienceYears: 9,
    rating: 4.7,
    consultationFee: 45,
    languages: ['English', 'Portuguese'],
    consultationModes: ['virtual'],
    availability: fallbackAvailability,
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=60'
  }
];

const ensureAvailability = (records = [], filterDay) => {
  const data = records.length ? records : fallbackAvailability;
  if (!filterDay) return data;
  return data.filter((block) => block.day === filterDay);
};

export const listDoctors = async (req, res, next) => {
  try {
    const { specialty, date } = req.query;
    const query = {};
    if (specialty) query.specialties = specialty;
    const doctors = await Doctor.find(query).populate('user', 'name email phone avatarUrl');
    let payload = doctors.map((doc) => {
      const availability = ensureAvailability(doc.availability, date);
      return {
        id: doc._id.toString(),
        name: doc.user?.name || 'Doctor',
        department: doc.department || 'General Medicine',
        specialties: doc.specialties?.length ? doc.specialties : ['General Practice'],
        availability,
        experienceYears: doc.experienceYears || 5,
        rating: doc.rating || 4.8,
        consultationFee: doc.consultationFee || 30,
        languages: doc.languages?.length ? doc.languages : ['English'],
        consultationModes: doc.consultationModes?.length ? doc.consultationModes : ['virtual'],
        avatar:
          doc.user?.avatarUrl ||
          `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(doc.user?.name || 'Doctor')}`
      };
    });

    if (!payload.length) {
      payload = sampleDoctors
        .filter((doc) => {
          const matchesSpecialty = specialty
            ? doc.specialties.some((spec) => spec.toLowerCase().includes(specialty.toLowerCase()))
            : true;
          const hasDay = date ? doc.availability.some((day) => day.day === date) : true;
          return matchesSpecialty && hasDay;
        })
        .map((doc) => ({
          ...doc,
          availability: ensureAvailability(doc.availability, date)
        }));
    }

    res.json({ data: payload });
  } catch (error) {
    next(error);
  }
};

export const bookAppointment = async (req, res, next) => {
  try {
    const { doctorId, slot, reason } = req.body;
    const appointment = await Appointment.create({
      patient: req.user.id,
      doctor: doctorId,
      slot,
      reason,
      auditTrail: [{ action: 'booked', actor: req.user.id }]
    });
    const populated = await appointment.populate('patient doctor');
    await enqueueReminder(populated);
    res.status(201).json({ data: populated });
  } catch (error) {
    next(error);
  }
};

export const updateAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { slot, status } = req.body;
    const appointment = await Appointment.findOne({ _id: id, patient: req.user.id });
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    if (slot) appointment.slot = slot;
    if (status) appointment.status = status;
    appointment.auditTrail.push({ action: 'updated', actor: req.user.id });
    await appointment.save();
    res.json({ data: appointment });
  } catch (error) {
    next(error);
  }
};

export const getHistory = async (req, res, next) => {
  try {
    const prescriptions = await Prescription.find({ patient: req.user.id }).populate('doctor');
    const appointments = await Appointment.find({ patient: req.user.id })
      .populate('doctor')
      .sort('-createdAt');
    res.json({ appointments, prescriptions });
  } catch (error) {
    next(error);
  }
};

export const uploadReport = async (req, res, next) => {
  try {
    const { type } = req.body;
    const fileUrl = req.file?.path || req.file?.filename;
    const report = await Report.create({
      patient: req.user.id,
      type,
      fileUrl,
      metadata: { size: req.file?.size }
    });
    res.status(201).json({ data: report });
  } catch (error) {
    next(error);
  }
};

export const symptomCheck = async (req, res, next) => {
  try {
    const { symptoms } = req.body;
    const result = inferSymptoms(symptoms || []);
    res.json({ suggestions: result });
  } catch (error) {
    next(error);
  }
};

export default {
  listDoctors,
  bookAppointment,
  updateAppointment,
  getHistory,
  uploadReport,
  symptomCheck
};


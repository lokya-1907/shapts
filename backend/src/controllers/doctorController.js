import Appointment from '../models/Appointment.js';
import Doctor from '../models/Doctor.js';
import Prescription from '../models/Prescription.js';
import { generateQRPayload } from '../services/qrService.js';
import { buildBuffer } from '../services/pdfService.js';

export const getSchedule = async (req, res, next) => {
  try {
    const { date } = req.query;
    const doctor = await Doctor.findOne({ user: req.user.id });
    const appointments = await Appointment.find({ doctor: doctor._id })
      .where('slot.start')
      .gte(date ? new Date(date) : new Date(Date.now() - 86400000))
      .populate('patient', 'name email phone');
    res.json({ data: appointments });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const payload = req.body;
    const doctor = await Doctor.findOneAndUpdate({ user: req.user.id }, payload, {
      new: true
    });
    res.json({ data: doctor });
  } catch (error) {
    next(error);
  }
};

export const createPrescription = async (req, res, next) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user.id }).populate('user', 'name');
    const { appointmentId, medicines, investigations, lifestyleAdvice } = req.body;
    const qrCode = generateQRPayload(appointmentId);
    const prescription = await Prescription.create({
      appointment: appointmentId,
      doctor: doctor._id,
      patient: req.body.patientId,
      medicines,
      investigations,
      lifestyleAdvice,
      qrCode
    });
    const buffer = await buildBuffer({
      doctorName: doctor.user?.name || '',
      patientName: req.body.patientName || '',
      appointment: appointmentId,
      medicines
    });
    const pdfUrl = `data:application/pdf;base64,${buffer.toString('base64')}`;
    prescription.pdfUrl = pdfUrl;
    await prescription.save();
    res.status(201).json({ data: prescription });
  } catch (error) {
    next(error);
  }
};

export default { getSchedule, updateProfile, createPrescription };


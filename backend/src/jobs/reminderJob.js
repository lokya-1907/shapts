import { sendMail } from '../services/emailService.js';
import { sendSMS } from '../services/smsService.js';

export const enqueueReminder = async (appointment) => {
  if (!appointment?.patient?.email) return;
  await sendMail({
    to: appointment.patient.email,
    subject: 'Appointment Reminder',
    html: `<p>Your appointment is scheduled for ${new Date(
      appointment.slot.start
    ).toLocaleString()}</p>`
  });
  if (appointment.patient.phone) {
    await sendSMS({
      to: appointment.patient.phone,
      body: `Reminder: appointment on ${new Date(appointment.slot.start).toLocaleString()}`
    });
  }
};

export default { enqueueReminder };


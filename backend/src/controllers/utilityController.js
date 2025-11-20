import videoService from '../services/videoService.js';
import { generateQRPayload } from '../services/qrService.js';

export const createVideoToken = (req, res) => {
  const { appointmentId } = req.body;
  const token = videoService.createRoomToken(appointmentId, req.user);
  res.json(token);
};

export const getQrPayload = (req, res) => {
  const { prescriptionId } = req.params;
  const payload = generateQRPayload(prescriptionId);
  res.json({ payload });
};

export default { createVideoToken, getQrPayload };


import { createHash } from 'crypto';

export const generateQRPayload = (prescriptionId) => {
  const hash = createHash('sha256').update(prescriptionId).digest('hex');
  return `shapts://prescription/${prescriptionId}?sig=${hash.slice(0, 16)}`;
};

export default { generateQRPayload };


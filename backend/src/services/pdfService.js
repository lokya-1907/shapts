import PDFDocument from 'pdfkit';
import { Readable } from 'stream';

export const buildPrescriptionPdf = (prescription) => {
  const doc = new PDFDocument();
  const stream = new Readable({ read() {} });
  doc.pipe(stream);

  doc.fontSize(20).text('SHAPTS Prescription', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Doctor: ${prescription.doctor?.user?.name || 'N/A'}`);
  doc.text(`Patient: ${prescription.patient?.name || 'N/A'}`);
  doc.text(`Date: ${new Date(prescription.createdAt).toDateString()}`);
  doc.moveDown();
  prescription.medicines.forEach((med, idx) => {
    doc.text(`${idx + 1}. ${med.name} - ${med.dosage} - ${med.frequency} - ${med.duration}`);
  });
  doc.end();

  return stream;
};

export const buildBuffer = (prescription) =>
  new Promise((resolve, reject) => {
    const doc = new PDFDocument();
    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    doc.fontSize(16).text('SHAPTS Prescription');
    doc.moveDown();
    doc.fontSize(12).text(`Doctor: ${prescription.doctorName}`);
    doc.text(`Patient: ${prescription.patientName}`);
    doc.text(`Appointment: ${prescription.appointment}`);
    doc.moveDown();
    prescription.medicines.forEach((med, idx) => {
      doc.text(`${idx + 1}. ${med.name} - ${med.dosage} - ${med.frequency}`);
    });
    doc.end();
  });

export default { buildPrescriptionPdf, buildBuffer };


import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { useVoiceToText } from '../../hooks/useVoiceToText';
import { createPrescription } from '../../api/doctor';
import toast from 'react-hot-toast';

const PrescriptionComposer = () => {
  const [form, setForm] = useState({
    appointmentId: '',
    patientId: '',
    patientName: '',
    medicines: '' as string
  });
  const { transcript, isListening, start, stop } = useVoiceToText();

  const handleCreate = async () => {
    await createPrescription({
      ...form,
      medicines: form.medicines.split('\n').map((line) => {
        const [name, dosage] = line.split('-');
        return { name, dosage, frequency: '2x', duration: '5d' };
      })
    });
    toast.success('Prescription generated');
  };

  return (
    <div className="card p-5 space-y-3">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-slate-500">Digital prescription</p>
          <h3 className="text-xl font-semibold">Compose & sign</h3>
        </div>
        <button className="btn-secondary" onClick={isListening ? stop : start}>
          {isListening ? 'Stop dictation' : 'Voice to text'}
        </button>
      </div>
      <input
        className="input"
        placeholder="Appointment ID"
        value={form.appointmentId}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, appointmentId: e.target.value })}
      />
      <input
        className="input"
        placeholder="Patient ID"
        value={form.patientId}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, patientId: e.target.value })}
      />
      <textarea
        className="input min-h-[140px]"
        placeholder="Medicines (one per line, Name - Dosage)"
        value={form.medicines || transcript}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
          setForm({ ...form, medicines: e.target.value })
        }
      />
      <button className="btn-primary w-full" onClick={handleCreate}>
        Save prescription
      </button>
    </div>
  );
};

export default PrescriptionComposer;


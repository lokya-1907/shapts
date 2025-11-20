import client from './client';
import type { DoctorSummary } from '../types';

export const getDoctors = async (filters?: { specialty?: string; date?: string }) => {
  const { data } = await client.get('/patients/doctors', { params: filters });
  return data.data as DoctorSummary[];
};

export const bookAppointment = async (payload: {
  doctorId: string;
  slot: { start: string; end: string; mode: string };
  reason?: string;
}) => {
  const { data } = await client.post('/patients/appointments', payload);
  return data.data;
};

export const getHistory = async () => {
  const { data } = await client.get('/patients/history');
  return data;
};

export const symptomCheck = async (
  symptoms: string[]
): Promise<{ diagnosis: string; confidence: number }[]> => {
  const { data } = await client.post('/patients/symptom-check', { symptoms });
  return data.suggestions;
};


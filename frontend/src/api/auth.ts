import client from './client';
import type { DayAvailability } from '../types';

type PatientRegisterPayload = {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'patient';
};

type DoctorRegisterPayload = {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'doctor';
  department: string;
  specialties: string;
  experienceYears?: string | number;
  consultationFee?: string | number;
  languages?: string;
  consultationModes?: string[];
  availability?: DayAvailability[];
};

export type RegisterPayload = PatientRegisterPayload | DoctorRegisterPayload;

export const login = async (payload: { email: string; password: string }) => {
  const { data } = await client.post('/auth/login', payload);
  return data;
};

export const register = async (payload: RegisterPayload) => {
  const { data } = await client.post('/auth/register', payload);
  return data;
};


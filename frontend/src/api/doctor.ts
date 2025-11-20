import client from './client';

export const getAppointments = async (date?: string) => {
  const { data } = await client.get('/doctors/appointments', { params: { date } });
  return data.data;
};

export const updateProfile = async (payload: Record<string, unknown>) => {
  const { data } = await client.put('/doctors/profile', payload);
  return data.data;
};

export const createPrescription = async (payload: Record<string, unknown>) => {
  const { data } = await client.post('/doctors/prescriptions', payload);
  return data.data;
};


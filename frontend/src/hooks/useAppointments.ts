import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { bookAppointment, getDoctors } from '../api/patient';
import type { DoctorSummary } from '../types';

export const useDoctorCatalog = (filters: { specialty?: string; date?: string }) =>
  useQuery<DoctorSummary[]>({
    queryKey: ['doctors', filters],
    queryFn: () => getDoctors(filters)
  });

export const useBookAppointment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: bookAppointment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['history'] });
    }
  });
};

export default { useDoctorCatalog, useBookAppointment };


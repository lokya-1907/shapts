import { useState } from 'react';
import type { ChangeEvent } from 'react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import MetricCard from '../../components/shared/MetricCard';
import DoctorCard from '../../components/patient/DoctorCard';
import type { DoctorSummary } from '../../types';
import AIChatWidget from '../../components/patient/AIChatWidget';
import ReportUploader from '../../components/patient/ReportUploader';
import { useDoctorCatalog, useBookAppointment } from '../../hooks/useAppointments';

const PatientDashboard = () => {
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [filters, setFilters] = useState({ specialty: '', date: 'Monday' });
  const { data: doctors = [] } = useDoctorCatalog(filters);
  const bookMutation = useBookAppointment();

  const handleBook = async () => {
    if (!selectedDoctor) return;
    await bookMutation.mutateAsync({
      doctorId: selectedDoctor,
      slot: { start: new Date().toISOString(), end: new Date(Date.now() + 30 * 60000).toISOString(), mode: 'virtual' }
    });
    toast.success('Appointment booked');
  };

  return (
    <DashboardLayout>
      <div className="grid md:grid-cols-3 gap-4">
        <MetricCard label="Scheduled" value="04" trend="+2% week" />
        <MetricCard label="Prescriptions" value="12" />
        <MetricCard label="Reports" value="08" />
      </div>

      <section className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="card p-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
              <h3 className="text-xl font-semibold">Book appointment</h3>
              <div className="flex gap-2">
                <input
                  className="input"
                  placeholder="Specialty"
                  value={filters.specialty}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setFilters({ ...filters, specialty: e.target.value })
                  }
                />
                <input
                  className="input"
                  placeholder="Day"
                  value={filters.date}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setFilters({ ...filters, date: e.target.value })}
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {doctors.map((doctor: DoctorSummary) => (
                <DoctorCard
                  key={doctor.id}
                  doctor={doctor}
                  isSelected={doctor.id === selectedDoctor}
                  onSelect={setSelectedDoctor}
                />
              ))}
            </div>
            <button className="btn-primary w-full mt-4" onClick={handleBook}>
              Confirm appointment
            </button>
          </div>
          <ReportUploader />
        </div>
        <AIChatWidget />
      </section>
    </DashboardLayout>
  );
};

export default PatientDashboard;


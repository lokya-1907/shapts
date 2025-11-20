import { useQuery } from '@tanstack/react-query';
import DashboardLayout from '../../components/layout/DashboardLayout';
import MetricCard from '../../components/shared/MetricCard';
import { getAppointments } from '../../api/doctor';
import PrescriptionComposer from '../../components/doctor/PrescriptionComposer';

const DoctorDashboard = () => {
  const { data: appointments = [] } = useQuery({
    queryKey: ['doctorAppointments'],
    queryFn: () => getAppointments()
  });

  return (
    <DashboardLayout>
      <div className="grid md:grid-cols-3 gap-4">
        <MetricCard label="Today" value={appointments.length} />
        <MetricCard label="Virtual visits" value="6" />
        <MetricCard label="Pending reports" value="3" />
      </div>

      <section className="grid lg:grid-cols-2 gap-6">
        <div className="card p-5 space-y-4">
          <div>
            <p className="text-sm text-slate-500">Today's schedule</p>
            <h3 className="text-xl font-semibold">Appointments</h3>
          </div>
          <div className="space-y-3">
            {appointments.map((appt: any) => (
              <div key={appt._id} className="rounded-xl border border-slate-200 p-4">
                <div className="flex justify-between">
                  <p className="font-semibold">{appt.patient?.name}</p>
                  <span className="text-sm text-slate-500">
                    {new Date(appt.slot.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-sm text-slate-500">{appt.reason}</p>
              </div>
            ))}
          </div>
        </div>
        <PrescriptionComposer />
      </section>
    </DashboardLayout>
  );
};

export default DoctorDashboard;


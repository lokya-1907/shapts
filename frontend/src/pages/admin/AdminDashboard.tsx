import { useQuery } from '@tanstack/react-query';
import DashboardLayout from '../../components/layout/DashboardLayout';
import MetricCard from '../../components/shared/MetricCard';
import type { MetricCardProps } from '../../components/shared/MetricCard';
import ChartWidget from '../../components/shared/ChartWidget';
import NotificationComposer from '../../components/admin/NotificationComposer';
import { fetchAnalytics } from '../../api/admin';

const AdminDashboard = () => {
  const { data: cards = [] } = useQuery<MetricCardProps[]>({
    queryKey: ['analytics'],
    queryFn: fetchAnalytics
  });

  return (
    <DashboardLayout>
      <div className="grid md:grid-cols-3 gap-4">
        {cards.map((card: any) => (
          <MetricCard key={card.label} label={card.label} value={card.value} />
        ))}
      </div>

      <section className="grid lg:grid-cols-2 gap-6">
        <ChartWidget
          title="Weekly appointments"
          labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
          dataPoints={[12, 18, 16, 20, 15, 10, 9]}
        />
        <NotificationComposer />
      </section>
    </DashboardLayout>
  );
};

export default AdminDashboard;


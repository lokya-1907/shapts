export type MetricCardProps = {
  label: string;
  value: string | number;
  trend?: string;
};

const MetricCard = ({ label, value, trend }: MetricCardProps) => (
  <div className="card p-5 space-y-2">
    <p className="text-sm uppercase tracking-wide text-slate-500">{label}</p>
    <p className="text-3xl font-semibold text-slate-900">{value}</p>
    {trend && <p className="text-sm text-emerald-600">{trend}</p>}
  </div>
);

export default MetricCard;


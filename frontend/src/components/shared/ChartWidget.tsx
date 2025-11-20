import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

type ChartWidgetProps = {
  labels: string[];
  dataPoints: number[];
  title: string;
};

const ChartWidget = ({ labels, dataPoints, title }: ChartWidgetProps) => (
  <div className="card p-6">
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-lg font-semibold">{title}</h3>
    </div>
    <Line
      data={{
        labels,
        datasets: [
          {
            label: 'Appointments',
            data: dataPoints,
            borderColor: '#2563eb',
            backgroundColor: 'rgba(37, 99, 235, 0.2)'
          }
        ]
      }}
      options={{ responsive: true, plugins: { legend: { display: false } } }}
    />
  </div>
);

export default ChartWidget;


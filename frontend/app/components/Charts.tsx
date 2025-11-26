import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
} from 'chart.js'

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale)

export function Chart() {
  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    datasets: [
      {
        label: '2023',
        data: [5000, 15000, 25000, 30000, 35000, 40000, 43851, 45000],
        borderColor: '#a3e635',
        fill: false,
      },
      {
        label: '2024',
        data: [8000, 16000, 28000, 37000, 39000, 43000, 41000, 40000],
        borderColor: '#4b5563',
        fill: false,
      },
    ],
  }
  return <Line data={data} />
}
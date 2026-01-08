
"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale
} from "chart.js";

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale);

export default function RangeGraph({ data }) {
  return (
    <Line
      data={{
        labels: data.map(d => d.t.toFixed(1)),
        datasets: [{
          label: "Range vs Time",
          data: data.map(d => d.x),
          borderWidth: 2
        }]
      }}
      options={{
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          x: { title: { display: true, text: "Time (s)" } },
          y: { title: { display: true, text: "Range (m)" } }
        }
      }}
    />
  );
}

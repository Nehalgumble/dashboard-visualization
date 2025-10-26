import React from "react";
import { Bar, Line, Pie } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Title, Tooltip, Legend);

const ChartsSection = () => {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Data Uploads",
        data: [12, 19, 7, 15, 10, 20],
        backgroundColor: "rgba(59, 130, 246, 0.5)",
        borderColor: "rgba(59, 130, 246, 1)",
        borderWidth: 1,
      },
    ],
  };

  const lineData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [
      {
        label: "Active Users",
        data: [3, 6, 4, 8, 7, 5],
        borderColor: "#16a34a",
        backgroundColor: "rgba(22,163,74,0.2)",
        fill: true,
        tension: 0.3,
      },
    ],
  };

  const pieData = {
    labels: ["CSV", "Excel", "JSON"],
    datasets: [
      {
        data: [45, 35, 20],
        backgroundColor: ["#3b82f6", "#f97316", "#22c55e"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="charts-grid">
      <div className="chart-box">
        <h4>Monthly Uploads</h4>
        <Bar data={data} />
      </div>
      <div className="chart-box">
        <h4>Weekly Active Users</h4>
        <Line data={lineData} />
      </div>
      <div className="chart-box">
        <h4>File Type Distribution</h4>
        <Pie data={pieData} />
      </div>
    </div>
  );
};

export default ChartsSection;

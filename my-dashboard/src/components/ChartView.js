import React, { useEffect, useState } from "react";
import { fetchChartData } from "../api/api"; // fetch chart data from backend
import { Bar, Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const ChartView = () => {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const getChartData = async () => {
      const res = await fetchChartData();
      setChartData(res.data);
    };
    getChartData();
  }, []);

  if (!chartData) return <p>Loading charts...</p>;

  return (
    <div className="chart-view" style={{ marginTop: "20px" }}>
      <h3>Bar Chart</h3>
      <Bar data={chartData} />
      <h3 style={{ marginTop: "20px" }}>Line Chart</h3>
      <Line data={chartData} />
      <h3 style={{ marginTop: "20px" }}>Pie Chart</h3>
      <Pie data={chartData} />
    </div>
  );
};

export default ChartView;

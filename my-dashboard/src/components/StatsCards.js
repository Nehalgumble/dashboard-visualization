import React from "react";
import "./Dashboard.css";

const StatsCards = () => {
  const stats = [
    { title: "Total Uploads", value: 12 },
    { title: "Users", value: 4 },
    { title: "Charts Created", value: 9 },
    { title: "Active Sessions", value: 3 },
  ];

  return (
    <div className="stats-container">
      {stats.map((stat, index) => (
        <div key={index} className="stat-card">
          <h4>{stat.title}</h4>
          <p>{stat.value}</p>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;

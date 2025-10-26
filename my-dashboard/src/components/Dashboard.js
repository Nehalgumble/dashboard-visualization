import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import StatsCards from "./StatsCards";
import ChartsSection from "./ChartsSection";
import FileUpload from "./FileUpload";
import DataTable from "./DataTable";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content-area">
          <h2>Dashboard Overview</h2>
          <StatsCards />
          <ChartsSection />
          <FileUpload />
          <DataTable />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

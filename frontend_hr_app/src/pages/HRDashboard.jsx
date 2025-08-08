import React, { useState } from "react";
import BenchEmployeesTab from "./BenchEmployeesTab";
import JobOpeningsTab from "./JobOpeningsTab";
import UploadJob from "./UploadJob";
import SearchJob from "./SearchJob";
import LiveJobSearch from "./LiveJobSearch"; // ✅ Added

const HRDashboard = () => {
  const [activeTab, setActiveTab] = useState("bench");

  const renderTab = () => {
    switch (activeTab) {
      case "bench":
        return <BenchEmployeesTab />;
      case "jobOpenings":
        return <JobOpeningsTab />;
      case "uploadJob":
        return <UploadJob />;
      case "searchJob":
        return <SearchJob />;
      case "liveJobs":
        return <LiveJobSearch />; // ✅ Added
      default:
        return <BenchEmployeesTab />;
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-1/5 bg-white border-r p-4">
        <h2 className="text-xl font-bold mb-6">HR Dashboard</h2>
        <ul>
          <li
            onClick={() => setActiveTab("bench")}
            className={`cursor-pointer mb-2 p-2 rounded ${
              activeTab === "bench" ? "bg-purple-300" : ""
            }`}
          >
            Bench Employees
          </li>
          <li
            onClick={() => setActiveTab("jobOpenings")}
            className={`cursor-pointer mb-2 p-2 rounded ${
              activeTab === "jobOpenings" ? "bg-purple-300" : ""
            }`}
          >
            Job Openings
          </li>
          <li
            onClick={() => setActiveTab("uploadJob")}
            className={`cursor-pointer mb-2 p-2 rounded ${
              activeTab === "uploadJob" ? "bg-purple-300" : ""
            }`}
          >
            Upload Job
          </li>
          <li
            onClick={() => setActiveTab("searchJob")}
            className={`cursor-pointer mb-2 p-2 rounded ${
              activeTab === "searchJob" ? "bg-purple-300" : ""
            }`}
          >
            Search Job
          </li>
          <li
            onClick={() => setActiveTab("liveJobs")}
            className={`cursor-pointer mb-2 p-2 rounded ${
              activeTab === "liveJobs" ? "bg-purple-300" : ""
            }`}
          >
            Live Job Openings {/* ✅ New Tab */}
          </li>
          <li className="text-red-600 cursor-pointer mt-4">Logout</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="w-4/5 p-6">{renderTab()}</div>
    </div>
  );
};

export default HRDashboard;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import AdminPage from "./pages/AdminPage";
import EmployeePage from "./pages/EmployeePage";
import HRDashboard from "./pages/HRDashboard";
import LiveJobSearch from "./pages/LiveJobSearch"; // ✅ This is correct

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Login Route */}
        <Route path="/" element={<Login />} />

        {/* Role-Based Routes */}
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/employee" element={<EmployeePage />} />
        <Route path="/hr-dashboard" element={<HRDashboard />} />
        
        {/* ✅ New Live Job Search Route */}
        <Route path="/live-jobs" element={<LiveJobSearch />} />
      </Routes>
    </Router>
  );
};

export default App;

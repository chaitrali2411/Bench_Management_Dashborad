import React, { useEffect, useState } from "react";

const BenchEmployeesTab = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await fetch("http://localhost:8000/employees/bench");
        const data = await res.json();
        setEmployees(data);
      } catch (err) {
        console.error("Error fetching employees:", err);
      }
    };

    fetchEmployees();
  }, []);

  return (
    <div className="flex h-full">
      {/* Left Panel: Employee List */}
      <div className="w-1/3 p-4 border-r overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4">Bench Employees</h2>
        <ul className="space-y-2">
          {employees.map((emp) => (
            <li
              key={emp.id}
              onClick={() => setSelectedEmployee(emp)}
              className={`p-3 rounded cursor-pointer border hover:bg-purple-100 ${
                selectedEmployee?.id === emp.id ? "bg-purple-200" : ""
              }`}
            >
              <p className="font-medium">{emp.user?.name || "Unnamed"}</p>
              <p className="text-sm text-gray-600">
                Skills: {emp.skills || "N/A"}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* Right Panel: Employee Details */}
      <div className="w-2/3 p-6 overflow-y-auto">
        {selectedEmployee ? (
          <div>
            <h2 className="text-xl font-semibold mb-4">
              {selectedEmployee.user?.name || "Unnamed"}
            </h2>
            <p><strong>Email:</strong> {selectedEmployee.user?.email || "N/A"}</p>
            <p><strong>Employee ID:</strong> {selectedEmployee.user?.employee_id || "N/A"}</p>
            <p><strong>Skills:</strong> {selectedEmployee.skills || "N/A"}</p>
            <p><strong>Status:</strong> {selectedEmployee.status}</p>
            <p><strong>Joined:</strong> {new Date(selectedEmployee.created_at).toLocaleDateString()}</p>
            <div className="mt-4">
              <h3 className="font-semibold mb-1">Resume</h3>
              <div className="bg-gray-100 p-2 rounded text-sm text-gray-700 whitespace-pre-wrap">
                {selectedEmployee.resume || "No resume available"}
              </div>
            </div>
          </div>
        ) : (
          <p className="text-gray-500">Click an employee to see details</p>
        )}
      </div>
    </div>
  );
};

export default BenchEmployeesTab;

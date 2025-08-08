import React, { useState } from 'react';
import BenchEmployeesTab from './BenchEmployeesTab'; // Make sure path is correct
import EmployeeDetailsPanel from './EmployeeDetailsPanel'; // Create this component if not already

const AdminPage = () => {
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Panel */}
      <div className="w-1/3 p-6 border-r border-gray-300 bg-white">
        <h1 className="text-2xl font-bold mb-4">Bench Employees</h1>
        <BenchEmployeesTab onEmployeeClick={setSelectedEmployee} />
      </div>

      {/* Right Panel */}
      <div className="w-2/3 p-6">
        {selectedEmployee ? (
          <EmployeeDetailsPanel employee={selectedEmployee} />
        ) : (
          <div className="text-gray-500 italic text-center mt-20">
            Click on an employee to view details.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;

import React from "react";

const EmployeeDetailsPanel = ({ employee }) => {
  if (!employee) {
    return <div className="p-6 text-gray-500">Select an employee to view details</div>;
  }

  return (
    <div className="p-6">
      {/* Name */}
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{employee.name}</h2>

      {/* Role */}
      <p className="text-md text-gray-600 mb-1">
        <strong>Role:</strong> {employee.role}
      </p>

      {/* Experience */}
      <p className="text-md text-gray-600 mb-1">
        <strong>Experience:</strong> {employee.experience} years
      </p>

      {/* Bench Time */}
      <p className="text-md text-gray-600 mb-3">
        <strong>Bench Time:</strong> {employee.bench_time} days
      </p>

      {/* Skills */}
      <div className="mb-4">
        <strong className="text-gray-700">Skills:</strong>
        <ul className="list-disc list-inside text-gray-600">
          {employee.skills && employee.skills.length > 0 ? (
            employee.skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))
          ) : (
            <li>No skills listed</li>
          )}
        </ul>
      </div>

      {/* Resume */}
      {employee.resume_url ? (
        <a
          href={employee.resume_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          View Resume
        </a>
      ) : (
        <p className="text-sm text-gray-400 mt-4">No resume uploaded</p>
      )}
    </div>
  );
};

export default EmployeeDetailsPanel;

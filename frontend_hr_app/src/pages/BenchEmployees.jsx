import React, { useState } from "react";

const employees = [
  {
    id: 1,
    name: "Purvi Patel",
    email: "purvi@example.com",
    experience: "2.5 years",
    benchTime: "3 weeks"
  },
  {
    id: 2,
    name: "Arvindakshan V.K",
    email: "arvind@example.com",
    experience: "3.2 years",
    benchTime: "4 weeks"
  },
  {
    id: 3,
    name: "John Doe",
    email: "john@example.com",
    experience: "1.5 years",
    benchTime: "2 weeks"
  }
];

const BenchEmployees = () => {
  const [selected, setSelected] = useState(employees[0]);

  return (
    <div className="flex h-full">
      {/* Left list panel */}
      <div className="w-1/2 border-r pr-4">
        <h2 className="text-xl font-semibold mb-4">Bench Employees</h2>
        <ul className="space-y-2">
          {employees.map(emp => (
            <li
              key={emp.id}
              className={`cursor-pointer p-2 rounded border ${
                selected.id === emp.id ? "bg-purple-100" : "hover:bg-gray-100"
              }`}
              onClick={() => setSelected(emp)}
            >
              {emp.name}
            </li>
          ))}
        </ul>
      </div>

      {/* Right details panel */}
      <div className="w-1/2 pl-4">
        <h2 className="text-xl font-semibold mb-4">Employee Details</h2>
        <p><strong>Name:</strong> {selected.name}</p>
        <p><strong>Email:</strong> {selected.email}</p>
        <p><strong>Experience:</strong> {selected.experience}</p>
        <p><strong>Bench Time:</strong> {selected.benchTime}</p>
      </div>
    </div>
  );
};

export default BenchEmployees;

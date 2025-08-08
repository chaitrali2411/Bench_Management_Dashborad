import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const EmployeePage = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [skillInput, setSkillInput] = useState("");
  const [message, setMessage] = useState("");
  const [userId, setUserId] = useState(null);

  // Load user_id from localStorage on mount
  useEffect(() => {
    const id = localStorage.getItem("user_id");
    setUserId(id);
  }, []);

  const employee = {
    name: "John Doe",
    experience: "3 years",
    benchTime: "2 weeks",
    username: "johndoe",
  };

  const jobs = [
    {
      title: "Frontend Developer",
      company: "TechNova Inc.",
      location: "Remote",
      tags: ["React", "Tailwind", "JavaScript"],
    },
    {
      title: "Backend Engineer",
      company: "CloudCore Solutions",
      location: "Bangalore, India",
      tags: ["Python", "FastAPI", "SQL"],
    },
    {
      title: "DevOps Intern",
      company: "InfraNest",
      location: "Pune, India",
      tags: ["AWS", "Docker", "CI/CD"],
    },
  ];

  const handleProfileUpload = async () => {
    console.log("user_id:", userId);
    console.log("resume:", selectedFile);
    console.log("skill:", skillInput);

    if (!userId || !selectedFile || !skillInput.trim()) {
      alert("Please upload a resume and enter skills.");
      return;
    }

    const formData = new FormData();
    formData.append("user_id", userId);
    formData.append("skill", skillInput);
    formData.append("resume", selectedFile);

    try {
      const response = await axios.post("http://localhost:8000/upload-profile/", formData);
      console.log("Upload success:", response.data);
      setMessage("✅ Profile uploaded successfully!");
      setSelectedFile(null);
      setSkillInput("");
    } catch (error) {
      console.error("Error uploading profile:", error);
      setMessage("❌ Upload failed. Try again.");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left Panel */}
      <div className="w-1/5 p-4 bg-white shadow-lg flex flex-col items-center">
        <div className="bg-gray-300 w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold mb-4">
          JD
        </div>
        <div className="text-center">
          <h2 className="font-semibold">Employee Profile</h2>
          <p className="text-sm">Name: {employee.name}</p>
          <p className="text-sm">Experience: {employee.experience}</p>
          <p className="text-sm mb-4">Bench Time: {employee.benchTime}</p>
        </div>

        <div className="w-full">
          <h3 className="text-sm font-semibold mb-1">Upload Resume</h3>
          <input
            type="file"
            onChange={(e) => setSelectedFile(e.target.files[0])}
            className="w-full mb-4"
          />

          <h3 className="text-sm font-semibold mb-1">Add Additional Skills</h3>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              placeholder="e.g. MongoDB"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              className="border rounded px-2 py-1 w-full"
            />
            <button
              onClick={handleProfileUpload}
              className="bg-purple-600 text-white px-3 rounded"
            >
              Submit
            </button>
          </div>

          {message && (
            <p className="text-sm text-center mt-2 text-green-600">{message}</p>
          )}
        </div>
      </div>

      {/* Center Panel */}
      <div className="w-3/5 p-6">
        <h2 className="text-xl font-semibold mb-4">Matching Job Postings</h2>
        {jobs.map((job, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow p-4 mb-4 flex flex-col gap-1"
          >
            <h3 className="text-blue-600 font-medium text-lg">{job.title}</h3>
            <p className="text-sm text-gray-600">
              {job.company} — {job.location}
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              {job.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-700 px-2 py-1 text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Right Panel */}
      <div className="w-1/5 p-4 flex flex-col justify-between items-center">
        <div className="text-sm">
          <p className="mb-1 text-gray-600">Logged in as:</p>
          <p className="font-medium text-blue-600">{employee.username}</p>
        </div>

        <div className="flex flex-col gap-2 w-full">
          <button
            onClick={() => navigate("/")}
            className="bg-red-600 text-white py-2 rounded-md"
          >
            Sign Out
          </button>
          <button className="bg-gray-100 py-2 rounded-md">Help</button>
        </div>
      </div>
    </div>
  );
};

export default EmployeePage;

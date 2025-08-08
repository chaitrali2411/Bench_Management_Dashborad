import React, { useState } from "react";
import axios from "axios";

const SearchJob = () => {
  const [jobId, setJobId] = useState("");
  const [matchedProfiles, setMatchedProfiles] = useState([]);

  const handleSearch = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/match-resumes/${jobId}`
      );
      setMatchedProfiles(response.data.matched_profiles);
    } catch (error) {
      console.error("Error fetching matched profiles:", error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Match Resumes to Job</h2>
      <div className="flex items-center mb-6">
        <input
          type="text"
          placeholder="Enter Job ID"
          value={jobId}
          onChange={(e) => setJobId(e.target.value)}
          className="p-2 border border-gray-300 rounded mr-2 w-1/4"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {matchedProfiles.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-2">Matched Resumes</h3>
          <table className="w-full border-collapse border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Employee ID</th>
                <th className="p-2 border">Employee Name</th>
                <th className="p-2 border">Status</th> {/* ✅ New Column */}
                <th className="p-2 border">Skills</th>
                <th className="p-2 border">Matched Keywords</th>
                <th className="p-2 border">Match %</th>
                <th className="p-2 border">Semantic Score</th>
                <th className="p-2 border">Final Score</th>
                <th className="p-2 border">Resume</th>
              </tr>
            </thead>
            <tbody>
              {matchedProfiles.map((profile) => (
                <tr key={profile.user_id}>
                  <td className="border px-2 py-1">{profile.user_id}</td>
                  <td className="border px-2 py-1">{profile.employee_name}</td>
                  <td className="border px-2 py-1">{profile.status || "bench"}</td> {/* ✅ New Cell */}
                  <td className="border px-2 py-1">{profile.skills}</td>
                  <td className="border px-2 py-1">{profile.matched_keywords}</td>
                  <td className="border px-2 py-1">
                    <span className="bg-red-500 text-white px-2 py-1 rounded text-sm">
                      {profile.match_percentage}%
                    </span>
                  </td>
                  <td className="border px-2 py-1">{profile.semantic_score}%</td>
                  <td className="border px-2 py-1">
                    <span className="bg-red-600 text-white px-2 py-1 rounded text-sm">
                      {profile.final_score}%
                    </span>
                  </td>
                  <td className="border px-2 py-1">
                    <a
                      href={`http://localhost:8000/resumes/${profile.resume_file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default SearchJob;

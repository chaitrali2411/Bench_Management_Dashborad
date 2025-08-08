import React, { useState, useEffect } from "react";
import axios from "axios";

const LiveJobSearch = () => {
  const [jobs, setJobs] = useState([]);
  const [query, setQuery] = useState("Frontend Developer");
  const [loading, setLoading] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const response = await axios.get("https://jsearch.p.rapidapi.com/search", {
        params: { query: query, num_pages: "1" },
        headers: {
          "X-RapidAPI-Key": "338d2877e0mshbc46fc6c78ac5f3p18b40ajsne3afe09300dc", // Replace with actual key
          "X-RapidAPI-Host": "jsearch.p.rapidapi.com",
        },
      });
      setJobs(response.data.data);
      setSelectedJob(null); // Reset selection
    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div className="flex h-screen">
      {/* Left panel */}
      <div className="w-1/3 border-r overflow-y-auto p-4">
        <h1 className="text-xl font-bold mb-4">Live Job Search</h1>

        {/* Search Bar */}
        <div className="flex mb-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border p-2 flex-grow rounded-l"
            placeholder="Search by role or skill..."
          />
          <button
            onClick={fetchJobs}
            className="bg-purple-600 text-white px-4 rounded-r hover:bg-purple-700"
          >
            Search
          </button>
        </div>

        {loading ? (
          <p>Loading jobs...</p>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <div
                key={job.job_id}
                className="p-3 border rounded shadow hover:bg-gray-100 cursor-pointer"
                onClick={() => setSelectedJob(job)}
              >
                <h2 className="text-md font-semibold">{job.job_title}</h2>
                <p className="text-sm text-gray-600">{job.employer_name}</p>
                <p className="text-sm text-gray-500">{job.job_city}, {job.job_country}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right panel */}
      <div className="w-2/3 p-6 overflow-y-auto">
        {selectedJob ? (
          <div>
            <p className="text-sm text-purple-600 font-medium mb-2">
              Job ID: #{selectedJob.job_id}
            </p>
            <h2 className="text-2xl font-bold mb-2">{selectedJob.job_title}</h2>
            <p className="text-md mb-1"><strong>Company:</strong> {selectedJob.employer_name}</p>
            <p className="text-md mb-1"><strong>Location:</strong> {selectedJob.job_city}, {selectedJob.job_country}</p>
            <p className="mt-4 whitespace-pre-wrap text-gray-700">
              {selectedJob.job_description}
            </p>
            {selectedJob.job_apply_link && (
              <a
                href={selectedJob.job_apply_link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
              >
                Apply Now
              </a>
            )}
          </div>
        ) : (
          <p className="text-gray-500">Select a job to view full details</p>
        )}
      </div>
    </div>
  );
};

export default LiveJobSearch;

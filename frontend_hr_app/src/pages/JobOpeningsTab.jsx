import React, { useState, useEffect } from "react";
import JobDetailsPanel from "./JobDetailsPanel";

const JobOpeningsTab = () => {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/jobs")
      .then((res) => res.json())
      .then((data) => {
        setJobs(data);
        if (data.length > 0) {
          setSelectedJob(data[0]);
        }
      });
  }, []);

  return (
    <div className="flex h-full">
      {/* Left panel: Job List */}
      <div className="w-1/3 border-r pr-4 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">Job Openings</h2>
        <ul className="space-y-4">
          {jobs.map((job) => (
            <li
              key={job.job_id}
              onClick={() => setSelectedJob(job)}
              className={`p-3 border rounded cursor-pointer ${
                selectedJob?.job_id === job.job_id
                  ? "bg-purple-100 border-purple-500"
                  : "hover:bg-gray-100"
              }`}
            >
              <h3 className="text-lg font-bold">{job.job_title}</h3>
              <p className="text-sm text-gray-600">{job.location}</p>
              <p className="text-sm text-purple-600">{job.status}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Right panel: Job Details */}
      <div className="w-2/3 pl-6 overflow-y-auto">
        {selectedJob ? (
          <JobDetailsPanel job={selectedJob} />
        ) : (
          <p className="text-gray-500">Select a job to view details</p>
        )}
      </div>
    </div>
  );
};

export default JobOpeningsTab;

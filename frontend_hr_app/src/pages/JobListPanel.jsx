import React from "react";

const JobListPanel = ({ jobs, onJobSelect, selectedJob }) => {
  return (
    <div>
      {jobs.length === 0 ? (
        <p className="p-4 text-gray-500">No jobs found.</p>
      ) : (
        jobs.map((job) => (
          <div
            key={job.job_id}
            onClick={() => onJobSelect(job)}
            className={`p-4 border-b cursor-pointer hover:bg-gray-100 ${
              selectedJob && selectedJob.job_id === job.job_id
                ? "bg-purple-100"
                : ""
            }`}
          >
            <h3 className="font-semibold text-md">
              {job.job_description?.split(" | ")[0] || "Job"}
            </h3>
          </div>
        ))
      )}
    </div>
  );
};

export default JobListPanel;

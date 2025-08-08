import React from "react";

const JobDetailsPanel = ({ job }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-2">Job ID: {job.job_id}</h2>
      <p className="text-gray-700 whitespace-pre-line">{job.job_description}</p>
    </div>
  );
};

export default JobDetailsPanel;

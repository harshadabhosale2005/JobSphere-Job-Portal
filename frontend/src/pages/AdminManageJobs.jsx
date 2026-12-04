
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./AdminManageJobs.css";
import BackButton from "../components/BackButton";

function AdminManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    try {
      const response = await API.get("accounts/admin/jobs/");
      setJobs(response.data);
    } catch (error) {
      console.log("Fetch Jobs Error:", error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const updateStatus = async (jobId, newStatus) => {
    try {
      await API.put(
        `accounts/admin/jobs/${jobId}/status/`,
        { status: newStatus }
      );

      alert(`Job ${newStatus.toLowerCase()} successfully!`);
      fetchJobs();
    } catch (error) {
      console.log("Update Status Error:", error.response?.data);
      alert(
        error.response?.data?.message ||
        "Unable to update job status."
      );
    }
  };

  if (loading) {
    return <h3>Loading Jobs...</h3>;
  }

  return (
    <div className="admin-manage-jobs-page">
      <div className="admin-manage-jobs-header">
        <BackButton />
        <h2>Manage Jobs</h2>
        <p>Review and manage all job postings.</p>
      </div>

      <div className="admin-manage-jobs-list">
        {jobs.length > 0 ? (
          jobs.map((job) => (
            <div className="admin-manage-job-card" key={job.id}>
              <h3>{job.title}</h3>
              <p><strong>Company:</strong> {job.company_name}</p>
              <p><strong>Location:</strong> {job.location}</p>
              <p><strong>Experience:</strong> {job.experience}</p>
              <p><strong>Current Status:</strong> {job.status}</p>

              <div className="admin-job-actions">
                <button
                  onClick={() => updateStatus(job.id, "APPROVED")}
                  disabled={job.status === "APPROVED"}
                >
                  Approve
                </button>

                <button
                  onClick={() => updateStatus(job.id, "REJECTED")}
                  disabled={job.status === "REJECTED"}
                >
                  Reject
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No jobs available.</p>
        )}
      </div>
    </div>
  );
}

export default AdminManageJobs;

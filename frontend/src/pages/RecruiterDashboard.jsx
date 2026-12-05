
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./RecruiterDashboard.css";
import { Link } from "react-router-dom";

function RecruiterDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await API.get("accounts/recruiter-dashboard/");
        setDashboard(response.data);
      } catch (error) {
        console.log("Recruiter Dashboard Error:", error.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <h3>Loading Dashboard...</h3>;
  }

  if (!dashboard) {
    return <h3>Unable to load Dashboard.</h3>;
  }

  return (
    <div className="recruiter-dashboard">
      <h2>Recruiter Dashboard</h2>
      <p>Welcome to your Recruitment Dashboard</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Jobs</h3>
          <h2>{dashboard.total_jobs}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Active Jobs</h3>
          <h2>{dashboard.active_jobs}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Applicants</h3>
          <h2>{dashboard.total_applicants}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Pending Applications</h3>
          <h2>{dashboard.pending_applications}</h2>
        </div>
      </div>

      <div className="view-applicants-action">
  <Link to="/create-job" className="view-applicants-btn">
    Create Job
  </Link>
  <Link to="/company-profile" className="view-applicants-btn">
  Create Company Profile
</Link>

  <Link to="/manage-jobs" className="view-applicants-btn">
    Manage Jobs
  </Link>

  <Link to="/view-applicants" className="view-applicants-btn">
    View All Applicants
  </Link>
</div>

      <h3>Recent Applicants</h3>

      <div className="applicants-table">
        <table>
          <thead>
            <tr>
              <th>Applicant Name</th>
              <th>Job Title</th>
              <th>Status</th>
              <th>Applied At</th>
            </tr>
          </thead>

          <tbody>
            {dashboard.recent_applications.length > 0 ? (
              dashboard.recent_applications.map((applicant, index) => (
                <tr key={index}>
                  <td>{applicant.applicant_name}</td>
                  <td>{applicant.job_title}</td>
                  <td>{applicant.status}</td>
                  <td>
                    {new Date(applicant.applied_at).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No Applicants Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecruiterDashboard;

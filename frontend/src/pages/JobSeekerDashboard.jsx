
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./JobSeekerDashboard.css";

function JobSeekerDashboard() {
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("access");

        const response = await API.get("accounts/seeker-dashboard/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("Dashboard Data:", response.data);
        setDashboardData(response.data);

      } catch (error) {
        console.log("Dashboard Error:", error.response?.data || error.message);
      }
    };

    fetchDashboard();
  }, []);

 
return (
  <div className="dashboard-container">
    <h1>Job Seeker Dashboard</h1>
    <p>Welcome to your dashboard!</p>

    {dashboardData && (
      <>
        <div className="dashboard-cards">

          <div className="dashboard-card">
            <h3>Total Applications</h3>
            <h2>{dashboardData.total_applications}</h2>
          </div>

          <div className="dashboard-card">
            <h3>Pending Applications</h3>
            <h2>{dashboardData.pending_applications}</h2>
          </div>

          <div className="dashboard-card">
            <h3>Shortlisted Applications</h3>
            <h2>{dashboardData.shortlisted_applications}</h2>
          </div>

          <div className="dashboard-card">
            <h3>Rejected Applications</h3>
            <h2>{dashboardData.rejected_applications}</h2>
          </div>

        </div>

        <div className="recent-applications">
          <h2>Recent Applications</h2>

          {dashboardData.recent_applications?.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {dashboardData.recent_applications.map((application, index) => (
                  <tr key={index}>
                    <td>{application.job_title}</td>
                    <td>{application.company_name}</td>
                    <td>{new Date(application.applied_at).toLocaleDateString()}</td>
                    <td>{application.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No recent applications found.</p>
          )}
        </div>
      </>
    )}
  </div>
);
}

export default JobSeekerDashboard;

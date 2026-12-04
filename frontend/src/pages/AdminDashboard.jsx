
import React, { useEffect, useState } from "react";
import { Users, BriefcaseBusiness, UserCheck, Clock } from "lucide-react";
import API from "../services/api";
import "./AdminDashboard.css";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await API.get("accounts/admin-dashboard/");
        setDashboard(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load admin dashboard."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <div className="admin-loading">Loading Admin Dashboard...</div>;
  }

  if (error) {
    return <div className="admin-error">{error}</div>;
  }

  const stats = [
    {
      title: "Total Users",
      value: dashboard?.total_users ?? 0,
      icon: <Users />,
      className: "users",
    },
    {
      title: "Job Seekers",
      value: dashboard?.total_job_seekers ?? 0,
      icon: <UserCheck />,
      className: "seekers",
    },
    {
      title: "Recruiters",
      value: dashboard?.total_recruiters ?? 0,
      icon: <Users />,
      className: "recruiters",
    },
    {
      title: "Total Jobs",
      value: dashboard?.total_jobs ?? 0,
      icon: <BriefcaseBusiness />,
      className: "jobs",
    },
    {
      title: "Pending Jobs",
      value: dashboard?.pending_jobs ?? 0,
      icon: <Clock />,
      className: "pending",
    },
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard-header">
        <div>
          <h2>Admin Dashboard</h2>
          <p>Monitor and manage your JobSphere platform.</p>
        </div>
        <span className="admin-welcome">Administrator</span>
      </div>

      <div className="admin-stats-grid">
        {stats.map((item, index) => (
          <div className="admin-stat-card" key={index}>
            <div className={`admin-stat-icon ${item.className}`}>
              {item.icon}
            </div>
            <div>
              <p>{item.title}</p>
              <h3>{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-dashboard-content">
        <div className="admin-content-card">

      <div className="admin-recent-jobs">
        <div className="admin-section-header">
          <h3>Recent Job Postings</h3>
          <span>Latest 5 jobs</span>
        </div>

        {dashboard?.recent_jobs?.length > 0 ? (
          <div className="admin-jobs-table-wrapper">
            <table className="admin-jobs-table">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Location</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {dashboard.recent_jobs.map((job) => (
                  <tr key={job.id}>
                    <td>{job.title}</td>
                    <td>{job.company_name}</td>
                    <td>{job.location}</td>
                    <td>
                      <span className={`admin-job-status ${job.status.toLowerCase()}`}>
                        {job.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="admin-no-jobs">No job postings available.</p>
        )}
      </div>

        <h3>Platform Overview</h3>

<p>
  Manage job seekers, recruiters and job postings from the
  administration section.
</p>

<div className="admin-action-buttons">
  <button onClick={() => navigate("/user-management")}>
    Manage Users
  </button>

  <button onClick={() => navigate("/admin-manage-jobs")}>
    Manage Jobs
  </button>

  <button onClick={() => navigate("/job-category-management")}>
    Manage Job Categories
  </button>
</div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;

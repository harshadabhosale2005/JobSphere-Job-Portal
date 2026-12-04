
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./ViewApplicants.css";
import { Link } from "react-router-dom";
import BackButton from "../components/BackButton";

function ViewApplicants() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const handleStatusChange = (id, newStatus) => {
    setApplications((prevApplications) =>
      prevApplications.map((application) =>
        application.id === id
          ? { ...application, selectedStatus: newStatus }
          : application
      )
    );
  };

  const updateApplicationStatus = async (id, statusValue) => {
    try {
      await API.put(
        `accounts/recruiter-applications/${id}/status/`,
        { status: statusValue }
      );

      alert("Application status updated successfully!");

      setApplications((prevApplications) =>
        prevApplications.map((application) =>
          application.id === id
            ? { ...application, status: statusValue }
            : application
        )
      );
    } catch (err) {
      console.log("Status Update Error:", err.response?.data);
      alert("Unable to update application status.");
    }
  };
  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const response = await API.get("accounts/recruiter-applications/");
        const data = response.data;

        setApplications(
          Array.isArray(data)
            ? data
            : data.results || data.applications || []
        );
      } catch (err) {
        console.log("Applicants Error:", err.response?.data);
        setError("Unable to load applicants.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, []);

  if (loading) return <h3>Loading Applicants...</h3>;

  return (
    <div className="view-applicants-page">
      <BackButton />
      <div className="applicants-header">
        <div>
          <h2>View Applicants</h2>
          <p>Manage candidates who applied for your jobs</p>
        </div>
        <span className="applicant-count">
          Total Applicants: {applications.length}
        </span>
      </div>

      {error && <p className="applicants-error">{error}</p>}

      {applications.length === 0 ? (
        <div className="no-applicants">
          <h3>No Applicants Found</h3>
          <p>Applications will appear here when candidates apply.</p>
        </div>
      ) : (
        <div className="applicants-table-wrapper">
          <table className="applicants-table">
           <thead>
              <tr>
                <th>Candidate</th>
                <th>Job Title</th>
                <th>Email</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((application) => (
                <tr key={application.id}>
                  <td>
                    {application.applicant_name ||
                      application.applicant_username ||
                      application.applicant?.username ||
                      "Candidate"}
                  </td>

                  <td>
                    {application.job_title ||
                      application.job?.title ||
                      "N/A"}
                  </td>

                  <td>
                    {application.applicant_email ||
                      application.applicant?.email ||
                      "N/A"}
                  </td>

                  <td>
                    {application.applied_at
                      ? new Date(application.applied_at).toLocaleDateString()
                      : "N/A"}
                  </td>

                  <td>
                    <select
                      value={application.selectedStatus || application.status}
                      onChange={(e) =>
                        handleStatusChange(application.id, e.target.value)
                      }
                    >
                      <option value="APPLIED">Applied</option>
                      <option value="UNDER_REVIEW">Under Review</option>
                      <option value="SHORTLISTED">Shortlisted</option>
                      <option value="INTERVIEW_SCHEDULED">Interview Scheduled</option>
                      <option value="SELECTED">Selected</option>
                      <option value="REJECTED">Rejected</option>
                    </select>
                  </td>
                <td>
                    <button
                      type="button"
                      onClick={() =>
                        updateApplicationStatus(
                          application.id,
                          application.selectedStatus || application.status
                        )
                      }
                      className="update-status-btn"
                    >
                      Update Status
                    </button>

                    <Link
                      to={`/candidate-details/${application.id}`}
                      className="view-details-btn"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ViewApplicants;

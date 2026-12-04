
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./AppliedJobs.css";

function AppliedJobs() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFiles, setSelectedFiles] = useState({});
  const [uploadingId, setUploadingId] = useState(null);
  const [message, setMessage] = useState("");

  const fetchApplications = async () => {
    try {
      const response = await API.get("accounts/applications/");
      setApplications(response.data);
    } catch (error) {
      console.log("Applications Error:", error.response?.data);

      if (error.response?.status === 401) {
        alert("Session expired. Please login again.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleFileChange = (applicationId, file) => {
    setSelectedFiles((prev) => ({
      ...prev,
      [applicationId]: file,
    }));
    setMessage("");
  };

  const handleResumeUpload = async (application) => {
    const file = selectedFiles[application.id];

    if (!file) {
      setMessage("Please select a PDF resume first.");
      return;
    }

    if (file.type !== "application/pdf") {
      setMessage("Only PDF files are allowed.");
      return;
    }

    const formData = new FormData();
    formData.append("job", application.job);
    formData.append("resume", file);

    try {
      setUploadingId(application.id);
      setMessage("");

      await API.put("accounts/applications/", formData);

      setMessage("Resume updated successfully!");

      setSelectedFiles((prev) => ({
        ...prev,
        [application.id]: null,
      }));

      await fetchApplications();
    } catch (error) {
      console.log("Resume Upload Error:", error.response?.data);
      setMessage("Unable to update resume. Please try again.");
    } finally {
      setUploadingId(null);
    }
  };

  if (loading) {
    return <p>Loading applications...</p>;
  }

  return (
    <div className="applied-jobs-container">
      <h1>My Applied Jobs</h1>

      <p className="applied-subtitle">
        Track the jobs you have applied for.
      </p>

      {message && (
        <div className="resume-message">
          {message}
        </div>
      )}

      {applications.length === 0 ? (
        <div className="no-applications">
          <h3>No Applications Found</h3>
          <p>You have not applied for any jobs yet.</p>
        </div>
      ) : (
        <div className="applications-list">
          {applications.map((application) => (
            <div className="application-card" key={application.id}>
              <div className="application-info">
                <h3>{application.job_title || "Job"}</h3>

                <p>
                  {application.company_name || "Company"}
                </p>

                <p>
                  Applied on:{" "}
                  {application.applied_at
                    ? new Date(
                        application.applied_at
                      ).toLocaleDateString()
                    : "N/A"}
                </p>

                <div className="resume-upload-section">
                  <label>Upload Updated Resume (PDF)</label>

                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={(e) =>
                      handleFileChange(
                        application.id,
                        e.target.files[0]
                      )
                    }
                  />

                  <button
                    type="button"
                    className="update-resume-btn"
                    onClick={() => handleResumeUpload(application)}
                    disabled={uploadingId === application.id}
                  >
                    {uploadingId === application.id
                      ? "Uploading..."
                      : "Update Resume"}
                  </button>
                </div>
              </div>

              <span
                className={`application-status ${application.status?.toLowerCase()}`}
              >
                {application.status?.replaceAll("_", " ") || "APPLIED"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AppliedJobs;

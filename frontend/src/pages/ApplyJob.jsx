import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";
import "./ApplyJob.css";

function ApplyJob() {
  const { id } = useParams();

  const [resume, setResume] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume) {
      alert("Please upload your resume.");
      return;
    }

    const formData = new FormData();
    formData.append("job", id);
    formData.append("resume", resume);
    formData.append("cover_letter", coverLetter);

    try {
      setLoading(true);

      const response = await API.post(
        "accounts/applications/",
        formData
      );

      alert("Application submitted successfully!");
      console.log(response.data);

    } catch (error) {
      console.log("Application Error:", error.response?.data);
      alert(
        error.response?.data?.message ||
        "Application submission failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="apply-job-page">
      <div className="apply-job-container">
        <h2>Apply for Job</h2>

        <form className="apply-job-form" onSubmit={handleSubmit}>
          <label>
            Job ID
            <input type="text" value={id} readOnly />
          </label>

          <label>
            Upload Resume (PDF)
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setResume(e.target.files[0])}
              required
            />
          </label>

          <label>
            Cover Letter
            <textarea
              placeholder="Write your cover letter..."
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
            />
          </label>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Application"}
          </button>

          <Link to="/jobs">Back to Jobs</Link>
        </form>
      </div>
    </div>
  );
}

export default ApplyJob;
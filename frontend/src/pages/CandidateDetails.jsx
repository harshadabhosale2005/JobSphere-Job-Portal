
import React, { useEffect, useState } from "react";
import BackButton from "../components/BackButton";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";
import "./CandidateDetails.css";



function CandidateDetails() {
  const { id } = useParams();

  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCandidate = async () => {
      try {
        const response = await API.get("accounts/recruiter-applications/");
        const data = response.data;
        const applications = Array.isArray(data)
          ? data
          : data.results || data.applications || [];

        const selectedCandidate = applications.find(
          (application) => String(application.id) === String(id)
        );
        console.log("Candidate Data:", selectedCandidate);

        if (selectedCandidate) {
          setCandidate(selectedCandidate);
        } else {
          setError("Candidate details not found.");
        }
      } catch (err) {
        console.log("Candidate Details Error:", err.response?.data);
        setError("Unable to load candidate details.");
      } finally {
        setLoading(false);
      }
    };

    fetchCandidate();
  }, [id]);

  if (loading) return <h3>Loading Candidate Details...</h3>;

  if (error) {
    return (
      <div className="candidate-error">
        <h3>{error}</h3>
        <Link to="/view-applicants">Back to Applicants</Link>
      </div>
    );
  }

  const applicant =
    candidate.applicant || candidate.candidate || {};

  return (
   <div className="candidate-details-page">
  <BackButton />

  <div className="candidate-details-card">

        <h2>Candidate Details</h2>
        <p>Complete application information</p>

        <div className="candidate-section">
          <h3>Personal Information</h3>

          <div className="candidate-info-grid">
            <div>
              <label>Candidate Name</label>
              <p>
                {candidate.applicant_name ||
                  applicant.username ||
                  "Not Available"}
              </p>
            </div>

            <div>
              <label>Email Address</label>
              <p>
                {candidate.applicant_email ||
                  applicant.email ||
                  "Not Available"}
              </p>
            </div>

            <div>
              <label>Phone Number</label>
              <p>{candidate.applicant_phone || "Not Available"}</p>
            </div>

            <div>
              <label>Address</label>
              <p>{candidate.applicant_address || "Not Available"}</p>
            </div>

            <div>
              <label>City</label>
              <p>{candidate.applicant_city || "Not Available"}</p>
            </div>

            <div>
              <label>State</label>
              <p>{candidate.applicant_state || "Not Available"}</p>
            </div>
          </div>
        </div>

        <div className="candidate-section">
          <h3>Application Information</h3>

          <div className="candidate-info-grid">
            <div>
              <label>Job Title</label>
              <p>
                {candidate.job_title ||
                  candidate.job?.title ||
                  "Not Available"}
              </p>
            </div>

            <div>
              <label>Application Status</label>
              <p>{candidate.status || "Not Available"}</p>
            </div>

            <div>
              <label>Applied Date</label>
              <p>
                {candidate.applied_at
                  ? new Date(candidate.applied_at).toLocaleDateString()
                  : "Not Available"}
              </p>
            </div>
          </div>

          <div className="candidate-cover-letter">
            <label>Cover Letter</label>
            <p>{candidate.cover_letter || "No cover letter provided."}</p>
          </div>

          {candidate.resume ? (
  <a
    href={`http://127.0.0.1:8000${candidate.resume}`}
    target="_blank"
    rel="noreferrer"
    className="resume-link"
  >
    View Resume
  </a>
) : (
  <p>No Resume Uploaded</p>
)}
        </div>
      </div>
    </div>
  );
}

export default CandidateDetails;

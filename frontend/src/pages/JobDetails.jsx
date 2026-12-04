import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { MapPin, BriefcaseBusiness } from "lucide-react";
import API from "../services/api";
import "./JobDetails.css";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

useEffect(() => {
const fetchJob = async () => {
    try {
    const response = await API.get("accounts/approved-jobs/");

    const selectedJob = response.data.find(
        (item) => item.id === Number(id)
    );

    setJob(selectedJob || null);
    } catch (error) {
    console.log("Job Details Error:", error.response?.data);
    } finally {
    setLoading(false);
    }
};

fetchJob();
}, [id]);

  if (loading) {
    return <h3>Loading Job Details...</h3>;
    }

  if (!job) {
    return (
      <div className="job-details-page">
        <h2>Job Not Found</h2>
        <Link to="/jobs">Back to Jobs</Link>
      </div>
    );
  }

  return (
    <div className="job-details-page">
      <div className="job-details-card">
        <BriefcaseBusiness size={35} />

        <h2>{job.title}</h2>
        <h3>{job.company_name}</h3>

        <p><MapPin size={16} /> {job.location}</p>
        <p><strong>Job Type:</strong> {job.employment_type?.replaceAll("_", " ")}</p>
        <p><strong>Salary:</strong> {job.salary_range}</p>
        <p><strong>Experience:</strong> {job.experience}</p>
        <p><strong>Category:</strong> {job.category}</p>
        <p><strong>Description:</strong> {job.description}</p>

        <p><strong>Required Skills:</strong> {job.skills}</p>

        <p><strong>Vacancies:</strong> {job.vacancies}</p>

        <p><strong>Application Deadline:</strong> {job.deadline}</p>
        <button
        className="apply-job-btn"
        onClick={() => navigate(`/apply-job/${job.id}`)}
        >
        Apply Now
        </button>
        <Link to="/jobs" className="back-to-jobs-btn">
          Back to Jobs
        </Link>
      </div>
    </div>
  );
}

export default JobDetails;

import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./ManageJobs.css";

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editingJob, setEditingJob] = useState(null);
  const [formData, setFormData] = useState({});

  const fetchJobs = async () => {
    try {
      const response = await API.get("accounts/jobs/");
      const data = response.data;
      setJobs(Array.isArray(data) ? data : data.results || data.jobs || []);
    } catch (err) {
      console.log("Manage Jobs Error:", err.response?.data);
      setError("Unable to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleEdit = (job) => {
    setEditingJob(job);
    setFormData({
      title: job.title || "",
      description: job.description || "",
      category: job.category || "",
      skills: job.skills || "",
      experience: job.experience || "",
      salary_range: job.salary_range || "",
      location: job.location || "",
      employment_type: job.employment_type || "FULL_TIME",
      vacancies: job.vacancies || 1,
      deadline: job.deadline || ""
    });
    setMessage("");
    setError("");
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await API.put(
        `accounts/jobs/${editingJob.id}/`,
        formData
      );

      setMessage("Job updated successfully!");
      setEditingJob(null);
      await fetchJobs();
    } catch (err) {
      console.log("Update Job Error:", err.response?.data);
      setError("Unable to update job. Please check the details.");
    }
  };

  const handleDelete = async (job) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${job.title}?`
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`accounts/jobs/${job.id}/`);
      setMessage("Job deleted successfully!");
      setError("");
      await fetchJobs();
    } catch (err) {
      console.log("Delete Job Error:", err.response?.data);
      setError(
        err.response?.data?.message ||
        "Unable to delete job."
      );
    }
  };

  if (loading) return <h3>Loading Jobs...</h3>;

  return (
    <div className="manage-jobs-page">
      <div className="manage-jobs-header">
        <div>
          <h2>Manage Jobs</h2>
          <p>View and manage your posted job opportunities</p>
        </div>
        <span className="job-count">Total Jobs: {jobs.length}</span>
      </div>

      {message && <p className="jobs-success">{message}</p>}
      {error && <p className="jobs-error">{error}</p>}

      {jobs.length === 0 ? (
        <div className="no-jobs">
          <h3>No Jobs Found</h3>
          <p>You have not posted any jobs yet.</p>
        </div>
      ) : (
        <div className="manage-jobs-list">
          {jobs.map((job) => (
            <div className="manage-job-card" key={job.id}>
              <div className="manage-job-top">
                <div>
                  <h3>{job.title}</h3>
                  <p>{job.category} • {job.location}</p>
                </div>
                <span className={`job-status ${job.status?.toLowerCase()}`}>
                  {job.status}
                </span>
              </div>

              <p className="manage-job-description">
                {job.description}
              </p>

              <div className="manage-job-details">
                <span>Experience: {job.experience}</span>
                <span>Salary: {job.salary_range || "Not specified"}</span>
                <span>Vacancies: {job.vacancies}</span>
                <span>Type: {job.employment_type}</span>
              </div>

              <p className="manage-job-skills">
                <strong>Skills:</strong> {job.skills}
              </p>

              <div className="manage-job-actions">
                <button
                  className="edit-job-btn"
                  onClick={() => handleEdit(job)}
                >
                  Edit Job
                </button>

                <button
                  className="delete-job-btn"
                  onClick={() => handleDelete(job)}
                >
                  Delete Job
                </button>
              </div>

              {editingJob?.id === job.id && (
                <form className="edit-job-form" onSubmit={handleUpdate}>
                  <h3>Edit Job Details</h3>

                  <label>Job Title</label>
                  <input name="title" value={formData.title}
                    onChange={handleChange} required />

                  <label>Description</label>
                  <textarea name="description" value={formData.description}
                    onChange={handleChange} required />

                  <label>Category</label>
                  <input name="category" value={formData.category}
                    onChange={handleChange} required />

                  <label>Skills</label>
                  <textarea name="skills" value={formData.skills}
                    onChange={handleChange} required />

                  <label>Experience</label>
                  <input name="experience" value={formData.experience}
                    onChange={handleChange} required />

                  <label>Salary Range</label>
                  <input name="salary_range" value={formData.salary_range}
                    onChange={handleChange} />

                  <label>Location</label>
                  <input name="location" value={formData.location}
                    onChange={handleChange} required />

                  <label>Employment Type</label>
                  <select name="employment_type"
                    value={formData.employment_type}
                    onChange={handleChange}>
                    <option value="FULL_TIME">Full Time</option>
                    <option value="PART_TIME">Part Time</option>
                    <option value="INTERNSHIP">Internship</option>
                    <option value="WORK_FROM_HOME">Work From Home</option>
                  </select>

                  <label>Vacancies</label>
                  <input type="number" min="1" name="vacancies"
                    value={formData.vacancies}
                    onChange={handleChange} required />

                  <label>Application Deadline</label>
                  <input type="date" name="deadline"
                    value={formData.deadline}
                    onChange={handleChange} required />

                  <div className="edit-form-actions">
                    <button type="submit" className="save-job-btn">
                      Save Changes
                    </button>
                    <button type="button" className="cancel-job-btn"
                      onClick={() => setEditingJob(null)}>
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ManageJobs;

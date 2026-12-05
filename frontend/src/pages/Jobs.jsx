
import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  BriefcaseBusiness
} from "lucide-react";
import "./Jobs.css";

function Jobs() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("All");

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await API.get("accounts/approved-jobs/");

        const jobsData = Array.isArray(response.data)
          ? response.data
          : response.data.results || [];

        setJobs(jobsData);

      } catch (err) {
        console.log("Jobs Fetch Error:", err.response?.data);
        setError("Unable to load jobs. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const title = String(job.title || "").toLowerCase();

    const company = String(
      job.company_name || job.company || ""
    ).toLowerCase();

    const jobLocation = String(
      job.location || ""
    ).toLowerCase();

    const searchText = search.toLowerCase().trim();
    const locationText = location.toLowerCase().trim();

    const matchesSearch =
      title.includes(searchText) ||
      company.includes(searchText);

    const matchesLocation =
      jobLocation.includes(locationText);

    const matchesType =
      jobType === "All" ||
      job.employment_type === jobType;

    return matchesSearch && matchesLocation && matchesType;
  });

  if (loading) {
    return <h3>Loading Jobs...</h3>;
  }

  if (error) {
    return <h3>{error}</h3>;
  }

  return (
    <div className="jobs-page">

      <section className="jobs-banner">
        <h1>Explore Job Opportunities</h1>
        <p>
          Find the right job and take the next step in your career.
        </p>
      </section>

      <section className="jobs-content">

        <div className="jobs-search-panel">

          <div className="jobs-search-field">
            <Search size={19} />
            <input
              type="text"
              placeholder="Job title or company"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="jobs-search-field">
            <MapPin size={19} />
            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
          >
            <option value="All">All Job Types</option>
            <option value="FULL_TIME">Full-Time</option>
            <option value="PART_TIME">Part-Time</option>
            <option value="INTERNSHIP">Internship</option>
            <option value="WORK_FROM_HOME">Work From Home</option>
          </select>

          <button
            type="button"
            className="jobs-search-button"
            onClick={() => {
              setSearch(search.trim());
              setLocation(location.trim());
            }}
          >
            <Search size={17} />
            Search Jobs
          </button>

        </div>

        <div className="jobs-results-heading">
          <div>
            <h2>Available Jobs</h2>
            <p>{filteredJobs.length} opportunities found</p>
          </div>
        </div>

        <div className="jobs-list">

          {filteredJobs.length > 0 ? (

            filteredJobs.map((job) => (

              <div className="listing-card" key={job.id}>

                <div className="listing-icon">
                  <BriefcaseBusiness size={27} />
                </div>

                <div className="listing-details">

                  <span className="listing-category">
                    {typeof job.category === "string"
                      ? job.category
                      : job.category?.name || "Job"}
                  </span>

                  <h3>{job.title}</h3>

                  <p className="listing-company">
                    {job.company_name || job.company || "Company"}
                  </p>

                  <div className="listing-meta">
                    <span>
                      <MapPin size={15} />
                      {job.location || "Not specified"}
                    </span>

                    <span>
                      {job.employment_type?.replaceAll("_", " ")}
                    </span>

                    <span>
                      {job.experience || "Fresher"}
                    </span>
                  </div>

                </div>

                <div className="listing-action">

                  <strong>
                    {job.salary_range || "Not disclosed"}
                  </strong>

                  <button
                    type="button"
                    onClick={() => navigate(`/job-details/${job.id}`)}
                  >
                    View Details
                  </button>

                </div>

              </div>

            ))

          ) : (

            <div className="no-jobs">
              <h3>No jobs found</h3>
              <p>Try changing your search keywords or filters.</p>
            </div>

          )}

        </div>

      </section>

    </div>
  );
}

export default Jobs;

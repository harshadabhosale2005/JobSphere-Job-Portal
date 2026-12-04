
import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, BriefcaseBusiness } from "lucide-react";
import "./Jobs.css";


export const jobData = [
  {
    id: 1,
    title: "Python Developer",
    company: "Tech Solutions",
    location: "Pune",
    type: "Full-Time",
    salary: "₹3–5 LPA",
    experience: "Fresher",
    category: "Development",
  },
  {
    id: 2,
    title: "Frontend Developer",
    company: "Creative Minds",
    location: "Mumbai",
    type: "Full-Time",
    salary: "₹3–4 LPA",
    experience: "0–1 Years",
    category: "Technology",
  },
  {
    id: 3,
    title: "React Developer Intern",
    company: "Digital Hub",
    location: "Remote",
    type: "Internship",
    salary: "₹10K–15K/month",
    experience: "Fresher",
    category: "Internship",
  },
  {
    id: 4,
    title: "Django Developer",
    company: "WebTech Solutions",
    location: "Pune",
    type: "Full-Time",
    salary: "₹4–6 LPA",
    experience: "1–2 Years",
    category: "Development",
  },
  {
    id: 5,
    title: "UI/UX Designer",
    company: "Design Studio",
    location: "Bangalore",
    type: "Part-Time",
    salary: "₹2–4 LPA",
    experience: "Fresher",
    category: "Design",
  },
  {
    id: 6,
    title: "Python Intern",
    company: "Code Works",
    location: "Remote",
    type: "Internship",
    salary: "₹8K–12K/month",
    experience: "Fresher",
    category: "Internship",
  },
];

function Jobs() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("All");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
  const fetchJobs = async () => {
    try {
      const response = await API.get("accounts/approved-jobs/");
      setJobs(response.data);
    } catch (error) {
      console.log("Jobs Fetch Error:", error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  fetchJobs();
}, []);
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");

  const filteredJobs = jobs.filter((job) => {
  const matchesSearch =
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase());

  const matchesLocation = job.location
    .toLowerCase()
    .includes(location.toLowerCase());

  const matchesType =
  jobType === "All" ||
  job.employment_type === jobType;

    return matchesSearch && matchesLocation && matchesType;
});

if (loading) {
  return <h3>Loading Jobs...</h3>;
}

  return (
    <div className="jobs-page">
      <section className="jobs-banner">
        <h1>Explore Job Opportunities</h1>
        <p>Find the right job and take the next step in your career.</p>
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
    setSearchQuery(search);
    setLocationQuery(location);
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
                  <span className="listing-category">{job.category}</span>
                  <h3>{job.title}</h3>
                  <p className="listing-company">{job.company_name}</p>

                  <div className="listing-meta">
                    <span><MapPin size={15} /> {job.location}</span>
                    <span>{job.employment_type?.replaceAll("_", " ")}</span>
                    <span>{job.experience}</span>
                  </div>
                </div>

                <div className="listing-action">
                  <strong>{job.salary_range}</strong>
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

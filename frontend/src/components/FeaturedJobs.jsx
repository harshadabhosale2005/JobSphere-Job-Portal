
import React from "react";
import { MapPin, Briefcase, Clock, ArrowRight } from "lucide-react";
import "./FeaturedJobs.css";

const jobs = [
  {
    title: "Python Developer",
    company: "Tech Solutions",
    location: "Pune, Maharashtra",
    type: "Full-Time",
    salary: "₹3–5 LPA",
    category: "Development",
  },
  {
    title: "Frontend Developer",
    company: "Creative Minds",
    location: "Mumbai, Maharashtra",
    type: "Full-Time",
    salary: "₹3–4 LPA",
    category: "Technology",
  },
  {
    title: "React.js Intern",
    company: "Digital Hub",
    location: "Remote",
    type: "Internship",
    salary: "₹10K–15K/month",
    category: "Internship",
  },
];

function FeaturedJobs() {
  return (
    <section className="featured-jobs">
      <div className="jobs-heading">
        <div>
          <span className="section-tag">CAREER OPPORTUNITIES</span>
          <h2>Featured <span>Jobs</span></h2>
          <p>Explore exciting opportunities from top companies.</p>
        </div>

        <button className="view-all-btn">
          View All Jobs <ArrowRight size={17} />
        </button>
      </div>

      <div className="jobs-grid">
        {jobs.map((job, index) => (
          <div className="job-card" key={index}>
            <span className="job-category">{job.category}</span>

            <h3>{job.title}</h3>
            <p className="job-company">{job.company}</p>

            <div className="job-info">
              <span><MapPin size={16} /> {job.location}</span>
              <span><Briefcase size={16} /> {job.type}</span>
              <span><Clock size={16} /> Recently Posted</span>
            </div>

            <div className="job-card-bottom">
              <div>
                <strong>{job.salary}</strong>
                <small>Salary</small>
              </div>

              <button className="apply-btn">
                Apply Now <ArrowRight size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedJobs;

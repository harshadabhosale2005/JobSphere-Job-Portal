
import React from "react";
import { Search, MapPin, ArrowRight, BriefcaseBusiness, Users, Building2 } from "lucide-react";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">YOUR CAREER STARTS HERE</span>

          <h1>
            Find Your <span>Dream Job</span>
            <br /> And Build Your Future
          </h1>

          <p>
            Discover thousands of job opportunities and connect
            with companies that match your skills and ambitions.
          </p>

          <div className="search-box">
            <div className="search-field">
              <Search size={20} />
              <input type="text" placeholder="Job title or keyword" />
            </div>

            <div className="search-field">
              <MapPin size={20} />
              <input type="text" placeholder="Location" />
            </div>

            <button className="search-button">
              Find Jobs <ArrowRight size={18} />
            </button>
          </div>

          <div className="popular-searches">
            <strong>Popular:</strong>
            <span>Python Developer</span>
            <span>Frontend Developer</span>
            <span>UI/UX Designer</span>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-card">
            <div className="hero-card-icon">
              <BriefcaseBusiness size={30} />
            </div>
            <h3>Find Opportunities</h3>
            <p>Your next career move starts with the right opportunity.</p>
            <div className="hero-card-bottom">
              <span>Explore Jobs</span>
              <ArrowRight size={18} />
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stat-card">
          <BriefcaseBusiness size={27} />
          <div>
            <h2>10K+</h2>
            <p>Available Jobs</p>
          </div>
        </div>

        <div className="stat-card">
          <Building2 size={27} />
          <div>
            <h2>2K+</h2>
            <p>Companies</p>
          </div>
        </div>

        <div className="stat-card">
          <Users size={27} />
          <div>
            <h2>15K+</h2>
            <p>Job Seekers</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;


import React from "react";
import { BriefcaseBusiness, Mail, Phone, MapPin } from "lucide-react";
import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <div className="footer-logo">
            <BriefcaseBusiness size={27} />
            <span>Job<span>Sphere</span></span>
          </div>

          <p>
            Find your dream job and build your future.
            JobSphere connects talented people with great opportunities.
          </p>

         <div className="social-links">
  <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
    <FaFacebookF />
  </a>

  <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
    <FaInstagram />
  </a>

  <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
    <FaLinkedinIn />
  </a>

  <a href="https://www.whatsapp.com/" target="_blank" rel="noreferrer" aria-label="WhatsApp">
    <FaWhatsapp />
  </a>
</div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/jobs">Find Jobs</a>
          <a href="/companies">Companies</a>
          <a href="/about">About Us</a>
        </div>

        <div className="footer-links">
          <h3>Job Categories</h3>
          <a href="/jobs?category=development">Development</a>
          <a href="/jobs?category=design">Design</a>
          <a href="/jobs?category=marketing">Marketing</a>
          <a href="/jobs?category=internship">Internships</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p><Mail size={17} /> support@jobsphere.com</p>
          <p><Phone size={17} /> +91 98765 43210</p>
          <p><MapPin size={17} /> Pune, Maharashtra, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 JobSphere. All Rights Reserved.</p>
        <p>Designed for Better Career Opportunities</p>
      </div>
    </footer>
  );
}

export default Footer;

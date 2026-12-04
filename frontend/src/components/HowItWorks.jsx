
import React from "react";
import { UserPlus, Search, Send } from "lucide-react";
import "./HowItWorks.css";

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description:
      "Register yourself and create your professional profile with your skills and experience.",
    icon: UserPlus,
  },
  {
    number: "02",
    title: "Find Your Dream Job",
    description:
      "Explore job opportunities and filter jobs according to your skills and preferences.",
    icon: Search,
  },
  {
    number: "03",
    title: "Apply For Jobs",
    description:
      "Submit your application and track your application status through your dashboard.",
    icon: Send,
  },
];

function HowItWorks() {
  return (
    <section className="how-section">
      <div className="how-heading">
        <span>YOUR CAREER JOURNEY</span>
        <h2>How JobSphere <strong>Works</strong></h2>
        <p>Start your career journey with three simple steps.</p>
      </div>

      <div className="steps-grid">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <div className="step-card" key={step.number}>
              <div className="step-top">
                <div className="step-icon">
                  <Icon size={28} />
                </div>
                <span>{step.number}</span>
              </div>

              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HowItWorks;

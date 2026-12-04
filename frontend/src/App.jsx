
import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import FeaturedJobs from "./components/FeaturedJobs";
import HowItWorks from "./components/HowItWorks";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import JobSeekerDashboard from "./pages/JobSeekerDashboard";
import JobSeekerProfile from "./pages/JobSeekerProfile";
import AppliedJobs from "./pages/AppliedJobs";
import UserManagement from "./pages/UserManagement";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import CompanyProfile from "./pages/CompanyProfile";
import CreateJob from "./pages/CreateJob";
import ManageJobs from "./pages/ManageJobs";
import ViewApplicants from "./pages/ViewApplicants";
import CandidateDetails from "./pages/CandidateDetails";
import AdminDashboard from "./pages/AdminDashboard";
import JobCategoryManagement from "./pages/JobCategoryManagement";
import JobDetails from "./pages/JobDetails";
import ApplyJob from "./pages/ApplyJob";
import AdminManageJobs from "./pages/AdminManageJobs";
function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <FeaturedJobs />
              <HowItWorks />
              
            </>
            
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/jobs" element={<Jobs />} />

        <Route
  path="/seeker-dashboard"
  element={<JobSeekerDashboard />}
/>
<Route path="/seeker-profile" element={<JobSeekerProfile />} />
<Route path="/applied-jobs" element={<AppliedJobs />} />

<Route
  path="/user-management"
  element={<UserManagement />}
/>

<Route
  path="/recruiter-dashboard"
  element={<RecruiterDashboard />}
/>

<Route path="/company-profile" element={<CompanyProfile />} />
<Route path="/create-job" element={<CreateJob />} />
<Route path="/manage-jobs" element={<ManageJobs />} />
<Route path="/view-applicants" element={<ViewApplicants />} />
<Route path="/candidate-details/:id" element={<CandidateDetails />} />
<Route path="/admin-dashboard" element={<AdminDashboard />} />
<Route
  path="/job-category-management"
  element={<JobCategoryManagement />}
/>
<Route path="/job-details/:id" element={<JobDetails />} />
<Route path="/apply-job/:id" element={<ApplyJob />} />
<Route path="/admin-manage-jobs" element={<AdminManageJobs />} />


      </Routes>

      <Footer />
    </>
  );
}

export default App;

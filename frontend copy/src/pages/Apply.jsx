import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api";

import WaveBackground from "../components/ui/WaveBackground";

const Apply = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const specificJob = location.state?.job;

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        education: "",
        institution: "",
        currentYear: "",
        major: "",
        linkedinurl: "",
        githuburl: "",
        portfoliourl: "",
        jobOpeningId: specificJob ? specificJob.id : "",
        positiontype: specificJob ? specificJob.position_type : "intern",
        coverLetter: "",
        skills: "",
        resume: null,
    });

    const [jobs, setJobs] = useState([]);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
  const fetchJobs = async () => {
    try {
      const res = await api.get("/api/models/jobopening");

      // Only active jobs
      const activeJobs = res.data.filter(job => job.isActive !== false);

      setJobs(activeJobs);
    } catch (err) {
      console.error("Error fetching jobs", err);
    }
  };

  fetchJobs();
}, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        setFormData((prev) => ({ ...prev, resume: e.target.files[0] }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);

        const data = new FormData();
        Object.keys(formData).forEach((key) => {
            if (formData[key] !== null) {
                data.append(key, formData[key]);
            }
        });

        try {
            const response = await api.post("apply/", data, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            alert(
                `Application Submitted! Your ID is: ${response.data.applicationId}`
            );
            navigate("/thank-you", {
                state: {
                    unique_id: response.data.applicationId,
                    email: formData.email,
                },
            });
        } catch (err) {
            console.error("Submission error", err);
            setError("Failed to submit application. Please check your inputs.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <section className="hero apply-hero">
                <WaveBackground />
                <div className="container">
                    <h1>Apply Now</h1>
                    <p>Start your journey with Omnexia Technology.</p>
                </div>
            </section>

            <section className="form-section">
                <div className="container">
                    <div className="form-container">
                        {specificJob && (
                            <div
                                className="job-info"
                                style={{
                                    marginBottom: "30px",
                                    padding: "20px",
                                    background: "rgba(255,255,255,0.1)",
                                    borderRadius: "10px",
                                }}
                            >
                                <h3>Applying for: {specificJob.title}</h3>
                                <p>
                                    {specificJob.department_display} •{" "}
                                    {specificJob.position_type_display} •{" "}
                                    {specificJob.location}
                                </p>
                            </div>
                        )}

                        {error && (
                            <div style={{ color: "red", marginBottom: "20px" }}>
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="section-title">
                                PERSONAL INFORMATION
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>First Name *</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        required
                                        onChange={handleChange}
                                        placeholder="Enter your first name"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Last Name *</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        required
                                        onChange={handleChange}
                                        placeholder="Enter your last name"
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Email Address *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        onChange={handleChange}
                                        placeholder="Enter your email address"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Phone Number *</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        onChange={handleChange}
                                        placeholder="Enter your phone number"
                                    />
                                </div>
                            </div>

                            <div className="section-title">
                                EDUCATIONAL BACKGROUND
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Highest Education *</label>
                                    <select
                                        name="education"
                                        onChange={handleChange}
                                        value={formData.education}
                                    >
                                        <option value="">----------</option>
                                        <option value="high_school">
                                            High School
                                        </option>
                                        <option value="diploma">Diploma</option>
                                        <option value="bachelors">
                                            Bachelor's Degree
                                        </option>
                                        <option value="masters">
                                            Master's Degree
                                        </option>
                                        <option value="phd">PhD</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Current Academic Year *</label>
                                    <select
                                        name="currentYear"
                                        onChange={handleChange}
                                        value={formData.current_year}
                                    >
                                        <option value="">----------</option>
                                        <option value="1st">1st Year</option>
                                        <option value="2nd">2nd Year</option>
                                        <option value="3rd">3rd Year</option>
                                        <option value="4th">4th Year</option>
                                        <option value="graduated">
                                            Graduated
                                        </option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Institution/College *</label>
                                    <input
                                        type="text"
                                        name="institution"
                                        required
                                        onChange={handleChange}
                                        placeholder="Enter your college/school name"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Field of Study *</label>
                                    <input
                                        type="text"
                                        name="major"
                                        required
                                        onChange={handleChange}
                                        placeholder="Enter your field of study"
                                    />
                                </div>
                            </div>

                            <div className="section-title">
                                PROFESSIONAL PROFILES (OPTIONAL)
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>LinkedIn Profile</label>
                                    <input
                                        type="url"
                                        name="linkedinurl"
                                        onChange={handleChange}
                                        placeholder="https://linkedin.com/in/yourprofile"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>GitHub Profile</label>
                                    <input
                                        type="url"
                                        name="githuburl"
                                        onChange={handleChange}
                                        placeholder="https://github.com/yourusername"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Portfolio Website</label>
                                <input
                                    type="url"
                                    name="portfoliourl"
                                    onChange={handleChange}
                                    placeholder="https://yourportfolio.com"
                                />
                            </div>

                            <div className="section-title">
                                APPLICATION DETAILS
                            </div>
                            <div className="form-group">
                                <label>Preferred Internship Role</label>
                                <select
                                    name="jobOpeningId"
                                    onChange={handleChange}
                                    value={formData.jobOpeningId}
                                >
                                    <option value="">
                                        -- General Application --
                                    </option>
                                    {jobs.map((job) => (
                                        <option key={job._id} value={job._id}>
                                            {job.title}
                                        </option>
                                        
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Position Type *</label>
                                <select
                                    name="positionType"
                                    onChange={handleChange}
                                    value={formData.positionType}
                                >
                                    <option value="intern">Internship</option>
                                    <option value="full_time">Full Time</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Motivation Letter *</label>
                                <textarea
                                    name="coverLetter"
                                    rows="5"
                                    required
                                    onChange={handleChange}
                                ></textarea>
                            </div>

                            <div className="form-group">
                                <label>Skills (Optional)</label>
                                <textarea
                                    name="skills"
                                    rows="3"
                                    onChange={handleChange}
                                ></textarea>
                            </div>

                            <div className="form-group">
                                <label>Resume/CV (PDF/DOCX) *</label>
                                <input
                                    type="file"
                                    name="resume"
                                    accept=".pdf,.docx"
                                    required
                                    onChange={handleFileChange}
                                />
                            </div>

                            <div
                                className="form-group"
                                style={{
                                    textAlign: "center",
                                    marginTop: "50px",
                                }}
                            >
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={submitting}
                                    style={{
                                        padding: "20px 60px",
                                        fontSize: "1.1rem",
                                    }}
                                >
                                    {submitting
                                        ? "Submitting..."
                                        : "Submit Application"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Apply;

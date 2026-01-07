import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import { FaMapMarkerAlt, FaClock, FaBuilding } from "react-icons/fa";
import WaveBackground from "../components/ui/WaveBackground";

const JobDetail = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const staticJobs = [
            {
                id: 1,
                title: "Front-End Development",
                department: "web",
                department_display: "Web Development",
                position_type: "intern",
                position_type_display: "Internship",
                location: "Remote",
                description:
                    "Develop responsive and interactive user interfaces. Collaborate with design team to implement UI/UX designs. Optimize applications for maximum speed and scalability.",
                requirements:
                    "HTML5, CSS3, JavaScript (ES6+)\nReact.js and Vue.js frameworks\nResponsive Web Design\nVersion Control (Git)\nRESTful APIs integration",
            },
            {
                id: 2,
                title: "Back-End Development",
                department: "web",
                department_display: "Web Development",
                position_type: "intern",
                position_type_display: "Internship",
                location: "Remote",
                description:
                    "Develop and maintain server-side applications and APIs. Design, manage, and optimize databases. Implement authentication, authorization, and security measures.",
                requirements:
                    "Python (Django/Flask), Node.js, or Java\nDatabase management (MySQL, PostgreSQL, MongoDB)\nRESTful API development\nVersion Control (Git)\nServer deployment and maintenance",
            },
            {
                id: 3,
                title: "Graphic Designer",
                department: "design",
                department_display: "Graphic Design",
                position_type: "intern",
                position_type_display: "Internship",
                location: "Remote",
                description:
                    "Create visually appealing graphics for digital and print media. Design logos, banners, social media posts, brochures. Maintain brand consistency across all designs.",
                requirements:
                    "Adobe Photoshop, Illustrator, Figma, Canva\nCreative thinking and attention to detail\nBasic knowledge of typography, color theory, and layout\nPortfolio showcasing previous design work",
            },
            {
                id: 4,
                title: "Data Analyst",
                department: "data_science",
                department_display: "Data Science",
                position_type: "intern",
                position_type_display: "Internship",
                location: "Remote",
                description:
                    "Collect, clean, and analyze data to derive actionable insights. Create dashboards and visualizations to support decision-making. Collaborate with teams to understand data requirements.",
                requirements:
                    "Excel, SQL, Python (Pandas, NumPy), Tableau/Power BI\nStrong analytical and problem-solving skills\nUnderstanding of statistics and data modeling\nGood communication skills",
            },
            {
                id: 5,
                title: "HR Intern",
                department: "hr",
                department_display: "Human Resources",
                position_type: "intern",
                position_type_display: "Internship",
                location: "Remote",
                description:
                    "Assist in recruitment and onboarding processes. Maintain employee records and documentation. Support HR policies and organizational initiatives.",
                requirements:
                    "Good communication and interpersonal skills\nBasic knowledge of HR practices and processes\nProficiency in MS Office or Google Workspace\nOrganizational and multitasking abilities",
            },
            {
                id: 6,
                title: "Digital Marketing Intern",
                department: "marketing",
                department_display: "Digital Marketing",
                position_type: "intern",
                position_type_display: "Internship",
                location: "Remote",
                description:
                    "Assist in planning and executing digital marketing campaigns. Manage social media accounts and content creation. Monitor analytics and generate reports on campaign performance.",
                requirements:
                    "Knowledge of social media platforms and marketing tools\nSEO, SEM, and Google Analytics basics\nContent creation and copywriting skills\nCreative mindset and data-driven approach",
            },
            {
                id: 7,
                title: "Sales Intern",
                department: "marketing",
                department_display: "Sales & Marketing",
                position_type: "intern",
                position_type_display: "Internship",
                location: "Remote",
                description:
                    "Identify and reach out to potential clients. Support sales strategy and lead generation efforts. Maintain CRM and update client information.",
                requirements:
                    "Good communication and negotiation skills\nBasic understanding of sales processes\nGoal-oriented and self-motivated\nProficiency in MS Office or Google Workspace",
            },
        ];

        const foundJob = staticJobs.find((j) => j.id === parseInt(id));
        if (foundJob) {
            setJob(foundJob);
            setLoading(false);
        } else {
            const fetchJob = async () => {
                try {
                    const response = await api.get(`jobs/${id}/`);
                    setJob(response.data);
                } catch (err) {
                    setError("Job not found");
                } finally {
                    setLoading(false);
                }
            };
            fetchJob();
        }
    }, [id]);

    if (loading) return <div className="job-loading-container">Loading...</div>;
    if (error || !job)
        return <div className="job-loading-container">Job not found</div>;

    return (
        <>
            <section className="job-detail-hero">
                <WaveBackground />
                <div className="container">
                    <h1>{job.title}</h1>
                    <div className="job-meta">
                        <span className="job-meta-tag">
                            <FaMapMarkerAlt /> {job.location}
                        </span>
                        <span className="job-meta-tag">
                            <FaClock /> {job.position_type_display}
                        </span>
                        <span className="job-meta-tag">
                            <FaBuilding /> {job.department_display}
                        </span>
                    </div>
                    <div className="job-apply-actions">
                        <Link to="/apply" state={{ job }} className="btn">
                            Apply for this Position
                        </Link>
                    </div>
                </div>
            </section>

            <section className="job-detail-content">
                <div className="container">
                    <div className="job-card-glass">
                        <span className="section-title">Job Description</span>
                        <div className="job-description">{job.description}</div>
                    </div>

                    <div className="job-card-glass">
                        <span className="section-title">
                            Requirements & Responsibilities
                        </span>
                        <div className="requirements">{job.requirements}</div>
                    </div>

                    <div className="job-card-glass quick-apply">
                        <h3>Ready to Join Our Team?</h3>
                        <p>
                            Take the first step towards an exciting career at
                            Omnexia Technology
                        </p>
                        <div className="job-apply-actions">
                            <Link to="/apply" state={{ job }} className="btn">
                                Apply Now
                            </Link>
                            <Link to="/" className="btn">
                                View Other Positions
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default JobDetail;

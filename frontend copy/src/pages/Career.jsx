import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../api";
import CareerSubheader from "../components/CareerSubheader";
import WaveBackground from "../components/ui/WaveBackground";
import {
    FaMapMarkerAlt,
    FaClock,
    FaMoneyBillWave,
    FaRocket,
    FaBalanceScale,
    FaUsers,
} from "react-icons/fa";

const Career = () => {
    const staticJobs = [
        {
            id: 1,
            title: "Front-End Development",
            department: "web",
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
            position_type: "intern",
            position_type_display: "Internship",
            location: "Remote",
            description:
                "Identify and reach out to potential clients. Support sales strategy and lead generation efforts. Maintain CRM and update client information.",
            requirements:
                "Good communication and negotiation skills\nBasic understanding of sales processes\nGoal-oriented and self-motivated\nProficiency in MS Office or Google Workspace",
        },
    ];

    const [jobs, setJobs] = useState(staticJobs);
    const [loading, setLoading] = useState(false);
    const location = useLocation();
    const jobsSectionRef = React.useRef(null);

    const queryParams = new URLSearchParams(location.search);
    const searchQuery = queryParams.get("q") || "";

    useEffect(() => {
        if (searchQuery && jobsSectionRef.current) {
            setTimeout(() => {
                jobsSectionRef.current.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }, 100);
        }
    }, [searchQuery]);

    const filteredJobs = jobs.filter((job) => {
        if (!searchQuery) return true;

        const normalize = (str) => str.toLowerCase().replace(/[^a-z0-9]/g, "");

        const query = normalize(searchQuery);
        const title = normalize(job.title);
        const description = normalize(job.description);
        const requirements = normalize(job.requirements);

        return (
            title.includes(query) ||
            description.includes(query) ||
            requirements.includes(query)
        );
    });

    return (
        <>
            <svg
                width="0"
                height="0"
                style={{ position: "absolute", visibility: "hidden" }}
            >
                <defs>
                    <linearGradient
                        id="icon-gradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                    >
                        <stop offset="0%" stopColor="#06b6d4" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                </defs>
            </svg>
            <section className="career-hero">
                <WaveBackground />
                <div className="hero-content-wrapper">
                    <div className="hero-card">
                        <h1 className="hero-title">Join Our Team</h1>
                        <p className="hero-description">
                            Build the future with us. Explore exciting career
                            opportunities at Omnexia.
                        </p>
                        <CareerSubheader />
                    </div>
                </div>
            </section>

            <section className="career" ref={jobsSectionRef}>
                <div className="container">
                    <div className="content-block">
                        <div className="section-title">CURRENT OPENINGS</div>
                        <h2>Help Us Shape Tomorrow</h2>
                        <p>
                            At Omnexia, we're always looking for talented
                            individuals who share our passion for technology and
                            innovation.
                        </p>
                        {searchQuery && (
                            <p
                                style={{
                                    marginBottom: "20px",
                                    fontStyle: "italic",
                                    color: "#666",
                                }}
                            >
                                Showing results for: "{searchQuery}"
                            </p>
                        )}

                        <div className="career-grid">
                            {loading ? (
                                <p>Loading opportunities...</p>
                            ) : filteredJobs.length > 0 ? (
                                filteredJobs.map((job) => (
                                    <div className="career-card" key={job.id}>
                                        <h3>{job.title}</h3>
                                        <div className="career-meta">
                                            <span>
                                                <FaMapMarkerAlt />{" "}
                                                {job.location}
                                            </span>
                                            <span>
                                                <FaClock />{" "}
                                                {job.position_type_display}
                                            </span>
                                            {job.position_type === "intern" && (
                                                <span>
                                                    <FaMoneyBillWave /> Unpaid
                                                </span>
                                            )}
                                        </div>
                                        <p>
                                            {job.description.substring(0, 100)}
                                            ...
                                        </p>
                                        <div className="career-card-actions">
                                            <Link
                                                to="/apply"
                                                state={{ job }}
                                                className="btn"
                                            >
                                                Apply Now
                                            </Link>
                                            <Link
                                                to={`/jobs/${job.id}`}
                                                className="btn btn-secondary"
                                            >
                                                View JD
                                            </Link>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div
                                    className="career-card"
                                    style={{
                                        gridColumn: "1 / -1",
                                        textAlign: "center",
                                    }}
                                >
                                    <h3>No Jobs Found</h3>
                                    <p>
                                        We couldn't find any positions matching
                                        "{searchQuery}".
                                    </p>
                                    <Link
                                        to="/career"
                                        className="btn"
                                        onClick={() => {
                                            // Clear search manually if needed, or just link to /career
                                        }}
                                    >
                                        View All Openings
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <section className="culture">
                <div className="container">
                    <div className="content-block">
                        <div className="section-title">WHY WORK WITH US</div>
                        <h2>Our Culture & Benefits</h2>
                        <div className="services-grid">
                            <div className="service-card">
                                <div className="service-icon">
                                    <FaRocket />
                                </div>
                                <h3>Growth Opportunities</h3>
                                <p>
                                    We invest in our employees' professional
                                    development through training programs and
                                    mentorship.
                                </p>
                            </div>
                            <div className="service-card">
                                <div className="service-icon">
                                    <FaBalanceScale />
                                </div>
                                <h3>Work-Life Balance</h3>
                                <p>
                                    We offer flexible work arrangements and
                                    wellness programs to support our employees'
                                    well-being.
                                </p>
                            </div>
                            <div className="service-card">
                                <div className="service-icon">
                                    <FaUsers />
                                </div>
                                <h3>Collaborative Environment</h3>
                                <p>
                                    Our flat organizational structure encourages
                                    collaboration and innovation across teams.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="values">
                <div className="container">
                    <div className="content-block">
                        <div className="section-title">OUR VALUES</div>
                        <h2>What We Stand For</h2>
                        <div className="stats">
                            <div className="stat-card">
                                <div className="stat-number">Innovation</div>
                                <div className="stat-label">First</div>
                                <p>
                                    We are constantly pushing boundaries to
                                    discover new solutions.
                                </p>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">Quality</div>
                                <div className="stat-label">Focus</div>
                                <p>
                                    We are committed to delivering excellence in
                                    everything we do.
                                </p>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">Teamwork</div>
                                <div className="stat-label">Matters</div>
                                <p>
                                    Collaborating across boundaries to achieve
                                    shared success.
                                </p>
                            </div>
                            <div className="stat-card">
                                <div className="stat-number">Growth</div>
                                <div className="stat-label">Mindset</div>
                                <p>
                                    Embracing challenges as opportunities to
                                    learn and improve.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Career;

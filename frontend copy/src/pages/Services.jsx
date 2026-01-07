import React, { useEffect } from "react";
import WaveBackground from "../components/ui/WaveBackground";

const Services = () => {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -50px 0px",
            }
        );

        // Observe service cards and text elements
        document
            .querySelectorAll(
                ".services-card, .services-label, .services-section h2, .section-desc"
            )
            .forEach((el) => {
                observer.observe(el);
            });

        return () => observer.disconnect();
    }, []);

    return (
        <div className="services-wrapper">
            {/* Hero Section with wave background */}
            <section className="services-hero" style={{ position: "relative" }}>
                <WaveBackground />

                <div className="services-container">
                    <h1>Our Services</h1>
                    <p>
                        Comprehensive technology solutions tailored to your
                        business needs.
                    </p>
                </div>
            </section>

            <section className="services-content">
                <div className="services-container">
                    {/* What We Offer */}
                    <div className="services-section">
                        <div className="services-label">WHAT WE OFFER</div>
                        <h2>End-to-End Technology Solutions</h2>
                        <p className="section-desc">
                            At Omnexia Technology, we provide a comprehensive
                            suite of services designed to address the full
                            spectrum of your technology needs. From initial
                            concept to ongoing support, we partner with you at
                            every stage of your digital journey.
                        </p>

                        <div className="services-grid">
                            <div className="services-card" id="app-development">
                                <div className="services-icon fas fa-mobile-alt"></div>
                                <h3>App Development</h3>
                                <p>
                                    We create custom mobile applications for iOS
                                    and Android that deliver exceptional user
                                    experiences. Our development process
                                    emphasizes performance, security, and
                                    scalability.
                                </p>
                                <p className="card-details">
                                    Our mobile app development services include
                                    native iOS and Android development,
                                    cross-platform solutions using React Native
                                    and Flutter, and progressive web apps (PWAs)
                                    that work across all devices.
                                </p>
                            </div>

                            <div className="services-card" id="web-development">
                                <div className="services-icon fas fa-laptop-code"></div>
                                <h3>Web Development</h3>
                                <p>
                                    From simple websites to complex web
                                    applications, we build digital experiences
                                    that engage users and drive business
                                    results.
                                </p>
                                <p className="card-details">
                                    Our web development expertise spans frontend
                                    technologies like React, Vue.js, and
                                    Angular, backend frameworks including
                                    Node.js, Django, and Laravel, and database
                                    solutions like MongoDB, PostgreSQL, and
                                    MySQL.
                                </p>
                            </div>

                            <div className="services-card" id="graphic-design">
                                <div className="services-icon fas fa-palette"></div>
                                <h3>Graphic Designing</h3>
                                <p>
                                    Our design team creates visual identities
                                    that communicate your brand's essence and
                                    values across all touchpoints.
                                </p>
                                <p className="card-details">
                                    We offer comprehensive design services
                                    including logo design, brand identity
                                    development, UI/UX design for digital
                                    products, marketing collateral, packaging
                                    design, and motion graphics.
                                </p>
                            </div>

                            <div
                                className="services-card"
                                id="digital-marketing"
                            >
                                <div className="services-icon fas fa-chart-line"></div>
                                <h3>Digital Marketing</h3>
                                <p>
                                    We develop data-driven digital marketing
                                    strategies that increase your online
                                    visibility and drive measurable business
                                    growth.
                                </p>
                                <p className="card-details">
                                    Our digital marketing services include
                                    search engine optimization (SEO),
                                    pay-per-click (PPC) advertising, social
                                    media marketing, content marketing, email
                                    marketing, and marketing automation.
                                </p>
                            </div>

                            <div className="services-card" id="hr-solutions">
                                <div className="services-icon fas fa-users"></div>
                                <h3>HR Solutions</h3>
                                <p>
                                    We provide comprehensive human resource
                                    management services including recruitment,
                                    training, and performance management.
                                </p>
                                <p className="card-details">
                                    Our HR solutions include HRMS software
                                    development, talent acquisition platforms,
                                    employee engagement tools, performance
                                    management systems, and learning management
                                    systems.
                                </p>
                            </div>

                            <div className="services-card" id="it-consulting">
                                <div className="services-icon fas fa-headset"></div>
                                <h3>IT Consulting</h3>
                                <p>
                                    Our technology consultants help you make
                                    informed decisions about your IT
                                    infrastructure and digital transformation
                                    initiatives.
                                </p>
                                <p className="card-details">
                                    We offer strategic IT consulting services
                                    including technology assessment, digital
                                    transformation strategy, cloud migration
                                    planning, cybersecurity assessment, and IT
                                    infrastructure optimization.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Our Process */}
                    <div className="services-section">
                        <div className="services-label">OUR PROCESS</div>
                        <h2>How We Deliver Excellence</h2>

                        <div className="services-grid">
                            <div className="services-card">
                                <div className="services-icon fas fa-lightbulb"></div>
                                <h3>Discovery & Strategy</h3>
                                <p>
                                    We begin by understanding your business
                                    goals, target audience, and technical
                                    requirements to create a comprehensive
                                    strategy.
                                </p>
                            </div>

                            <div className="services-card">
                                <div className="services-icon fas fa-pencil-ruler"></div>
                                <h3>Design & Prototyping</h3>
                                <p>
                                    Our design team creates wireframes, mockups,
                                    and prototypes to visualize the final
                                    product before development begins.
                                </p>
                            </div>

                            <div className="services-card">
                                <div className="services-icon fas fa-code"></div>
                                <h3>Development & Testing</h3>
                                <p>
                                    We follow agile development methodologies
                                    with regular testing to ensure quality and
                                    timely delivery.
                                </p>
                            </div>

                            <div className="services-card">
                                <div className="services-icon fas fa-rocket"></div>
                                <h3>Deployment & Support</h3>
                                <p>
                                    We handle deployment and provide ongoing
                                    support and maintenance to ensure your
                                    solution continues to perform optimally.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;

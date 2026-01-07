import React from "react";
import { Link } from "react-router-dom";
import WaveBackground from "../components/ui/WaveBackground";

const About = () => {
    return (
        <>
            {/* Hero Section */}
            <section className="hero">
                <WaveBackground />
                <div className="container">
                    <h1>Our Core Philosophy</h1>
                    <p>
                        Building the future with precision, credibility, and
                        deep inspiration.
                    </p>
                </div>
            </section>

            {/* About Content */}
            <section className="about">
                <div className="container">
                    <div className="modern-card-wrapper">
                        <div className="modern-card">
                            <div className="card-inner">
                                <div className="card-sub">OUR STORY</div>
                                <h2 className="card-title">
                                    From Vision to Reality
                                </h2>
                                <p className="card-text">
                                    Omnexia Technology was founded by Hariom
                                    Singh with a simple yet powerful vision: to
                                    bridge the gap between cutting-edge
                                    technology and practical business needs.
                                    What began as a small team of passionate
                                    developers has now evolved into a
                                    multidisciplinary technology firm serving
                                    clients across the globe.
                                </p>

                                <p className="card-text">
                                    With over{" "}
                                    <strong>
                                        5+ years of hands-on industry experience
                                    </strong>
                                    , Hariom Singh laid the foundation of
                                    Omnexia to create technology that solves
                                    real-world problems for Indian users and
                                    businesses. Since then, the company has
                                    steadily grown, adapting to the
                                    fast-changing digital landscape.
                                </p>

                                <p className="card-text">
                                    Over the years, we have expanded from
                                    offering basic web development services to
                                    delivering complete digital transformation
                                    solutions that include mobile applications,
                                    advanced AI platforms, cloud systems, and
                                    enterprise tools.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="content-block">
                        <div className="section-title">OUR MISSION</div>
                        <h2>Driving Digital Transformation</h2>
                        <p>
                            At Omnexia, our mission is to empower businesses
                            with innovative, reliable, and scalable technology
                            solutions that drive growth, efficiency, and
                            competitive advantage. We believe technology should
                            simplify life—not complicate it.
                        </p>

                        <p>
                            We stay at the forefront of innovation by constantly
                            exploring emerging technologies such as artificial
                            intelligence, blockchain, IoT, automation, and cloud
                            computing. Our goal is to deliver powerful solutions
                            that remain accessible, user-friendly, and
                            future-ready.
                        </p>
                    </div>

                    <div className="content-block">
                        <div className="section-title">OUR VALUES</div>
                        <h2>The Principles That Guide Us</h2>
                        <div className="services-grid">
                            <div className="service-card">
                                <div className="service-icon">
                                    <i className="fas fa-bullseye"></i>
                                </div>
                                <h3>Precision</h3>
                                <p>
                                    Every detail matters to us. From every line
                                    of code to every design element, we make
                                    decisions with purpose, accuracy, and
                                    long-term impact in mind.
                                </p>
                            </div>

                            <div className="service-card">
                                <div className="service-icon">
                                    <i className="fas fa-handshake"></i>
                                </div>
                                <h3>Credibility</h3>
                                <p>
                                    Trust is the heart of Omnexia. We focus on
                                    transparency, reliability, and delivering
                                    exactly what we promise—every single time.
                                </p>
                            </div>

                            <div className="service-card">
                                <div className="service-icon">
                                    <i className="fas fa-lightbulb"></i>
                                </div>
                                <h3>Inspiration</h3>
                                <p>
                                    We embrace creativity, new perspectives, and
                                    bold ideas to develop solutions that not
                                    only solve today’s challenges but inspire
                                    tomorrow’s innovations.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;

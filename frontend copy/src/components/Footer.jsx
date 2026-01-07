import React from "react";
import { Link } from "react-router-dom";
import "../styles/style.css";
import "../styles/responsive.css";

const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="footer-content">
                    <div className="footer-column">
                        <h3>Omnexia Technology</h3>
                        <p>
                            Redefining enterprise intelligence with minimal
                            solutions and maximum impact. Building the
                            architecture of tomorrow.
                        </p>
                    </div>
                    <div className="footer-column">
                        <h3>Quick Links</h3>
                        <ul>
                            <li>
                                <Link to="/">Home</Link>
                            </li>
                            <li>
                                <Link to="/about">About</Link>
                            </li>
                            <li>
                                <Link to="/products">Products</Link>
                            </li>
                            <li>
                                <Link to="/services">Services</Link>
                            </li>
                            <li>
                                <Link to="/career">Careers</Link>
                            </li>
                            <li>
                                <Link to="/contact">Contact</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3>Services</h3>
                        <ul>
                            <li>
                                <Link to="/services">App Development</Link>
                            </li>
                            <li>
                                <Link to="/services">Web Development</Link>
                            </li>
                            <li>
                                <Link to="/services">Graphic Design</Link>
                            </li>
                            <li>
                                <Link to="/services">Digital Marketing</Link>
                            </li>
                            <li>
                                <Link to="/services">HR Solutions</Link>
                            </li>
                            <li>
                                <Link to="/services">IT Consulting</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3>Contact Info</h3>
                        <p>
                            <strong>Email:</strong> info@omnexiatechnology.in
                        </p>
                        <p>
                            <strong>Phone:</strong> +91 78985986551
                        </p>
                        <p>
                            <strong>Address:</strong> KR Puram Banglore -560036
                        </p>
                        <div className="social-links">
                            <a href="#">
                                <i className="fab fa-linkedin-in"></i>
                            </a>
                            <a href="#">
                                <i className="fab fa-twitter"></i>
                            </a>
                            <a href="#">
                                <i className="fab fa-facebook-f"></i>
                            </a>
                            <a href="#">
                                <i className="fab fa-instagram"></i>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="copyright">
                    <p>
                        &copy; 2025 Omnexia Technology. All rights reserved. |
                        Founded by Hariom Singh
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

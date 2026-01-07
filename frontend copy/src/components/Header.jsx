import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/style.css";
import "../styles/responsive.css";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    // Close menu when clicking on overlay
    const handleOverlayClick = (e) => {
        if (e.target.classList.contains("mobile-menu-overlay")) {
            closeMenu();
        }
    };

    return (
        <header className={isScrolled ? "scrolled" : ""}>
            <div className="container header-container">
                <div className="logo-container">
                    <Link to="/" onClick={closeMenu}>
                        <img
                            src="/images/logo.png"
                            alt="Omnexia Technology Logo"
                            className="logo-img"
                        />
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav>
                    <ul>
                        <li>
                            <Link
                                to="/"
                                className={`nav-link ${
                                    location.pathname === "/" ? "active" : ""
                                }`}
                                onClick={closeMenu}
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/about"
                                className={`nav-link ${
                                    location.pathname === "/about"
                                        ? "active"
                                        : ""
                                }`}
                                onClick={closeMenu}
                            >
                                About
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/products"
                                className={`nav-link ${
                                    location.pathname === "/products"
                                        ? "active"
                                        : ""
                                }`}
                                onClick={closeMenu}
                            >
                                Products
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/services"
                                className={`nav-link ${
                                    location.pathname === "/services"
                                        ? "active"
                                        : ""
                                }`}
                                onClick={closeMenu}
                            >
                                Services
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/career"
                                className={`nav-link ${
                                    location.pathname === "/career"
                                        ? "active"
                                        : ""
                                }`}
                                onClick={closeMenu}
                            >
                                Career
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/contact"
                                className={`nav-link ${
                                    location.pathname === "/contact"
                                        ? "active"
                                        : ""
                                }`}
                                onClick={closeMenu}
                            >
                                Contact Us
                            </Link>
                        </li>
                    </ul>
                </nav>

                {/* Mobile Menu Toggle */}
                <div className="mobile-menu-toggle" onClick={toggleMenu}>
                    <div className={`menu-icon ${isMenuOpen ? "open" : ""}`}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>

            <div
                className={`mobile-menu-overlay ${isMenuOpen ? "active" : ""}`}
                onClick={handleOverlayClick}
            >
                <div className="mobile-menu-content">
                    <ul>
                        <li>
                            <Link
                                to="/"
                                className={`mobile-nav-link ${
                                    location.pathname === "/" ? "active" : ""
                                }`}
                                onClick={closeMenu}
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/about"
                                className={`mobile-nav-link ${
                                    location.pathname === "/about"
                                        ? "active"
                                        : ""
                                }`}
                                onClick={closeMenu}
                            >
                                About
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/products"
                                className={`mobile-nav-link ${
                                    location.pathname === "/products"
                                        ? "active"
                                        : ""
                                }`}
                                onClick={closeMenu}
                            >
                                Products
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/services"
                                className={`mobile-nav-link ${
                                    location.pathname === "/services"
                                        ? "active"
                                        : ""
                                }`}
                                onClick={closeMenu}
                            >
                                Services
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/career"
                                className={`mobile-nav-link ${
                                    location.pathname === "/career"
                                        ? "active"
                                        : ""
                                }`}
                                onClick={closeMenu}
                            >
                                Career
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/contact"
                                className={`mobile-nav-link ${
                                    location.pathname === "/contact"
                                        ? "active"
                                        : ""
                                }`}
                                onClick={closeMenu}
                            >
                                Contact Us
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    );
};

export default Header;

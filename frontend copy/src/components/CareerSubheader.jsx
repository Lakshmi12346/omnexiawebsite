import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaSearch, FaTimes } from "react-icons/fa";

const CareerSubheader = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const q = queryParams.get("q");
    if (q) {
      setSearchQuery(q);
      setIsSearchOpen(true);
    } else {
      setSearchQuery("");
      setIsSearchOpen(false);
    }
  }, [location.search]);

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/career?q=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate("/career");
    }
  };

  const toggleSearch = () => {
    if (isSearchOpen) {
      setSearchQuery("");
      navigate("/career");
      setIsSearchOpen(false);
    } else {
      setIsSearchOpen(true);
    }
  };

  const subheaderStyle = {
    padding: "10px 0",
    backgroundColor: "transparent",
    marginTop: "30px",
    position: "relative",
  };

  const listStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "30px",
    margin: 0,
    padding: 0,
    listStyle: "none",
  };

  const linkStyle = {
    color: "rgba(255, 255, 255, 0.6)",
    textDecoration: "none",
    fontSize: "0.95rem",
    fontWeight: "400",
    padding: "5px 10px",
    transition: "all 0.3s ease",
    display: "flex",
    alignItems: "center",
  };

  const activeLinkStyle = {
    ...linkStyle,
    color: "#fff",
    borderBottom: "2px solid rgba(255, 255, 255, 0.8)",
    paddingBottom: "2px",
  };

  const searchInputStyle = {
    border: "none",
    borderBottom: "1px solid rgba(255, 255, 255, 0.3)",
    background: "transparent",
    padding: "5px",
    fontSize: "0.95rem",
    color: "#fff",
    outline: "none",
    width: "200px",
    transition: "width 0.3s ease",
  };

  return (
    <div className="career-subheader">
      <ul className="pill-nav-list">
        <li>
          <Link
            to="/career"
            className={`pill-link ${
              location.pathname === "/career" ? "active" : ""
            }`}
            style={{ borderBottom: "none", paddingBottom: "0.75rem" }}
          >
            Jobs
          </Link>
        </li>
        <li>
          <Link
            to="/status"
            className={`pill-link ${isActive("/status") ? "active" : ""}`}
          >
            View Application Status
          </Link>
        </li>
        <li>
          <Link
            to="/verify"
            className={`pill-link ${isActive("/verify") ? "active" : ""}`}
          >
            Verify Certificate
          </Link>
        </li>
        <li>
          <Link
            to="/certificate"
            className={`pill-link ${isActive("/certificate") ? "active" : ""}`}
          >
            Download Certificate
          </Link>
        </li>
        <li className="search-pill">
          {isSearchOpen ? (
            <form
              onSubmit={handleSearchSubmit}
              style={{
                display: "flex",
                alignItems: "center",
                background: "rgba(255, 255, 255, 0.1)",
                borderRadius: "20px",
                padding: "5px 15px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => {
                  const value = e.target.value;
                  setSearchQuery(value);
                  if (value === "") navigate("/career");
                }}
                style={{
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  fontSize: "0.9rem",
                  color: "#fff",
                  width: "150px",
                }}
                autoFocus
              />
              <button
                type="button"
                onClick={toggleSearch}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  marginLeft: "5px",
                  color: "rgba(255, 255, 255, 0.6)",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <FaTimes size={12} />
              </button>
            </form>
          ) : (
            <button
              onClick={toggleSearch}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "rgba(255, 255, 255, 0.6)",
                display: "flex",
                alignItems: "center",
                padding: "5px",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255, 255, 255, 0.6)")
              }
            >
              <FaSearch size={16} />
            </button>
          )}
        </li>
      </ul>
    </div>
  );
};

export default CareerSubheader;

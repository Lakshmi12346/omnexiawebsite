import React, { useState, useEffect } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import {
  FaUserTie,
  FaFileAlt,
  FaCheck,
  FaTimes,
  FaSignOutAlt,
} from "react-icons/fa";

const HRDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { logout, user } = useAuth();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("hr/dashboard/");
        setStats(response.data);
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading)
    return (
      <div
        className="container"
        style={{ paddingTop: "100px", textAlign: "center" }}
      >
        Loading Dashboard...
      </div>
    );

  return (
    <section
      className="hero"
      style={{ paddingTop: "100px", minHeight: "100vh" }}
    >
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "40px",
          }}
        >
          <h1>HR Dashboard</h1>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <span>Welcome, {user?.username}</span>
            <button
              onClick={logout}
              className="btn"
              style={{ padding: "10px 20px", fontSize: "0.9rem" }}
            >
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </div>

        <div
          className="stats"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginBottom: "50px",
          }}
        >
          <div
            className="stat-card"
            style={{
              background: "rgba(255,255,255,0.1)",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <div
              className="stat-number"
              style={{ fontSize: "2.5rem", fontWeight: "bold" }}
            >
              {stats.total_applications}
            </div>
            <div className="stat-label">Total Applications</div>
          </div>
          <div
            className="stat-card"
            style={{
              background: "rgba(255,255,255,0.1)",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <div
              className="stat-number"
              style={{ fontSize: "2.5rem", fontWeight: "bold" }}
            >
              {stats.new_applications}
            </div>
            <div className="stat-label">New</div>
          </div>
          <div
            className="stat-card"
            style={{
              background: "rgba(255,255,255,0.1)",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <div
              className="stat-number"
              style={{ fontSize: "2.5rem", fontWeight: "bold" }}
            >
              {stats.shortlisted_count}
            </div>
            <div className="stat-label">Shortlisted</div>
          </div>
          <div
            className="stat-card"
            style={{
              background: "rgba(255,255,255,0.1)",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <div
              className="stat-number"
              style={{ fontSize: "2.5rem", fontWeight: "bold" }}
            >
              {stats.hired_count}
            </div>
            <div className="stat-label">Hired</div>
          </div>
        </div>

        <div className="content-block">
          <div className="section-title">RECENT APPLICATIONS</div>
          <div
            style={{
              background: "rgba(255,255,255,0.1)",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr
                  style={{ background: "rgba(0,0,0,0.2)", textAlign: "left" }}
                >
                  <th style={{ padding: "15px" }}>Name</th>
                  <th style={{ padding: "15px" }}>Applied For</th>
                  <th style={{ padding: "15px" }}>Date</th>
                  <th style={{ padding: "15px" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recent_applications.map((app) => (
                  <tr
                    key={app.id}
                    style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    <td style={{ padding: "15px" }}>
                      {app.first_name} {app.last_name}
                    </td>
                    <td style={{ padding: "15px" }}>
                      {app.job_opening ? "Specific Role" : "General"}
                    </td>
                    <td style={{ padding: "15px" }}>
                      {new Date(app.applied_date).toLocaleDateString()}
                    </td>
                    <td style={{ padding: "15px" }}>
                      <span
                        style={{
                          padding: "5px 10px",
                          borderRadius: "5px",
                          background:
                            app.status === "hired" ? "#4CAF50" : "#2c2c2c",
                          fontSize: "0.8rem",
                        }}
                      >
                        {app.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HRDashboard;

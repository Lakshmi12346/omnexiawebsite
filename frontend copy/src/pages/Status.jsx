import React, { useState } from "react";
import api from "../api";
import CareerSubheader from "../components/CareerSubheader";
import WaveBackground from "../components/ui/WaveBackground";

const Status = () => {
  const [uniqueId, setUniqueId] = useState("");
  const [application, setApplication] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setApplication(null);

    try {
      const response = await api.get("/application/status/" + uniqueId);
      setApplication(response.data);
    } catch (err) {
      setError("Invalid Unique ID. Please check and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="career-hero">
        <WaveBackground />
        <div className="hero-content-wrapper">
          <div className="hero-card">
            <h1 className="hero-title">Join Our Team</h1>
            <p className="hero-description">
              Build the future with us. Explore exciting career opportunities at
              Omnexia.
            </p>
            <CareerSubheader />
          </div>
        </div>
      </section>

      <section
        className="form-section"
        style={{
          background: "#0e0e0fff",
          padding: "80px 20px",
        }}
      >
        <div className="container">
          <div
            className="form-container"
            style={{
              maxWidth: "600px",
              margin: "0 auto",
              backgroundColor: "#0e0e0fff",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              borderRadius: "20px",
              padding: "40px",
              backdropFilter: "blur(12px)",
              boxShadow: "0 0 60px rgba(139, 92, 246, 0.25)",
            }}
          >
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label
                  style={{
                    color: "rgba(255, 255, 255, 0.85)",
                    marginBottom: "10px",
                    display: "block",
                    fontSize: "0.95rem",
                  }}
                >
                  Application Unique ID
                </label>
                <input
                  type="text"
                  value={uniqueId}
                  onChange={(e) => setUniqueId(e.target.value)}
                  placeholder="e.g. OMNT031225001"
                  required
                  style={{
                    width: "100%",
                    padding: "16px",
                    background: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    borderRadius: "12px",
                    color: "#fff",
                    fontSize: "1rem",
                    outline: "none",
                    transition: "all 0.3s ease",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "rgba(255, 255, 255, 0.35)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "rgba(255, 255, 255, 0.15)")
                  }
                />
              </div>

              <div className="form-group" style={{ textAlign: "center" }}>
                <button
                  type="submit"
                  className="btn"
                  disabled={loading}
                  style={{
                    width: "40%",
                    marginTop: "10px",
                  }}
                >
                  {loading ? "Checking..." : "Check Status"}
                </button>
              </div>
            </form>

            {error && (
              <div
                style={{
                  color: "#f87171",
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                {error}
              </div>
            )}

            {application && (
              <div
                style={{
                  marginTop: "40px",
                  padding: "30px",
                  background: "rgba(255, 255, 255, 0.04)",
                  borderRadius: "16px",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <h3
                  style={{
                    textAlign: "center",
                    marginBottom: "25px",
                    color: "#fff",
                    fontSize: "1.5rem",
                  }}
                >
                  Application Details
                </h3>

                <div style={{ display: "grid", gap: "15px", color: "#ccc" }}>
                  <p
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <strong style={{ color: "#fff" }}>Name:</strong>
                    <span>
                      {application.first_name} {application.last_name}
                    </span>
                  </p>

                  <p
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <strong style={{ color: "#fff" }}>Applied For:</strong>
                    <span>
                      {application.job_opening
                        ? "Specific Role"
                        : "General Application"}
                    </span>
                  </p>

                  <p
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <strong style={{ color: "#fff" }}>Status:</strong>
                    <span
                      style={{
                        padding: "6px 14px",
                        borderRadius: "20px",
                        background:
                          application.status === "accepted"
                            ? "rgba(16, 185, 129, 0.2)"
                            : application.status === "rejected"
                            ? "rgba(239, 68, 68, 0.2)"
                            : "rgba(255, 255, 255, 0.12)",
                        color:
                          application.status === "accepted"
                            ? "#34d399"
                            : application.status === "rejected"
                            ? "#f87171"
                            : "#fff",
                        border: "1px solid rgba(255,255,255,0.2)",
                        fontSize: "0.9rem",
                        fontWeight: "500",
                      }}
                    >
                      {application.status.toUpperCase()}
                    </span>
                  </p>

                  <p
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <strong style={{ color: "#fff" }}>Applied On:</strong>
                    <span>
                      {new Date(application.applied_date).toLocaleDateString()}
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Status;

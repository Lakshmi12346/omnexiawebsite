import React, { useState } from "react";
import api from "../api";
import CareerSubheader from "../components/CareerSubheader";

const Verify = () => {
  const [certificateId, setCertificateId] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); // 🔥 THIS STOPS PAGE RELOAD

    if (!certificateId) {
      setError("Please enter Certificate ID");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const res = await api.get(`/verify/${certificateId}`);
      setResult(res.data);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Invalid Unique ID or Certificate not found."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Verify Certificate</h1>
          <CareerSubheader />
        </div>
      </section>

      <section className="form-section">
        <div className="container">
          <div className="form-container" style={{ maxWidth: "600px" }}>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Certificate ID (Application ID)</label>
                <input
                  type="text"
                  value={certificateId}
                  onChange={(e) => setCertificateId(e.target.value)}
                  placeholder="OMNCT202412001"
                  required
                />
              </div>

              <div style={{ textAlign: "center" }}>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? "Verifying..." : "Verify Certificate"}
                </button>
              </div>
            </form>

            {/* ERROR */}
            {error && (
              <p style={{ color: "red", marginTop: "20px", textAlign: "center" }}>
                {error}
              </p>
            )}

            {/* RESULT */}
            {result && result.valid && (
              <div
                style={{
                  marginTop: "25px",
                  padding: "20px",
                  border: "1px solid #28a745",
                  borderRadius: "8px",
                  background: "#f8fff9",
                }}
              >
                <h3 style={{ color: "#28a745" }}>Certificate Verified ✅</h3>
                <p><b>Name:</b> {result.candidateName}</p>
                <p><b>Course:</b> {result.courseName}</p>
                <p><b>Duration:</b> {result.duration}</p>
                <p>
                  <b>Period:</b>{" "}
                  {new Date(result.startDate).toDateString()} –{" "}
                  {new Date(result.endDate).toDateString()}
                </p>
                <p><b>Skills:</b> {result.skillsLearned || "N/A"}</p>
                <p><b>Projects:</b> {result.projectsCompleted || "N/A"}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Verify;

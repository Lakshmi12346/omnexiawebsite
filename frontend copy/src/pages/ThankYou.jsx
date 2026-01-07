import React from "react";
import { useLocation, Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

const ThankYou = () => {
  const location = useLocation();
  const { unique_id, email } = location.state || {
    unique_id: "UNKNOWN",
    email: "your email",
  };

  return (
    <section className="hero">
      <div className="container">
        <div
          className="success-card"
          style={{
            background: "rgba(255, 255, 255, 0.3)",
            padding: "60px",
            borderRadius: "20px",
            border: "1px solid rgba(255, 255, 255, 0.5)",
            textAlign: "center",
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          <div
            style={{ fontSize: "4rem", color: "#4CAF50", marginBottom: "30px" }}
          >
            <FaCheckCircle />
          </div>
          <h1>Application Submitted!</h1>
          <p>
            Thank you for applying to Omnexia Technology. We have received your
            application and will review it shortly.
          </p>

          <div
            className="unique-id"
            style={{
              background: "rgba(255, 255, 255, 0.2)",
              padding: "30px",
              borderRadius: "15px",
              margin: "40px 0",
              border: "1px solid rgba(255, 255, 255, 0.5)",
            }}
          >
            <h2 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>
              {unique_id}
            </h2>
            <p>Your Unique Application ID</p>
          </div>

          <div
            style={{
              background: "rgba(255, 255, 255, 0.1)",
              padding: "30px",
              borderRadius: "15px",
              margin: "30px 0",
              border: "1px solid rgba(255, 255, 255, 0.5)",
            }}
          >
            <h3>What's Next?</h3>
            <p>
              We have sent a confirmation email to <strong>{email}</strong>
            </p>
            <p>
              Keep your Unique ID safe to check your application status and for
              future reference.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              gap: "15px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link to="/status" className="btn">
              Check Application Status
            </Link>
            <Link to="/verify" className="btn">
              Verify Certificate
            </Link>
            <Link to="/" className="btn">
              Back to Careers
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThankYou;

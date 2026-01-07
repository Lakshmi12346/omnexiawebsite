import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div style={{ padding: "100px 0", textAlign: "center" }}>
      <div className="container">
        <div
          style={{
            background: "white",
            maxWidth: "360px",
            margin: "0 auto",
            padding: "32px 24px 16px",
            borderRadius: "3px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)",
          }}
        >
          <h2
            style={{
              color: "#ffa100",
              fontWeight: "bold",
              fontSize: "16px",
              margin: "0 0 8px",
            }}
          >
            404
          </h2>
          <h1
            style={{
              fontSize: "22px",
              fontWeight: "300",
              color: "rgba(0,0,0,0.6)",
              margin: "0 0 16px",
            }}
          >
            Page Not Found
          </h1>
          <p
            style={{
              lineHeight: "140%",
              margin: "16px 0 24px",
              fontSize: "14px",
              color: "rgba(0,0,0,0.87)",
            }}
          >
            The specified file was not found on this website. Please check the
            URL for mistakes and try again.
          </p>
          <Link
            to="/"
            style={{
              display: "block",
              textAlign: "center",
              background: "#039be5",
              textTransform: "uppercase",
              textDecoration: "none",
              color: "white",
              padding: "16px",
              borderRadius: "4px",
            }}
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;

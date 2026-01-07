import { useState } from "react";
import api from "../services/api";

export default function Certificate() {
  const [applicationId, setApplicationId] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleDownload = async () => {
    setError("");

    try {
      const res = await api.post(
        "/certificate/download",
        { applicationId, email },
        { responseType: "blob" }
      );

      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `${applicationId}.pdf`;
      a.click();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError("Invalid details or certificate already downloaded");
    }
  };

  return (
    <div style={{ padding: 30, maxWidth: 400 }}>
      <h2>Download Certificate</h2>

      <input
        placeholder="Application ID"
        value={applicationId}
        onChange={(e) => setApplicationId(e.target.value)}
      />

      <input
        placeholder="Registered Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={handleDownload}>Download</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

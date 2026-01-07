import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function AdminCertificateUpload() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    certificateId: "",
    candidateName: "",
    email: "",
  });

  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Select certificate file");
      return;
    }

    const fd = new FormData();
    fd.append("certificate", file); // ⚠️ MUST MATCH multer
    fd.append("certificateId", form.certificateId);
    fd.append("candidateName", form.candidateName);
    fd.append("email", form.email);

    try {
      await api.post("/certificate/upload", fd);
      setMsg("Upload successful");

      setTimeout(() => {
        navigate("/admin/certificate");
      }, 800);
    } catch (err) {
      console.error(err);
      setMsg("Upload failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Upload Certificate (Admin)</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Certificate ID"
          required
          value={form.certificateId}
          onChange={(e) =>
            setForm({ ...form, certificateId: e.target.value })
          }
        />
        <br />

        <input
          placeholder="Candidate Name"
          required
          value={form.candidateName}
          onChange={(e) =>
            setForm({ ...form, candidateName: e.target.value })
          }
        />
        <br />

        <input
          placeholder="Email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <br />

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />
        <br /><br />

        <button type="submit">Upload Certificate</button>
      </form>

      {msg && <p>{msg}</p>}
    </div>
  );
}

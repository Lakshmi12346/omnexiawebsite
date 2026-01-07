import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function AdminCertificateList() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadCertificates();
  }, []);

  const loadCertificates = async () => {
    try {
      const res = await api.get("/certificate");
      setData(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Certificate</h2>

      <button
        onClick={() => navigate("/admin/certificate/upload")}
        style={{ marginBottom: 12 }}
      >
        Upload Certificate
      </button>

      {!data.length && <p>No certificates found</p>}

      {!!data.length && (
        <table border="1" cellPadding="6" width="100%">
          <thead>
            <tr>
              <th>Certificate ID</th>
              <th>Candidate Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Duration</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Downloaded</th>
              <th>Downloaded At</th>
              <th>Application ID</th>
            </tr>
          </thead>
          <tbody>
            {data.map((c) => (
              <tr key={c.id}>
                <td>{c.certificateId}</td>
                <td>{c.candidateName}</td>
                <td>{c.email}</td>
                <td>{c.courseName}</td>
                <td>{c.duration}</td>
                <td>{new Date(c.startDate).toLocaleDateString()}</td>
                <td>{new Date(c.endDate).toLocaleDateString()}</td>
                <td>{c.downloaded ? "true" : "false"}</td>
                <td>
                  {c.downloadedAt
                    ? new Date(c.downloadedAt).toLocaleString()
                    : "null"}
                </td>
                <td>{c.applicationId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

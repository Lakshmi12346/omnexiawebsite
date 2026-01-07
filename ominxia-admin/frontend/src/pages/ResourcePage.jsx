import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

/**
 * Models that should be READ-ONLY in admin
 * (data comes from public forms, not admin)
 */
const READ_ONLY_MODELS = ["contactsubmission"];
const BLOCKED_MODELS = ["certificate"];

export default function ResourcePage() {
  const { model } = useParams();

  const [rows, setRows] = useState([]);
  const [columns, setColumns] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({});
  const [editingRow, setEditingRow] = useState(null);

  const isReadOnly = READ_ONLY_MODELS.includes(model);

  useEffect(() => {
    if (BLOCKED_MODELS.includes(model)) {
      navigate("/admin/certificate");
      return;
    }
    fetchData();
  }, [model]);

  const fetchData = async () => {
    try {
      const res = await api.get(`/models/${model}`);
      const data = Array.isArray(res.data) ? res.data : [];
      setRows(data);
      setColumns(data.length ? Object.keys(data[0]) : []);
    } catch (err) {
      console.error(err);
      setRows([]);
      setColumns([]);
    }
  };

  // CREATE or UPDATE
  const handleSave = async () => {
    try {
      if (editingRow) {
        await api.put(`/models/${model}/${editingRow._id}`, formData);
      } else {
        await api.post(`/models/${model}`, formData);
      }

      setShowModal(false);
      setFormData({});
      setEditingRow(null);
      fetchData();
    } catch (err) {
      alert("Save failed");
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!confirm("Delete this record?")) return;

    try {
      await api.delete(`/models/${model}/${id}`);
      fetchData();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const openCreate = () => {
    setFormData({});
    setEditingRow(null);
    setShowModal(true);
  };

  const openEdit = (row) => {
    setFormData(row);
    setEditingRow(row);
    setShowModal(true);
  };

  const editableColumns = columns.filter(
    (c) => !["_id", "__v", "createdAt", "updatedAt"].includes(c)
  );



  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ textTransform: "capitalize" }}>{model}</h2>

      {!isReadOnly && (
        <button onClick={openCreate} style={{ marginBottom: 10 }}>
          Add record
        </button>
      )}

      {!rows.length && <p>No records found</p>}

      {!!rows.length && (
        <table border="1" cellPadding="6" width="100%">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col}>{col}</th>
              ))}
              {!isReadOnly && <th>Actions</th>}
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row._id}>
                {columns.map((col) => (
                  <td key={col}>{String(row[col])}</td>
                ))}
                {!isReadOnly && (
                  <td>
                    <button onClick={() => openEdit(row)}>Edit</button>
                    <button
                      onClick={() => handleDelete(row._id)}
                      style={{ marginLeft: 6 }}
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showModal && (
        <div style={overlay}>
          <div style={modal}>
            <h3>{editingRow ? "Edit" : "Add"} {model}</h3>

            {editableColumns.map((col) => (
              <div key={col} style={{ marginBottom: 8 }}>
                <label>{col}</label>
                <input
                  value={formData[col] || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, [col]: e.target.value })
                  }
                />
              </div>
            ))}

            <button onClick={handleSave}>
              {editingRow ? "Update" : "Create"}
            </button>
            <button
              onClick={() => setShowModal(false)}
              style={{ marginLeft: 6 }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.3)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const modal = {
  background: "#fff",
  padding: 20,
  width: 400,
};

import { useState } from "react";
import api from "../api/index.js";
import { motion } from "framer-motion";

const UploadForm = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleChange = e => {
    setFile(e.target.files[0]);
    setResult(null);
    setError("");
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!file) {
      setError("Please select a file");
      return;
    }
    const formData = new FormData();
    formData.append("resume", file);
    setLoading(true);
    try {
      const { data } = await api.post("/resume", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.error || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto" }}>
      <form onSubmit={handleSubmit}>
        <input type="file" accept=".pdf,.docx" onChange={handleChange} />
        <button type="submit" disabled={loading} style={{ marginLeft: "0.5rem" }}>
          {loading ? "Uploading..." : "Upload"}
        </button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ marginTop: "1rem", background: "var(--color-bg-light)", padding: "1rem", borderRadius: "0.4rem" }}
        >
          <h3>Match Result</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </motion.div>
      )}
    </div>
  );
};

export default UploadForm;

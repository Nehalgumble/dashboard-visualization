import React, { useState } from "react";
import "./Dashboard.css";

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      // 👉 Replace this with your FastAPI endpoint later
      const response = await fetch("http://localhost:8000/upload", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setMessage("File uploaded successfully!");
      } else {
        setMessage("Upload failed. Try again.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Error uploading file.");
    }
  };

  return (
    <div className="upload-container">
      <h4>Upload Data File (CSV or Excel)</h4>
      <input type="file" accept=".csv,.xlsx,.xls" onChange={handleFileChange} />
      <button className="btn upload-btn" onClick={handleUpload}>
        Upload
      </button>
      {message && <p className="upload-msg">{message}</p>}
    </div>
  );
};

export default FileUpload;

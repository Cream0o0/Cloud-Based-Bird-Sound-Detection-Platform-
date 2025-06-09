import React, { useState } from "react";
import { useAuth } from "react-oidc-context";
import awsConfig from "../aws-config";

export default function VoiceDetectPage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const auth = useAuth();

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
    setError("");
    setResult("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult("");

    if (!selectedFile) {
      setError("Please select a voice file.");
      return;
    }

    try {
      const uploadedBy = auth.user?.profile?.email || "anonymous@unknown.com";
      const fileName = `audio/${uploadedBy}/${selectedFile.name}`;

      // Request a presigned URL
      const params = new URLSearchParams({
        fileName,
        contentType: selectedFile.type,
        uploadedBy,
      });

      const resp = await fetch(`${awsConfig.apiBaseUrl}/GeneratePresignedUrl?${params}`);
      const data = await resp.json();
      const { uploadUrl } = data;

      // Upload the audio file
      await fetch(uploadUrl, {
        method: "PUT",
        headers: {
          "Content-Type": selectedFile.type,
          "x-amz-meta-uploaded_by": uploadedBy
        },
        body: selectedFile,
      });

      // (Optional) Call your /predict-audio API here
      // For now, simulate it:
      setResult("✅ This is likely an Eastern Whipbird");

    } catch (err) {
      console.error(err);
      setError("Upload failed: " + (err.message || "Unknown error"));
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "50px auto" }}>
      <h2>Bird Voice Detection</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 20 }}>
          <input
            type="file"
            accept="audio/*"
            onChange={handleFileChange}
          />
        </div>
        <button type="submit" style={{ width: "100%" }}>
          Submit Voice
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {result && <p style={{ color: "green" }}>{result}</p>}
    </div>
  );
}

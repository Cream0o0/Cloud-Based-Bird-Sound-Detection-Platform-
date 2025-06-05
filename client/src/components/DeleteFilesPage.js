// client/src/components/DeleteFilesPage.js

// import React from "react";

// export default function DeleteFilesPage() {
//   return (
//     <div style={{ textAlign: "center", marginTop: "40px" }}>
//       <h2>Delete Files Page (stub)</h2>
//     </div>
//   );
// }


// client/src/components/DeleteFilesPage.js

import React, { useState } from "react";
import { deleteFiles } from "../utils/api";

export default function DeleteFilesPage() {
  const [urlsText, setUrlsText] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const urlsArray = urlsText
      .split(",")
      .map((u) => u.trim())
      .filter((u) => u !== "");

    if (!urlsArray.length) {
      setError("Enter at least one URL (comma‐separated).");
      return;
    }

    try {
      await deleteFiles(urlsArray);
      setMessage(`Successfully deleted ${urlsArray.length} file(s)!`);
      setUrlsText("");
    } catch (err) {
      setError(err.message || "Failed to delete files.");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "50px auto" }}>
      <h2>Delete Files</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 15 }}>
          <label>Image URLs (comma‐separated):</label>
          <textarea
            rows={3}
            value={urlsText}
            onChange={(e) => setUrlsText(e.target.value)}
            placeholder="https://... , https://..."
            style={{ width: "100%", marginTop: 5 }}
            required
          />
        </div>

        <button type="submit" style={{ width: "100%" }}>
          Delete
        </button>
      </form>
    </div>
  );
}

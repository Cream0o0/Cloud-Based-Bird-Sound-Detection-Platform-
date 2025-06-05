// client/src/components/SearchPage.js

// import React from "react";

// export default function SearchPage() {
//   return (
//     <div style={{ textAlign: "center", marginTop: "40px" }}>
//       <h2>Search Page (stub)</h2>
//     </div>
//   );
// }

// client/src/components/SearchPage.js

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchByTag } from "../utils/api";

export default function SearchPage() {
  const [tag1, setTag1] = useState("");
  const [count1, setCount1] = useState(5);
  const [tag2, setTag2] = useState("");
  const [count2, setCount2] = useState(0);
  const [results, setResults] = useState([]); // Expect an array of thumbnail URLs
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setResults([]);

    try {
      const data = await searchByTag(tag1, count1, tag2 || null, count2 || null);
      // If your stub returns an array, assign directly:
      setResults(data || []);
    } catch (err) {
      setError(err.message || "Search failed");
    } finally {
      setLoading(false);
    }
  };

  const handleThumbnailClick = (thumbnailURL) => {
    // Navigate to /fullimage, passing the thumbnailURL as a query parameter
    navigate(`/fullimage?thumbnailURL=${encodeURIComponent(thumbnailURL)}`);
  };

  return (
    <div style={{ maxWidth: 700, margin: "50px auto" }}>
      <h2>Search Images by Tag</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <div style={{ marginBottom: 10 }}>
          <label>Tag 1:</label>
          <input
            type="text"
            value={tag1}
            onChange={(e) => setTag1(e.target.value)}
            required
            style={{ marginLeft: 10 }}
          />
          &nbsp;&nbsp;
          <label>Count:</label>
          <input
            type="number"
            value={count1}
            onChange={(e) => setCount1(Number(e.target.value))}
            min={1}
            style={{ width: 60, marginLeft: 5 }}
          />
        </div>

        <div style={{ marginBottom: 20 }}>
          <label>Tag 2 (optional):</label>
          <input
            type="text"
            value={tag2}
            onChange={(e) => setTag2(e.target.value)}
            style={{ marginLeft: 10 }}
          />
          &nbsp;&nbsp;
          <label>Count:</label>
          <input
            type="number"
            value={count2}
            onChange={(e) => setCount2(Number(e.target.value))}
            min={0}
            style={{ width: 60, marginLeft: 5 }}
          />
        </div>

        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading results…</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          marginTop: 20,
        }}
      >
        {results.length === 0 && !loading && <p>No results found.</p>}
        {results.map((thumbnailURL, idx) => (
          <div
            key={idx}
            onClick={() => handleThumbnailClick(thumbnailURL)}
            style={{
              cursor: "pointer",
              border: "1px solid #ccc",
              padding: 5,
            }}
          >
            <img
              src={thumbnailURL}
              alt={`thumb-${idx}`}
              style={{ width: 150, height: 150, objectFit: "cover" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}


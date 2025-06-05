// client/src/components/FullImagePage.js

// import React from "react";

// export default function FullImagePage() {
//   return (
//     <div style={{ textAlign: "center", marginTop: "40px" }}>
//       <h2>Full Image Page (stub)</h2>
//     </div>
//   );
// }

// client/src/components/FullImagePage.js

import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { lookupFull } from "../utils/api";

export default function FullImagePage() {
  const [fullUrl, setFullUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const location = useLocation();

  // Helper to parse query parameters
  function getQueryParam(paramName) {
    const params = new URLSearchParams(location.search);
    return params.get(paramName);
  }

  useEffect(() => {
    const thumbnailURL = getQueryParam("thumbnailURL");
    if (!thumbnailURL) {
      setError("No thumbnailURL provided in query.");
      setLoading(false);
      return;
    }

    // Fetch the full-size image URL
    lookupFull(thumbnailURL)
      .then((data) => {
        // Assuming the stub returns { fullUrl: thumbnailURL }
        setFullUrl(data.fullUrl || thumbnailURL);
      })
      .catch((err) => {
        setError(err.message || "Failed to load full image.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [location.search]);

  return (
    <div style={{ maxWidth: 800, margin: "50px auto", textAlign: "center" }}>
      <h2>Full-Size Image</h2>

      {loading && <p>Loading image…</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {fullUrl && (
        <img
          src={fullUrl}
          alt="full-size"
          style={{ maxWidth: "100%", maxHeight: "600px" }}
        />
      )}
    </div>
  );
}


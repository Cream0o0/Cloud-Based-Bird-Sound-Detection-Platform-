// client/src/components/SubscribePage.js

// import React from "react";

// export default function SubscribePage() {
//   return (
//     <div style={{ textAlign: "center", marginTop: "40px" }}>
//       <h2>Subscribe Page (stub)</h2>
//     </div>
//   );
// }

// client/src/components/SubscribePage.js

import React, { useState } from "react";
import { subscribeTag } from "../utils/api";

export default function SubscribePage() {
  const [species, setSpecies] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!species.trim()) {
      setError("Enter a species name (e.g. eagle).");
      return;
    }

    try {
      await subscribeTag(species);
      setMessage(`Subscribed to updates for "${species}"!`);
      setSpecies("");
    } catch (err) {
      setError(err.message || "Subscription failed.");
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "50px auto" }}>
      <h2>Subscribe to a Species Tag</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 15 }}>
          <label>Species Name:</label>
          <input
            type="text"
            value={species}
            onChange={(e) => setSpecies(e.target.value)}
            placeholder="e.g. eagle"
            style={{ marginLeft: 10, width: "70%" }}
            required
          />
        </div>

        <button type="submit" style={{ width: "100%" }}>
          Subscribe
        </button>
      </form>
    </div>
  );
}

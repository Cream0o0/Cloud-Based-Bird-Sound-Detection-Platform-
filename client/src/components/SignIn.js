// client/src/components/SignIn.js

// import React from "react";

// export default function SignIn() {
//   return (
//     <div style={{ textAlign: "center", marginTop: "40px" }}>
//       <h2>Sign In Page (stub)</h2>
//     </div>
//   );
// }


// client/src/components/SignIn.js

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signIn } from "../utils/auth";

export default function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await signIn(username, password);
      // On success, redirect to Home
      navigate("/");
    } catch (err) {
      setError(err.message || "Sign-in failed");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2>Sign In</h2>
      {error && (
        <div style={{ color: "red", marginBottom: 10 }}>{error}</div>
      )}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 10 }}>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{ width: "100%" }}
          />
        </div>
        <div style={{ marginBottom: 20 }}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: "100%" }}
          />
        </div>
        <button type="submit" style={{ width: "100%" }}>
          Sign In
        </button>
      </form>
    </div>
  );
}

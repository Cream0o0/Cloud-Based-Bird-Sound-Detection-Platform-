// // components/LandingPage.js

// import React from "react";
// import { useAuth } from "react-oidc-context";

// export default function LandingPage() {
//   const auth = useAuth();

//   const handleStart = () => {
//     auth.signinRedirect(); // Redirect to Cognito Hosted UI
//   };

//   return (
//     <div style={{ maxWidth: 600, margin: "100px auto", textAlign: "center" }}>
//       <h1>🐦 Welcome to BirdTag</h1>
//       <p>Click below to get started:</p>
//       <button onClick={handleStart} style={{
//         padding: "12px 24px",
//         fontSize: "18px",
//         borderRadius: "6px",
//         backgroundColor: "#3498db",
//         color: "white",
//         border: "none",
//         cursor: "pointer"
//       }}>
//         Start
//       </button>
//     </div>
//   );
// }

import React, { useEffect } from "react";
import { useAuth } from "react-oidc-context";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const auth = useAuth();
  const navigate = useNavigate();

  // After login, redirect to /home
//   useEffect(() => {
//     if (auth.isAuthenticated) {
//       navigate("/home");
//     }
//   }, [auth.isAuthenticated, navigate]);
useEffect(() => {
    // Only go to /home if they came from login, not auto-silent login
    const hasLoggedIn = sessionStorage.getItem("justLoggedIn") === "true";
  
    if (auth.isAuthenticated && hasLoggedIn) {
      sessionStorage.removeItem("justLoggedIn");
      navigate("/home");
    }
  }, [auth.isAuthenticated, navigate]);


  const handleStart = () => {
    sessionStorage.setItem("justLoggedIn", "true");
    auth.signinRedirect();
  };
  
  

//   const handleStart = () => {
//     auth.signinRedirect();
//   };

  return (
    <div style={{ maxWidth: 600, margin: "100px auto", textAlign: "center" }}>
      <h1>Welcome to BirdTag</h1>
      <p>Click below to get started:</p>
      <button onClick={handleStart} style={{
        padding: "12px 24px",
        fontSize: "18px",
        borderRadius: "6px",
        backgroundColor: "#3498db",
        color: "white",
        border: "none",
        cursor: "pointer"
      }}>
        Start
      </button>
    </div>
  );
}

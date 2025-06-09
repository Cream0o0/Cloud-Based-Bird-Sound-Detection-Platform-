// client/src/components/Navbar.js

import React from "react";
import { useAuth } from "react-oidc-context";
import { useNavigate } from "react-router-dom";
//import SignIn from "./components/SignIn";

export default function Navbar() {
  const auth = useAuth();
  const navigate = useNavigate();

//   const handleLogout = () => {
//     auth.signoutRedirect(); // Cognito Hosted UI logout
//   };
    function decodeJwt(token) {
        if (!token) return null;
        try {
        const payload = token.split('.')[1];
        return JSON.parse(atob(payload));
        } catch (e) {
        console.error("Invalid token", e);
        return null;
        }
    }

    // const handleLogout = () => {
    //     const idToken = auth.user?.id_token;
    //     const decoded = decodeJwt(idToken);
    //     const clientId = decoded?.aud;
      
    //     if (!clientId) {
    //       console.error("Client ID not found in token");
    //       return;
    //     }
      
    //     const cognitoDomain = "https://ap-southeast-2hqom45lmv.auth.ap-southeast-2.amazoncognito.com";
    //     const logoutUri = `${window.location.origin}/`;
      
    //     auth.removeUser(); // Clear local session
      
    //     // Redirect to Cognito logout page
    //     window.location.href = `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(logoutUri)}`;
    //   };
    const handleLogout = () => {
        const idToken = auth.user?.id_token;
        const decoded = decodeJwt(idToken);
        const clientId = decoded?.aud;
      
        if (!idToken || !clientId) {
          console.error("Missing ID token or client ID");
          return;
        }
      
        const cognitoDomain = "https://ap-southeast-2hqom45lmv.auth.ap-southeast-2.amazoncognito.com";
        const logoutUri = `${window.location.origin}/`;
      
        // Redirect to Cognito logout — include id_token_hint to force logout
        window.location.href =
          `${cognitoDomain}/logout?client_id=${clientId}` +
          `&logout_uri=${encodeURIComponent(logoutUri)}` +
          `&id_token_hint=${idToken}`;
      };
      
      
  
    // const handleLogout = () => {
    //     auth.removeUser();     // Clear local session
    //     navigate("/");         // Go to Landing Page
    // };
  

  return (
    <div style={{
      backgroundColor: "#2c3e50",
      color: "white",
      padding: "15px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    }}>
      <h2 style={{ margin: 0, cursor: "pointer" }} onClick={() => navigate("/")}>
        🐦 BirdTag
      </h2>
      <div>
        {auth.isAuthenticated && (
          <>
            <span style={{ marginRight: 20 }}>Hello, {auth.user?.profile?.email}</span>
            <button onClick={handleLogout} style={{
              padding: "6px 12px",
              backgroundColor: "#e74c3c",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}>
              Sign Out
            </button>
          </>
        )}
      </div>
    </div>
  );
}

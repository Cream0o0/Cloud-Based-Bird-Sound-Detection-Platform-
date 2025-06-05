// client/src/components/AuthWrapper.js

// import React from "react";
// import { Outlet, Navigate } from "react-router-dom";

// export default function AuthWrapper() {
//   // For now, allow everyone through; we will add a real check later
//   const isLoggedIn = true; // TODO: replace with real Cognito session check

//   return isLoggedIn ? <Outlet /> : <Navigate to="/signin" replace />;
// }


// client/src/components/AuthWrapper.js

import React, { useEffect, useState } from "react";
import { Outlet, Navigate } from "react-router-dom";
import { Auth } from "aws-amplify";

export default function AuthWrapper() {
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    Auth.currentSession()
      .then(() => setIsLoggedIn(true))
      .catch(() => setIsLoggedIn(false))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p style={{ textAlign: "center", marginTop: "40px" }}>Loading…</p>;
  }

  return isLoggedIn ? <Outlet /> : <Navigate to="/signin" replace />;
}

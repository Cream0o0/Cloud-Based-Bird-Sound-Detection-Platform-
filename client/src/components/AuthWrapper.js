// client/src/components/AuthWrapper.js

import React from "react";
import { Outlet, Navigate } from "react-router-dom";

export default function AuthWrapper() {
  // For now, allow everyone through; we will add a real check later
  const isLoggedIn = true; // TODO: replace with real Cognito session check

  return isLoggedIn ? <Outlet /> : <Navigate to="/signin" replace />;
}

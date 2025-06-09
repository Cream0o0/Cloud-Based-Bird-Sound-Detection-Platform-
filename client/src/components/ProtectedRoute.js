import { useEffect } from "react";
import { useAuth } from "react-oidc-context";

const ProtectedRoute = ({ children }) => {
  const auth = useAuth();

  useEffect(() => {
    if (!auth.isLoading && !auth.isAuthenticated) {
      auth.signinRedirect(); // 🔁 Redirect to Cognito Hosted UI automatically
    }
  }, [auth]);

  if (auth.isLoading) return <div>Loading...</div>;
  if (auth.error) return <div>Error: {auth.error.message}</div>;

  // While redirecting, render nothing (or a spinner if you like)
  if (!auth.isAuthenticated) return null;

  return children;
};

export default ProtectedRoute;

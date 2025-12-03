import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ProtectedRoute({ children, user }) {
    // useNavigate() is a React hook that returns a function that looks like this: navigate(to, {replace, state}), so it basically navigates to a route and you can
    // use some validation logic to make sure it's working correctly.
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate('/login', { replace: true });
  }, [user, navigate]);

  if (!user) return null; // or a spinner
  return children;
}

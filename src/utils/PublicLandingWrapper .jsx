import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const PublicLandingWrapper = ({ children }) => {
  const navigate = useNavigate();
  const [checkedAuth, setCheckedAuth] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    const isPaid = localStorage.getItem("is_paid") === "true";

    const hasVisited = sessionStorage.getItem("hasVisited");
    if (token && isPaid && !hasVisited) {
      sessionStorage.setItem("hasVisited", "true");
      navigate("/region-selection", { replace: true });
    }

    setCheckedAuth(true);
  }, []);

  if (!checkedAuth) return null;

  return children;
};

export default PublicLandingWrapper;

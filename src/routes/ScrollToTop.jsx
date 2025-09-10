import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const location = useLocation();

  useEffect(() => {
    console.log("Route changed to:", location.pathname);
    setTimeout(() => {
      console.log("Scrolling to top");
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }, 0);
  }, [location]);

  return null;
};

export default ScrollToTop;
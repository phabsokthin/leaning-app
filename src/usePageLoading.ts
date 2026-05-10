import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function usePageLoading() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); // smooth splash delay

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return loading;
}
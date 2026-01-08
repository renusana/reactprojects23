// Project 2: api fetch error boundary

import { useEffect } from "react";
import { useErrorBoundary } from "react-error-boundary";

export default function ApiError() {
  const { showBoundary } = useErrorBoundary();

  useEffect(() => {
    fetch("https://wrong-api-url.com/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("API request failed");
        }
        return res.json();
      })
      .catch((error) => {
        showBoundary(error); // Send error to ErrorBoundary
      });
  }, []);

  return <h3>Loading Users...</h3>;
}

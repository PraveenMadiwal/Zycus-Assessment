import { useEffect } from "react";

export default function usePolling(callback, delay) {
  useEffect(() => {
    if (typeof callback !== "function" || delay == null) {
      return undefined;
    }

    const interval = setInterval(callback, delay);
    return () => clearInterval(interval);
  }, [callback, delay]);
}

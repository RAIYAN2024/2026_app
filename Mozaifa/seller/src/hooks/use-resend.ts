import { useEffect, useRef, useState } from "react";

export function useResend(delaySeconds = 60) {
  const [isResend, setIsResend] = useState(true); // start as true
  const [countdown, setCountdown] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const start = () => {
    if (!isResend) return; // prevent re-click during countdown

    setIsResend(false); // now it's running
    setCountdown(delaySeconds);

    intervalRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          setIsResend(true); // allow resend again
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const reset = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setCountdown(0);
    setIsResend(true);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return { isResend, countdown, start, reset };
}

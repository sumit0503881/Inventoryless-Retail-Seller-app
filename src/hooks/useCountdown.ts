import { useState, useEffect, useRef, useCallback } from "react";

interface CountdownResult {
  seconds: number;
  formatted: string;
  isActive: boolean;
  isExpired: boolean;
  start: () => void;
}

export function useCountdown(initialSeconds: number): CountdownResult {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clear = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (!isActive || seconds <= 0) {
      clear();
      if (seconds <= 0) setIsActive(false);
      return;
    }

    intervalRef.current = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setIsActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return clear;
  }, [isActive, seconds]);

  const start = useCallback(() => {
    clear();
    setSeconds(initialSeconds);
    setIsActive(true);
  }, [initialSeconds]);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const formatted = `${mins}:${secs.toString().padStart(2, "0")}`;

  return {
    seconds,
    formatted,
    isActive,
    isExpired: !isActive && seconds === 0,
    start,
  };
}

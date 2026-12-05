import { useEffect, useState } from "react";

export function useAppealSlaTimer(deadlineEpochMs: number) {
  const calcRemaining = () => Math.max(0, deadlineEpochMs - Date.now());
  const [remainingMs, setRemainingMs] = useState<number>(calcRemaining);

  useEffect(() => {
    const resyncTimer = () => setRemainingMs(calcRemaining());
    resyncTimer();

    const intervalId = window.setInterval(resyncTimer, 200);
    const handleVisibility = () => {
      if (document.visibilityState === "visible") resyncTimer();
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [deadlineEpochMs]);

  return { remainingMs, isExpired: remainingMs === 0 };
}

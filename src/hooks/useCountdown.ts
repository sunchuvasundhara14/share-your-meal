import { useState, useEffect } from "react";

export const useCountdown = (expiryHours: number, createdAt: string) => {
  const [timeLeft, setTimeLeft] = useState("");
  const [isExpired, setIsExpired] = useState(false);
  const [urgency, setUrgency] = useState<"normal" | "warning" | "danger">("normal");

  useEffect(() => {
    const calculate = () => {
      const created = new Date(createdAt).getTime();
      const expiryTime = created + expiryHours * 60 * 60 * 1000;
      const now = Date.now();
      const diff = expiryTime - now;

      if (diff <= 0) {
        setIsExpired(true);
        setTimeLeft("Expired");
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);

      const totalMinutes = diff / (1000 * 60);
      if (totalMinutes < 30) setUrgency("danger");
      else if (totalMinutes < 120) setUrgency("warning");
      else setUrgency("normal");
    };

    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, [expiryHours, createdAt]);

  return { timeLeft, isExpired, urgency };
};

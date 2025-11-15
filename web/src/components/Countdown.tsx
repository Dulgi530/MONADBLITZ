"use client";

import { useEffect, useMemo, useState } from "react";

type CountdownProps = {
  target: string;
  label?: string;
};

const formatDuration = (ms: number) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return [hours, minutes, seconds]
    .map((unit) => unit.toString().padStart(2, "0"))
    .join(":");
};

export const useCountdown = (target: string) => {
  const targetMs = useMemo(() => new Date(target).getTime(), [target]);
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    const update = () => setRemaining(targetMs - Date.now());
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetMs]);

  const formatted = formatDuration(remaining);
  const finished = remaining <= 0;

  return {
    formatted,
    finished,
    remainingMs: remaining,
  };
};

export default function Countdown({ target, label }: CountdownProps) {
  const { formatted, finished } = useCountdown(target);

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <span className="text-xs text-slate-400 uppercase tracking-wide">
          {label}
        </span>
      )}
      <span
        className={`text-lg font-semibold ${
          finished ? "text-rose-500" : "text-emerald-400"
        }`}
      >
        {finished ? "Closed" : formatted}
      </span>
    </div>
  );
}

// Lahqa logo: a letter "L" with a blue gradient inside a navy circle.

import { useId } from "react";

export function Logo({ size = 48 }: { size?: number }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="لحقه Lahqa">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4FC3FF" />
          <stop offset="1" stopColor="#1E6BFF" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="32" fill="#0B1F3A" />
      <path d="M23 15h8v26h14v8H23z" fill={`url(#${id})`} />
    </svg>
  );
}

export function Wordmark() {
  return (
    <div className="flex items-center gap-3">
      <Logo size={44} />
      <div className="leading-tight">
        <div className="text-2xl font-extrabold text-navy">لحقه</div>
        <div className="text-xs font-bold tracking-wide text-blue-500" dir="ltr">
          Tap to Connect
        </div>
      </div>
    </div>
  );
}

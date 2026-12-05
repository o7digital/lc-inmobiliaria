import type { ReactNode } from "react";

const drawings = {
  bed: <><path d="M3 18v3m18-3v3M3 14V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 18h18v-4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4Z" /><path d="M6 12V9h5v3m2 0V9h5v3" /></>,
  bath: <><path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-3Zm2 8-1 2m15-2 1 2M5 12V5a3 3 0 0 1 6 0" /><path d="M9 6h4m-3 3h2" /></>,
  construction: <><path d="m3 10 9-7 9 7M5 9v12h14V9M9 21v-7h6v7" /><path d="M16 3h3v5" /></>,
  land: <><path d="m3 15 9-5 9 5-9 5-9-5Z" /><path d="M3 11V5h6m6 0h6v6M6 5h.01M3 20v1m18-1v1" /></>,
  parking: <><path d="m4 10 2-6h12l2 6M3 10h18v8H3v-8Zm2 8v3m14-3v3M7 14h1m8 0h1" /></>,
  garden: <><path d="M20 3C9 2 3 6 5 13c2 7 14 6 15-10Z" /><path d="M3 21 15 9m-7 7v-6m0 6h6" /></>,
  security: <><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" /><path d="m8 12 3 3 5-6" /></>,
  water: <><path d="M12 3S5 11 5 15a7 7 0 0 0 14 0c0-4-7-12-7-12Z" /><path d="M9 15a3 3 0 0 0 3 3" /></>,
  play: <><path d="M4 21 8 3h8l4 18M7 7h10M7 17h10M9 7v10m6-10v10" /></>,
  laundry: <><rect x="4" y="3" width="16" height="19" rx="2" /><circle cx="12" cy="14" r="5" /><path d="M7 6h1m3 0h6M7 14c3-4 7 4 10 0" /></>,
  storage: <><path d="m12 3 9 5v10l-9 5-9-5V8l9-5Zm-9 5 9 5 9-5m-9 5v10M7 6l10 5" /></>,
  office: <><path d="M4 21h16M6 21V3h12v18M9 7h1m4 0h1M9 11h1m4 0h1M10 21v-5h4v5" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  photos: <><rect x="3" y="5" width="18" height="15" rx="2" /><circle cx="8" cy="10" r="1.5" /><path d="m4 18 5-5 3 3 4-5 5 6" /></>,
  arrow: <path d="M5 19 19 5M5 5h14v14" />,
  phone: <path d="m7 3 3 5-3 3a16 16 0 0 0 6 6l3-3 5 3-1 4C10 23 1 14 3 4l4-1Z" />,
  chat: <><path d="M21 11a9 9 0 0 1-9 9 10 10 0 0 1-4-1l-5 2 1-6a9 9 0 1 1 17-4Z" /><path d="M8 11h.01M12 11h.01M16 11h.01" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  previous: <path d="m15 5-7 7 7 7" />,
  next: <path d="m9 5 7 7-7 7" />,
} satisfies Record<string, ReactNode>;

export type PropertyIconName = keyof typeof drawings;

export function PropertyIcon({ name, className }: { name: PropertyIconName; className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {drawings[name]}
    </svg>
  );
}

    // Dhammaan icons-ka halkan ayay ku jiraan: beddel path-ka, meel walba wuu is beddelayaa
const paths = {
    figma: "M12 3H9a3 3 0 0 0 0 6h3zM12 3h3a3 3 0 0 1 0 6h-3zM12 9H9a3 3 0 0 0 0 6h3zM12 15H9a3 3 0 1 0 3 3zM12 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  cursor: "M5 3l14 8-6 2-3 6z",
  logo: "M3 17 20 4l-5 9-3 1 2-5-8 7zM9 20l5-6",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "M6 6l12 12M18 6 6 18",
  chevron: "m6 9 6 6 6-6",
  check: "M8 12l3 3 5-6M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M5 21a7 7 0 0 1 14 0",
  access: "M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M9 10h.01M15 10h.01M9 15q3 2 6 0",
  device: "M3 4h13v10H3zM16 9h5v11h-6v-6",
  theme: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 3v9l7 5",
  custom: "M4 4h6v6H4zM4 14h6v6H4zM14 14h6v6h-6zM17 3v8M13 7h8",
  speed: "m3 6 8 6-8 6zM13 6l8 6-8 6z",
  rocket: "M5 15c-2 1-2 5-2 5s4 0 5-2M9 15l-1-3c2-6 7-9 12-9 0 5-3 10-9 12z",
  lang: "M3 5h10M8 3v2M11 5c-1 5-4 8-8 10M5 9c2 3 4 5 7 6M13 21l4-10 4 10M14.5 18h5",
  edit: "M11 4H4v16h16v-7M9 15l1-4 9-9 3 3-9 9z",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5",
  moon: "M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z",
  ts: "M3 3h18v18H3zM7 11h5M9.5 11v7M18 11h-3v3h3v4h-3",
  shadcn: "M19 11l-8 8M17 4 5 16",
  wind: "M4 10c2-6 6-5 8-2s5 3 7-1c-2 6-6 5-8 2s-5-3-7 1M2 17c2-5 5-4 7-2s4 2 6-1c-2 5-5 4-7 2s-4-2-6 1",
  react: "M12 11v2M2 12c0-6 20-6 20 0s-20 6-20 0M7 3c5-3 15 15 10 18S2 6 7 3M17 3C12 0 2 18 7 21S22 6 17 3",
};

export default function Icon({ name, className = "size-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
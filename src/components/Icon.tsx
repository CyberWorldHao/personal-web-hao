const paths = {
  upRight: "M5 19 19 5M6 5h13v13",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  back: "M20 12H4m7-7-7 7 7 7",
  down: "M12 4v16m-7-7 7 7 7-7",
  up: "M12 20V4m-7 7 7-7 7 7",
  pin: "M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0ZM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",
  menu: "M3 8h18M3 16h18",
  close: "M5 5l14 14M5 19 19 5",
  plus: "M4 12h16M12 4v16",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
  code: "m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16",
  layers: "m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5",
  bolt: "M14 2 3 14h8l-1 8 11-13h-8Z",
  users: "M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2m10.5-14a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm4-4a4 4 0 0 1 0 8M18 14q4 1 4 5v2",
  dice: "M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM7.5 7.5h.1M12 12h.1m4.4 4.5h.1m-9.1 0h.1m8.9-9h.1",
  chat: "M21 12a9 9 0 0 1-13 8l-6 2 2-6a9 9 0 1 1 17-4ZM8 10h8M8 14h5",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2",
  calendar: "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 11h18",
};

export default function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

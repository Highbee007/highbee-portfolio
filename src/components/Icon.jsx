const paths = {
  arrow: <><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></>,
  external: <><path d="M6 18 18 6"/><path d="M8 6h10v10"/></>,
  down: <><path d="M12 4v15"/><path d="m6 13 6 6 6-6"/></>,
  up: <><path d="M12 20V5"/><path d="m6 11 6-6 6 6"/></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  gamepad: <><path d="M6.2 7h11.6a3.4 3.4 0 0 1 3.3 2.8l1 5.4a2.5 2.5 0 0 1-4.1 2.4L15 15h-6l-3 2.6a2.5 2.5 0 0 1-4.1-2.4l1-5.4A3.4 3.4 0 0 1 6.2 7Z"/><path d="M6 11h4m-2-2v4m7.5-2h.01m3 1.5h.01"/></>,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-14-4 16"/>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></>,
  tools: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/></>,
  pin: <><path d="M19.5 9.5c0 5.5-7.5 11-7.5 11S4.5 15 4.5 9.5a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="9.5" r="2.5"/></>,
  download: <path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
};

export default function Icon({ name, className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const paths: Record<string, React.ReactNode> = {
  search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></>,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
  wallet: <><rect x="3" y="6" width="18" height="14" rx="3" /><path d="M3 10h18M16 15h2" /><path d="M6 6l9-3 2 3" /></>,
  trophy: <><path d="M8 4h8v5a4 4 0 01-8 0V4z" /><path d="M16 5h3a3 3 0 01-3 4M8 5H5a3 3 0 003 4M12 13v4M8 21h8M9 17h6" /></>,
  shield: <><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  heart: <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z" />,
  spark: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" /></>,
  leaf: <><path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15" /><path d="M5 19l7-7" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  cash: <><rect x="2.5" y="6" width="19" height="12" rx="2.5" /><circle cx="12" cy="12" r="2.6" /><path d="M6 9.5v5M18 9.5v5" /></>,
  truck: <><path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7z" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></>,
  camera: <><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></>,
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  chat: <path d="M4 5h16v11H9l-5 4V5z" />,
}

export default function Icon({ name, size = 22, stroke = 1.8 }: { name: string; size?: number; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name] ?? paths.check}
    </svg>
  )
}

export function Star() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z" />
    </svg>
  )
}

/* Top-down car, used on the road in How It Works */
export function CarTop() {
  return (
    <svg viewBox="0 0 120 60" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
      <path d="M118 30c0-4-3-6-3-6l-2-2c4 2 5 5 5 8s-1 6-5 8l2-2s3-2 3-6z" fill="#FFF7C2" opacity="0.9" />
      <rect x="8" y="8" width="104" height="44" rx="18" fill="#00B2D8" />
      <rect x="8" y="8" width="104" height="44" rx="18" fill="url(#carShine)" />
      <path d="M70 13h18c6 0 10 8 10 17s-4 17-10 17H70c3-5 4-11 4-17s-1-12-4-17z" fill="#060B26" opacity="0.85" />
      <path d="M26 14h20c-2 5-3 10-3 16s1 11 3 16H26c-4-4-5-10-5-16s1-12 5-16z" fill="#060B26" opacity="0.7" />
      <rect x="108" y="12" width="5" height="9" rx="2" fill="#FFFBE0" />
      <rect x="108" y="39" width="5" height="9" rx="2" fill="#FFFBE0" />
      <rect x="7" y="13" width="4" height="8" rx="2" fill="#FF4D5E" />
      <rect x="7" y="39" width="4" height="8" rx="2" fill="#FF4D5E" />
      <defs>
        <linearGradient id="carShine" x1="0" y1="0" x2="0" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.25" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function StampBird({ size = 1 }: { size?: number }) {
  return (
    <svg viewBox="0 0 90 108" width={90 * size} height={108 * size} style={{ display: 'block' }}>
      <rect x="0" y="0" width="90" height="108" fill="#f3e8d0" />
      <rect x="4" y="4" width="82" height="100" fill="#b8c8d8" />
      <rect x="6" y="6" width="78" height="96" fill="#d0e0e8" />
      <rect x="10" y="10" width="70" height="88" fill="none" stroke="#1a3a5a" strokeWidth="0.8" />
      <g transform="translate(45 54)" stroke="#1a3a5a" strokeWidth="1" fill="none" strokeLinecap="round">
        <ellipse cx="0" cy="0" rx="16" ry="10" fill="#4a6a8a" />
        <path d="M -6 -4 Q 0 -12 8 -6 Q 4 2 -4 0 Z" fill="#6a8aaa" stroke="#1a3a5a" />
        <circle cx="-12" cy="-4" r="6" fill="#4a6a8a" />
        <path d="M -18 -4 L -24 -3 L -18 -1 Z" fill="#e8a040" stroke="#1a3a5a" />
        <circle cx="-13" cy="-5" r="1" fill="#f3e8d0" />
        <circle cx="-13" cy="-5" r="0.4" fill="#1a3a5a" />
        <path d="M 14 0 L 22 -4 M 14 0 L 24 0 M 14 0 L 22 4" strokeWidth="1.2" />
        <path d="M -26 10 L 20 10" strokeWidth="1.5" />
        <path d="M -10 10 L -8 14" strokeWidth="0.8" />
        <path d="M 6 10 L 8 14" strokeWidth="0.8" />
      </g>
      <text x="14" y="96" fontFamily="monospace" fontSize="7" fontWeight="700" fill="#1a3a5a">{'AVIAN\u00B7MAIL'}</text>
      <text x="68" y="26" fontFamily="monospace" fontSize="14" fontWeight="700" fill="#1a3a5a" textAnchor="end">10</text>
    </svg>
  );
}

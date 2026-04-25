export default function StampFlower({ size = 1 }: { size?: number }) {
  return (
    <svg viewBox="0 0 90 108" width={90 * size} height={108 * size} style={{ display: 'block' }}>
      <rect x="0" y="0" width="90" height="108" fill="#f3e8d0" />
      <rect x="4" y="4" width="82" height="100" fill="#d8b8d0" />
      <rect x="6" y="6" width="78" height="96" fill="#e8c8e0" />
      <rect x="10" y="10" width="70" height="88" fill="none" stroke="#5a2050" strokeWidth="0.8" />
      <g transform="translate(45 54)" stroke="#5a2050" strokeWidth="1" strokeLinecap="round">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse key={deg} cx="0" cy="-14" rx="6" ry="10" fill="#f0a0c0" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="5" fill="#f0c040" />
        <path d="M 0 5 Q 2 14 0 22" fill="none" strokeWidth="1.5" />
        <path d="M 0 12 Q -8 12 -12 18" fill="#8aa868" strokeWidth="1" />
        <path d="M 0 18 Q 8 18 12 22" fill="#8aa868" strokeWidth="1" />
      </g>
      <text x="14" y="96" fontFamily="monospace" fontSize="7" fontWeight="700" fill="#5a2050">BOTANICAL</text>
      <text x="68" y="26" fontFamily="monospace" fontSize="14" fontWeight="700" fill="#5a2050" textAnchor="end">30</text>
    </svg>
  );
}

export default function StampMountain({ size = 1 }: { size?: number }) {
  return (
    <svg viewBox="0 0 90 108" width={90 * size} height={108 * size} style={{ display: 'block' }}>
      <rect x="0" y="0" width="90" height="108" fill="#f3e8d0" />
      <rect x="4" y="4" width="82" height="100" fill="#c8d8b8" />
      <rect x="6" y="6" width="78" height="96" fill="#d8e8c8" />
      <rect x="10" y="10" width="70" height="88" fill="none" stroke="#2d4a2d" strokeWidth="0.8" />
      <g transform="translate(10 30)">
        <path d="M 0 50 L 20 15 L 35 40 L 50 10 L 70 50 Z" fill="#6b8a5a" stroke="#2d4a2d" strokeWidth="1" />
        <path d="M 20 15 L 25 22 L 16 30 Z" fill="#a8c895" />
        <path d="M 50 10 L 58 22 L 46 30 Z" fill="#a8c895" />
        <circle cx="55" cy="14" r="6" fill="#f0c040" stroke="#2d4a2d" strokeWidth="0.8" />
        <path d="M 8 10 Q 11 7 14 10 Q 17 7 20 10" fill="none" stroke="#2d4a2d" strokeWidth="0.8" />
        <path d="M 25 18 Q 27 16 29 18" fill="none" stroke="#2d4a2d" strokeWidth="0.8" />
      </g>
      <text x="14" y="96" fontFamily="monospace" fontSize="7" fontWeight="700" fill="#2d4a2d">HIGHLANDS</text>
      <text x="68" y="26" fontFamily="monospace" fontSize="14" fontWeight="700" fill="#2d4a2d" textAnchor="end">25</text>
    </svg>
  );
}

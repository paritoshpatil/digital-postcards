export default function StampLighthouse({ size = 1 }: { size?: number }) {
  return (
    <svg viewBox="0 0 90 108" width={90 * size} height={108 * size} style={{ display: 'block' }}>
      <rect x="0" y="0" width="90" height="108" fill="#f3e8d0" />
      <rect x="4" y="4" width="82" height="100" fill="#e8c8c0" />
      <rect x="6" y="6" width="78" height="96" fill="#f0d8d0" />
      <rect x="10" y="10" width="70" height="88" fill="none" stroke="#6a2030" strokeWidth="0.8" />
      <g transform="translate(45 56)" stroke="#6a2030" strokeWidth="1" fill="none" strokeLinecap="round">
        <path d="M -8 24 L -8 -8 L 8 -8 L 8 24 Z" fill="#f3e8d0" />
        <path d="M -8 2 L 8 2" />
        <path d="M -8 14 L 8 14" />
        <path d="M -10 -8 L 10 -8 L 10 -12 L -10 -12 Z" fill="#6a2030" />
        <path d="M -6 -12 L -6 -22 L 6 -22 L 6 -12 Z" fill="#f3e8d0" />
        <path d="M -6 -22 L 0 -28 L 6 -22 Z" fill="#6a2030" />
        <path d="M -6 -17 L -20 -24" opacity="0.6" />
        <path d="M -6 -17 L -22 -14" opacity="0.6" />
        <path d="M 6 -17 L 20 -24" opacity="0.6" />
        <path d="M 6 -17 L 22 -14" opacity="0.6" />
        <path d="M -28 26 Q -22 22 -16 26 T -4 26 T 8 26 T 20 26 T 28 26" />
        <path d="M -28 30 Q -22 26 -16 30 T -4 30 T 8 30 T 20 30 T 28 30" />
      </g>
      <text x="14" y="96" fontFamily="monospace" fontSize="7" fontWeight="700" fill="#6a2030">COASTAL</text>
      <text x="68" y="26" fontFamily="monospace" fontSize="14" fontWeight="700" fill="#6a2030" textAnchor="end">20</text>
    </svg>
  );
}

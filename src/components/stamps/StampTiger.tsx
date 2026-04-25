export default function StampTiger({ size = 1 }: { size?: number }) {
  return (
    <svg viewBox="0 0 90 108" width={90 * size} height={108 * size} style={{ display: 'block' }}>
      <rect x="0" y="0" width="90" height="108" fill="#f3e8d0" />
      <rect x="4" y="4" width="82" height="100" fill="#d8b874" />
      <rect x="6" y="6" width="78" height="96" fill="#e8c878" />
      <rect x="10" y="10" width="70" height="88" fill="none" stroke="#5a3020" strokeWidth="0.8" />
      <g transform="translate(45 46)" stroke="#4a2010" strokeWidth="0.9" strokeLinecap="round" fill="none">
        <circle r="18" fill="#e89848" stroke="#4a2010" strokeWidth="1.2" />
        <path d="M -14 -8 L -10 -12" />
        <path d="M -12 0 L -8 -2" />
        <path d="M -14 8 L -10 10" />
        <path d="M 14 -8 L 10 -12" />
        <path d="M 12 0 L 8 -2" />
        <path d="M 14 8 L 10 10" />
        <path d="M 0 -16 L 0 -12" />
        <path d="M -4 -14 L -3 -11" />
        <path d="M 4 -14 L 3 -11" />
        <path d="M -12 -14 L -15 -20 L -8 -16 Z" fill="#e89848" stroke="#4a2010" strokeWidth="1.2" />
        <path d="M 12 -14 L 15 -20 L 8 -16 Z" fill="#e89848" stroke="#4a2010" strokeWidth="1.2" />
        <circle cx="-6" cy="-2" r="1.6" fill="#4a2010" />
        <circle cx="6" cy="-2" r="1.6" fill="#4a2010" />
        <path d="M -2 4 L 2 4 L 0 7 Z" fill="#4a2010" />
        <path d="M -3 7 L -10 9" />
        <path d="M -3 8 L -10 11" />
        <path d="M 3 7 L 10 9" />
        <path d="M 3 8 L 10 11" />
      </g>
      <text x="14" y="90" fontFamily="monospace" fontSize="8" fontWeight="700" fill="#4a2010">POSTAL</text>
      <text x="68" y="26" fontFamily="monospace" fontSize="14" fontWeight="700" fill="#4a2010" textAnchor="end">15</text>
      <text x="65" y="92" fontFamily="monospace" fontSize="7" fill="#4a2010">INR</text>
    </svg>
  );
}

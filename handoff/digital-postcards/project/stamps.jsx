// Stamp designs — original illustrations, sized ~90x108
const { useState } = React;

function StampTiger({ size = 1 }) {
  return (
    <svg viewBox="0 0 90 108" width={90 * size} height={108 * size} style={{ display: 'block' }}>
      <defs>
        <pattern id="tigerPerf" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="2.5" fill="#f3e8d0" />
        </pattern>
      </defs>
      {/* perforated border */}
      <rect x="0" y="0" width="90" height="108" fill="#f3e8d0" />
      <rect x="4" y="4" width="82" height="100" fill="#d8b874" />
      <rect x="6" y="6" width="78" height="96" fill="#e8c878" />
      {/* inner frame */}
      <rect x="10" y="10" width="70" height="88" fill="none" stroke="#5a3020" strokeWidth="0.8" />
      {/* tiger illustration — abstract */}
      <g transform="translate(45 46)" stroke="#4a2010" strokeWidth="0.9" strokeLinecap="round" fill="none">
        {/* face circle */}
        <circle r="18" fill="#e89848" stroke="#4a2010" strokeWidth="1.2" />
        {/* stripes */}
        <path d="M -14 -8 L -10 -12" />
        <path d="M -12 0 L -8 -2" />
        <path d="M -14 8 L -10 10" />
        <path d="M 14 -8 L 10 -12" />
        <path d="M 12 0 L 8 -2" />
        <path d="M 14 8 L 10 10" />
        <path d="M 0 -16 L 0 -12" />
        <path d="M -4 -14 L -3 -11" />
        <path d="M 4 -14 L 3 -11" />
        {/* ears */}
        <path d="M -12 -14 L -15 -20 L -8 -16 Z" fill="#e89848" stroke="#4a2010" strokeWidth="1.2"/>
        <path d="M 12 -14 L 15 -20 L 8 -16 Z" fill="#e89848" stroke="#4a2010" strokeWidth="1.2"/>
        {/* eyes */}
        <circle cx="-6" cy="-2" r="1.6" fill="#4a2010" />
        <circle cx="6" cy="-2" r="1.6" fill="#4a2010" />
        {/* nose */}
        <path d="M -2 4 L 2 4 L 0 7 Z" fill="#4a2010" />
        {/* whiskers */}
        <path d="M -3 7 L -10 9" />
        <path d="M -3 8 L -10 11" />
        <path d="M 3 7 L 10 9" />
        <path d="M 3 8 L 10 11" />
      </g>
      <text x="14" y="90" fontFamily="Space Mono, monospace" fontSize="8" fontWeight="700" fill="#4a2010">POSTAL</text>
      <text x="68" y="26" fontFamily="Space Mono, monospace" fontSize="14" fontWeight="700" fill="#4a2010" textAnchor="end">15</text>
      <text x="65" y="92" fontFamily="Space Mono, monospace" fontSize="7" fill="#4a2010">INR</text>
    </svg>
  );
}

function StampMountain({ size = 1 }) {
  return (
    <svg viewBox="0 0 90 108" width={90 * size} height={108 * size} style={{ display: 'block' }}>
      <rect x="0" y="0" width="90" height="108" fill="#f3e8d0" />
      <rect x="4" y="4" width="82" height="100" fill="#c8d8b8" />
      <rect x="6" y="6" width="78" height="96" fill="#d8e8c8" />
      <rect x="10" y="10" width="70" height="88" fill="none" stroke="#2d4a2d" strokeWidth="0.8" />
      {/* mountains */}
      <g transform="translate(10 30)">
        <path d="M 0 50 L 20 15 L 35 40 L 50 10 L 70 50 Z" fill="#6b8a5a" stroke="#2d4a2d" strokeWidth="1"/>
        <path d="M 20 15 L 25 22 L 16 30 Z" fill="#a8c895" />
        <path d="M 50 10 L 58 22 L 46 30 Z" fill="#a8c895" />
        {/* sun */}
        <circle cx="55" cy="14" r="6" fill="#f0c040" stroke="#2d4a2d" strokeWidth="0.8" />
        {/* birds */}
        <path d="M 8 10 Q 11 7 14 10 Q 17 7 20 10" fill="none" stroke="#2d4a2d" strokeWidth="0.8"/>
        <path d="M 25 18 Q 27 16 29 18" fill="none" stroke="#2d4a2d" strokeWidth="0.8"/>
      </g>
      <text x="14" y="96" fontFamily="Space Mono, monospace" fontSize="7" fontWeight="700" fill="#2d4a2d">HIGHLANDS</text>
      <text x="68" y="26" fontFamily="Space Mono, monospace" fontSize="14" fontWeight="700" fill="#2d4a2d" textAnchor="end">25</text>
    </svg>
  );
}

function StampBird({ size = 1 }) {
  return (
    <svg viewBox="0 0 90 108" width={90 * size} height={108 * size} style={{ display: 'block' }}>
      <rect x="0" y="0" width="90" height="108" fill="#f3e8d0" />
      <rect x="4" y="4" width="82" height="100" fill="#b8c8d8" />
      <rect x="6" y="6" width="78" height="96" fill="#d0e0e8" />
      <rect x="10" y="10" width="70" height="88" fill="none" stroke="#1a3a5a" strokeWidth="0.8" />
      {/* bird */}
      <g transform="translate(45 54)" stroke="#1a3a5a" strokeWidth="1" fill="none" strokeLinecap="round">
        {/* body */}
        <ellipse cx="0" cy="0" rx="16" ry="10" fill="#4a6a8a" />
        {/* wing */}
        <path d="M -6 -4 Q 0 -12 8 -6 Q 4 2 -4 0 Z" fill="#6a8aaa" stroke="#1a3a5a" />
        {/* head */}
        <circle cx="-12" cy="-4" r="6" fill="#4a6a8a" />
        {/* beak */}
        <path d="M -18 -4 L -24 -3 L -18 -1 Z" fill="#e8a040" stroke="#1a3a5a" />
        {/* eye */}
        <circle cx="-13" cy="-5" r="1" fill="#f3e8d0" />
        <circle cx="-13" cy="-5" r="0.4" fill="#1a3a5a" />
        {/* tail */}
        <path d="M 14 0 L 22 -4 M 14 0 L 24 0 M 14 0 L 22 4" strokeWidth="1.2"/>
        {/* branch */}
        <path d="M -26 10 L 20 10" strokeWidth="1.5"/>
        <path d="M -10 10 L -8 14" strokeWidth="0.8"/>
        <path d="M 6 10 L 8 14" strokeWidth="0.8"/>
      </g>
      <text x="14" y="96" fontFamily="Space Mono, monospace" fontSize="7" fontWeight="700" fill="#1a3a5a">AVIAN·MAIL</text>
      <text x="68" y="26" fontFamily="Space Mono, monospace" fontSize="14" fontWeight="700" fill="#1a3a5a" textAnchor="end">10</text>
    </svg>
  );
}

function StampLighthouse({ size = 1 }) {
  return (
    <svg viewBox="0 0 90 108" width={90 * size} height={108 * size} style={{ display: 'block' }}>
      <rect x="0" y="0" width="90" height="108" fill="#f3e8d0" />
      <rect x="4" y="4" width="82" height="100" fill="#e8c8c0" />
      <rect x="6" y="6" width="78" height="96" fill="#f0d8d0" />
      <rect x="10" y="10" width="70" height="88" fill="none" stroke="#6a2030" strokeWidth="0.8" />
      <g transform="translate(45 56)" stroke="#6a2030" strokeWidth="1" fill="none" strokeLinecap="round">
        {/* lighthouse */}
        <path d="M -8 24 L -8 -8 L 8 -8 L 8 24 Z" fill="#f3e8d0" />
        <path d="M -8 2 L 8 2" />
        <path d="M -8 14 L 8 14" />
        <path d="M -10 -8 L 10 -8 L 10 -12 L -10 -12 Z" fill="#6a2030" />
        <path d="M -6 -12 L -6 -22 L 6 -22 L 6 -12 Z" fill="#f3e8d0" />
        <path d="M -6 -22 L 0 -28 L 6 -22 Z" fill="#6a2030" />
        {/* light beams */}
        <path d="M -6 -17 L -20 -24" opacity="0.6" />
        <path d="M -6 -17 L -22 -14" opacity="0.6" />
        <path d="M 6 -17 L 20 -24" opacity="0.6" />
        <path d="M 6 -17 L 22 -14" opacity="0.6" />
        {/* waves */}
        <path d="M -28 26 Q -22 22 -16 26 T -4 26 T 8 26 T 20 26 T 28 26" />
        <path d="M -28 30 Q -22 26 -16 30 T -4 30 T 8 30 T 20 30 T 28 30" />
      </g>
      <text x="14" y="96" fontFamily="Space Mono, monospace" fontSize="7" fontWeight="700" fill="#6a2030">COASTAL</text>
      <text x="68" y="26" fontFamily="Space Mono, monospace" fontSize="14" fontWeight="700" fill="#6a2030" textAnchor="end">20</text>
    </svg>
  );
}

function StampFlower({ size = 1 }) {
  return (
    <svg viewBox="0 0 90 108" width={90 * size} height={108 * size} style={{ display: 'block' }}>
      <rect x="0" y="0" width="90" height="108" fill="#f3e8d0" />
      <rect x="4" y="4" width="82" height="100" fill="#d8b8d0" />
      <rect x="6" y="6" width="78" height="96" fill="#e8c8e0" />
      <rect x="10" y="10" width="70" height="88" fill="none" stroke="#5a2050" strokeWidth="0.8" />
      <g transform="translate(45 54)" stroke="#5a2050" strokeWidth="1" strokeLinecap="round">
        {/* flower petals */}
        {[0, 60, 120, 180, 240, 300].map((deg, i) => (
          <ellipse key={i} cx="0" cy="-14" rx="6" ry="10" fill="#f0a0c0" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="5" fill="#f0c040" />
        {/* stem */}
        <path d="M 0 5 Q 2 14 0 22" fill="none" strokeWidth="1.5"/>
        <path d="M 0 12 Q -8 12 -12 18" fill="#8aa868" strokeWidth="1"/>
        <path d="M 0 18 Q 8 18 12 22" fill="#8aa868" strokeWidth="1"/>
      </g>
      <text x="14" y="96" fontFamily="Space Mono, monospace" fontSize="7" fontWeight="700" fill="#5a2050">BOTANICAL</text>
      <text x="68" y="26" fontFamily="Space Mono, monospace" fontSize="14" fontWeight="700" fill="#5a2050" textAnchor="end">30</text>
    </svg>
  );
}

const STAMPS = [
  { id: 'tiger', name: 'Royal Tiger', value: '15', Component: StampTiger },
  { id: 'mountain', name: 'Highlands', value: '25', Component: StampMountain },
  { id: 'bird', name: 'Avian Mail', value: '10', Component: StampBird },
  { id: 'lighthouse', name: 'Coastal', value: '20', Component: StampLighthouse },
  { id: 'flower', name: 'Botanical', value: '30', Component: StampFlower },
];

Object.assign(window, { STAMPS, StampTiger, StampMountain, StampBird, StampLighthouse, StampFlower });

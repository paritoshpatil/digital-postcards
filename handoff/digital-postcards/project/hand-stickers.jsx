// Hand-drawn SVG stickers — 10 variants across use cases
const StickerBirthdayCake = () => (
  <svg viewBox="0 0 64 64" width="48" height="48">
    <g fill="none" stroke="#2a241c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 48 Q10 47 11 47 L53 47 Q54 47 54 48 L54 55 Q54 56 53 56 L11 56 Q10 56 10 55 Z" fill="#f0a8c0"/>
      <path d="M10 48 L54 48" />
      <path d="M14 48 Q18 42 22 48 Q26 42 30 48 Q34 42 38 48 Q42 42 46 48 Q50 42 54 48" fill="#fff5e0"/>
      <path d="M28 30 Q28 29 29 29 L35 29 Q36 29 36 30 L36 46 L28 46 Z" fill="#e8d090"/>
      <path d="M32 18 Q30 22 32 26 Q34 22 32 18" fill="#f0c040" stroke="#a63b2d"/>
      <circle cx="20" cy="52" r="1.2" fill="#a63b2d"/>
      <circle cx="44" cy="52" r="1.2" fill="#2d6b6d"/>
      <circle cx="32" cy="52" r="1.2" fill="#6a2080"/>
    </g>
  </svg>
);

const StickerPlane = () => (
  <svg viewBox="0 0 64 64" width="48" height="48">
    <g fill="none" stroke="#2a241c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 36 L48 18 L54 20 L50 26 L32 32 L24 44 L20 42 L22 34 L14 32 L10 34 Z" fill="#e8d5a9"/>
      <path d="M32 32 L40 40" />
      <path d="M4 50 Q14 46 24 50 T44 50" strokeDasharray="2 3" opacity="0.6"/>
    </g>
  </svg>
);

const StickerHeart = () => (
  <svg viewBox="0 0 64 64" width="48" height="48">
    <g fill="#e85a6a" stroke="#2a241c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M32 52 C 10 38, 10 18, 22 16 C 28 16, 32 20, 32 24 C 32 20, 36 16, 42 16 C 54 18, 54 38, 32 52 Z"/>
      <path d="M24 24 Q 22 28 24 30" fill="none" stroke="#fff" strokeWidth="1.4" opacity="0.7"/>
    </g>
  </svg>
);

const StickerCoffee = () => (
  <svg viewBox="0 0 64 64" width="48" height="48">
    <g fill="none" stroke="#2a241c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 28 L16 48 Q16 54 22 54 L40 54 Q46 54 46 48 L46 28 Z" fill="#c26a1a"/>
      <path d="M46 32 Q54 32 54 40 Q54 46 46 46" fill="none"/>
      <path d="M16 28 L46 28" />
      <path d="M22 22 Q 20 18 24 14 Q 22 10 26 8" strokeWidth="1.4"/>
      <path d="M30 22 Q 28 18 32 14 Q 30 10 34 8" strokeWidth="1.4"/>
      <path d="M38 22 Q 36 18 40 14 Q 38 10 42 8" strokeWidth="1.4"/>
    </g>
  </svg>
);

const StickerSun = () => (
  <svg viewBox="0 0 64 64" width="48" height="48">
    <g fill="none" stroke="#2a241c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="32" cy="32" r="12" fill="#f5c840"/>
      <path d="M32 10 L32 16" />
      <path d="M32 48 L32 54" />
      <path d="M10 32 L16 32" />
      <path d="M48 32 L54 32" />
      <path d="M16 16 L20 20" />
      <path d="M44 44 L48 48" />
      <path d="M48 16 L44 20" />
      <path d="M16 48 L20 44" />
      <path d="M28 30 Q 29 33 30 30" fill="#2a241c"/>
      <path d="M34 30 Q 35 33 36 30" fill="#2a241c"/>
      <path d="M28 36 Q 32 40 36 36" />
    </g>
  </svg>
);

const StickerStar = () => (
  <svg viewBox="0 0 64 64" width="48" height="48">
    <g fill="#f5c840" stroke="#2a241c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M32 8 L38 24 L54 26 L42 36 L46 52 L32 44 L18 52 L22 36 L10 26 L26 24 Z"/>
    </g>
  </svg>
);

const StickerFlower = () => (
  <svg viewBox="0 0 64 64" width="48" height="48">
    <g fill="none" stroke="#2a241c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="32" cy="18" rx="7" ry="10" fill="#f0a8c0"/>
      <ellipse cx="46" cy="32" rx="10" ry="7" fill="#f0a8c0"/>
      <ellipse cx="32" cy="46" rx="7" ry="10" fill="#f0a8c0"/>
      <ellipse cx="18" cy="32" rx="10" ry="7" fill="#f0a8c0"/>
      <circle cx="32" cy="32" r="5" fill="#f5c840"/>
      <path d="M32 52 Q34 58 32 60" strokeWidth="1.8"/>
    </g>
  </svg>
);

const StickerGhost = () => (
  <svg viewBox="0 0 64 64" width="48" height="48">
    <g fill="#f5f2e8" stroke="#2a241c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 28 Q16 10 32 10 Q48 10 48 28 L48 52 L44 48 L40 52 L36 48 L32 52 L28 48 L24 52 L20 48 L16 52 Z"/>
      <ellipse cx="26" cy="26" rx="2" ry="3" fill="#2a241c" stroke="none"/>
      <ellipse cx="38" cy="26" rx="2" ry="3" fill="#2a241c" stroke="none"/>
      <path d="M28 36 Q32 40 36 36" fill="none"/>
    </g>
  </svg>
);

const StickerCat = () => (
  <svg viewBox="0 0 64 64" width="48" height="48">
    <g fill="#2a241c" stroke="#2a241c" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 38 L14 20 L22 26 L42 26 L50 20 L50 38 Q50 52 32 52 Q14 52 14 38 Z" fill="#8a7050"/>
      <path d="M18 22 L22 30 L14 24 Z" fill="#8a7050"/>
      <path d="M46 22 L42 30 L50 24 Z" fill="#8a7050"/>
      <circle cx="25" cy="36" r="1.6"/>
      <circle cx="39" cy="36" r="1.6"/>
      <path d="M30 42 Q32 44 34 42" fill="none" strokeWidth="1.2"/>
      <path d="M20 40 L14 39" strokeWidth="0.9"/>
      <path d="M20 42 L14 43" strokeWidth="0.9"/>
      <path d="M44 40 L50 39" strokeWidth="0.9"/>
      <path d="M44 42 L50 43" strokeWidth="0.9"/>
    </g>
  </svg>
);

const StickerMountain = () => (
  <svg viewBox="0 0 64 64" width="48" height="48">
    <g fill="none" stroke="#2a241c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 50 L22 22 L32 38 L44 18 L58 50 Z" fill="#8aa868"/>
      <path d="M22 22 L26 28 L18 32 Z" fill="#f5f2e8"/>
      <path d="M44 18 L49 26 L39 30 Z" fill="#f5f2e8"/>
      <circle cx="46" cy="14" r="3.5" fill="#f5c840"/>
      <path d="M14 18 Q17 15 20 18 Q23 15 26 18" strokeWidth="1.1"/>
    </g>
  </svg>
);

const HAND_STICKERS = [
  { id: 'heart', label: 'love', Comp: StickerHeart },
  { id: 'cake', label: 'birthday', Comp: StickerBirthdayCake },
  { id: 'plane', label: 'travel', Comp: StickerPlane },
  { id: 'mountain', label: 'nature', Comp: StickerMountain },
  { id: 'coffee', label: 'coffee', Comp: StickerCoffee },
  { id: 'sun', label: 'sunny', Comp: StickerSun },
  { id: 'star', label: 'star', Comp: StickerStar },
  { id: 'flower', label: 'bloom', Comp: StickerFlower },
  { id: 'ghost', label: 'boo', Comp: StickerGhost },
  { id: 'cat', label: 'kitty', Comp: StickerCat },
];

Object.assign(window, { HAND_STICKERS });

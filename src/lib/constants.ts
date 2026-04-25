export const HANDWRITING_FONTS = ['Caveat', 'Kalam', 'Shadows Into Light', 'Homemade Apple'] as const;

export const PEN_COLORS = ['#2a241c', '#1a3a7a', '#a63b2d', '#2d6b4d', '#6a2080', '#c26a1a'] as const;

export const FONT_CSS_VAR_MAP: Record<string, string> = {
  'Caveat': 'var(--font-caveat)',
  'Kalam': 'var(--font-kalam)',
  'Shadows Into Light': 'var(--font-shadows-into-light)',
  'Homemade Apple': 'var(--font-homemade-apple)',
};

export function getFontFamily(fontName: string): string {
  const cssVar = FONT_CSS_VAR_MAP[fontName];
  return cssVar ? `${cssVar}, cursive` : `var(--font-caveat), cursive`;
}

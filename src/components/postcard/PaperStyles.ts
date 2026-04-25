export interface PaperStyle {
  label: string;
  bg: string;
  bgImage: string;
  shade: string;
  airmail?: boolean;
}

export const PAPER_STYLES: Record<string, PaperStyle> = {
  kraft: {
    label: 'Aged Kraft',
    bg: '#e8d5a9',
    bgImage: `
      radial-gradient(ellipse at 30% 20%, rgba(255,240,200,0.6), transparent 70%),
      radial-gradient(ellipse at 70% 80%, rgba(120,80,40,0.15), transparent 60%)
    `,
    shade: '#c7a867',
  },
  cream: {
    label: 'Soft Cream',
    bg: '#f3e8d0',
    bgImage: `
      radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.5), transparent 70%),
      radial-gradient(ellipse at 70% 80%, rgba(140,110,70,0.12), transparent 60%)
    `,
    shade: '#e6d4b1',
  },
  airmail: {
    label: 'Airmail',
    bg: '#f9f6ee',
    bgImage: `
      radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.4), transparent 70%)
    `,
    shade: '#d8d2bf',
    airmail: true,
  },
  white: {
    label: 'Paper White',
    bg: '#f5f2e8',
    bgImage: `
      radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.3), transparent 70%)
    `,
    shade: '#d8d2bf',
  },
};

'use client';

import { PAPER_STYLES } from '@/components/postcard/PaperStyles';
import { HANDWRITING_FONTS } from '@/lib/constants';

interface PostcardCustomizerProps {
  paperTone: string;
  setPaperTone: (v: string) => void;
  handwritingFont: string;
  setHandwritingFont: (v: string) => void;
  isMobile: boolean;
}

export default function PostcardCustomizer({ paperTone, setPaperTone, handwritingFont, setHandwritingFont, isMobile }: PostcardCustomizerProps) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: isMobile ? 12 : 24,
      marginTop: 20,
      padding: '14px 20px',
      background: 'rgba(243,232,208,0.6)',
      borderRadius: 8,
      border: '1px dashed rgba(42,36,28,0.2)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span className="mono-label" style={{ opacity: 0.7 }}>Paper</span>
        <div style={{ display: 'flex', gap: 6 }}>
          {Object.entries(PAPER_STYLES).map(([key, style]) => (
            <button
              key={key}
              onClick={() => setPaperTone(key)}
              title={style.label}
              style={{
                width: 28, height: 28,
                borderRadius: '50%',
                background: style.bg,
                border: paperTone === key ? '2px solid var(--ink)' : '1.5px solid rgba(42,36,28,0.25)',
                cursor: 'pointer',
                padding: 0,
                outline: paperTone === key ? '2px solid rgba(243,232,208,0.8)' : 'none',
                outlineOffset: -4,
              }}
            />
          ))}
        </div>
      </div>

      <div style={{ width: 1, height: 20, background: 'rgba(42,36,28,0.15)', display: isMobile ? 'none' : 'block' }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span className="mono-label" style={{ opacity: 0.7 }}>Font</span>
        <select
          value={handwritingFont}
          onChange={e => setHandwritingFont(e.target.value)}
          style={{
            fontFamily: 'var(--font-space-mono), monospace',
            fontSize: 11,
            padding: '6px 10px',
            borderRadius: 6,
            border: '1px solid rgba(42,36,28,0.25)',
            background: 'rgba(255,255,255,0.5)',
            color: 'var(--ink)',
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          {HANDWRITING_FONTS.map(f => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

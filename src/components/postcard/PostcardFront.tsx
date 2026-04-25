'use client';

import { useState, useEffect } from 'react';
import { PAPER_STYLES } from './PaperStyles';
import { getFontFamily } from '@/lib/constants';

interface PostcardFrontProps {
  message: string;
  setMessage?: (v: string) => void;
  subject: string;
  setSubject?: (v: string) => void;
  senderName: string;
  setSenderName?: (v: string) => void;
  fromLocation: string;
  setFromLocation?: (v: string) => void;
  paperTone: string;
  handwritingFont: string;
  readOnly?: boolean;
  animate?: boolean;
  width: number;
  height: number;
  date?: string;
}

export default function PostcardFront({
  message, setMessage,
  subject, setSubject,
  senderName, setSenderName,
  fromLocation, setFromLocation,
  paperTone, handwritingFont,
  readOnly, animate,
  width, height, date,
}: PostcardFrontProps) {
  const paper = PAPER_STYLES[paperTone] || PAPER_STYLES.kraft;
  const [animatedKey, setAnimatedKey] = useState(0);
  const fontFamily = getFontFamily(handwritingFont);

  useEffect(() => {
    if (animate) setAnimatedKey(k => k + 1);
  }, [animate, message]);

  const chars = (message || '').split('');
  const displayDate = date || new Date().toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  }).toUpperCase();

  return (
    <div
      className="paper-edge"
      style={{
        position: 'relative',
        width, height,
        background: paper.bg,
        backgroundImage: paper.bgImage,
        overflow: 'hidden',
        borderRadius: 3,
      }}
    >
      <div className="paper-grain" />
      <div className="paper-foxing" />

      {/* Torn edge top */}
      <svg viewBox="0 0 500 6" preserveAspectRatio="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, width: '100%', height: 6 }}>
        <path d="M 0 3 Q 20 1 40 3 T 80 3 T 120 3 T 160 3 T 200 3 T 240 3 T 280 3 T 320 3 T 360 3 T 400 3 T 440 3 T 480 3 T 500 3" fill="none" stroke="rgba(42,36,28,0.08)" strokeWidth="0.5" />
      </svg>

      {/* Header */}
      <div style={{ position: 'absolute', top: 22, left: 32, right: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="mono-label" style={{ opacity: 0.5 }}>Postcard &middot; handwritten</div>
          <div style={{ fontFamily: 'var(--font-caveat), cursive', fontSize: 34, fontWeight: 600, marginTop: 2, color: 'var(--ink)' }}>
            {readOnly ? (
              <span>{subject || 'A little note'}</span>
            ) : (
              <input
                className="hand-input"
                style={{ fontSize: 34, fontWeight: 600 }}
                value={subject}
                onChange={e => setSubject?.(e.target.value)}
                placeholder="a little note..."
                maxLength={40}
              />
            )}
          </div>
        </div>
        <div className="mono-label" style={{ textAlign: 'right', opacity: 0.5, flexShrink: 0 }}>
          <div>{displayDate}</div>
          {fromLocation && <div style={{ marginTop: 2 }}>&mdash; {fromLocation} &mdash;</div>}
        </div>
      </div>

      {/* Lines behind message */}
      <div style={{ position: 'absolute', top: 120, left: 32, right: 32, bottom: 80 }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'repeating-linear-gradient(transparent 0, transparent 37px, rgba(42,36,28,0.09) 37px, rgba(42,36,28,0.09) 38px)',
          pointerEvents: 'none',
        }} />

        {readOnly ? (
          <div
            key={animatedKey}
            className={animate ? 'ink-settle' : ''}
            style={{
              fontFamily,
              fontSize: 26, lineHeight: '38px',
              color: 'var(--ink)',
              whiteSpace: 'pre-wrap', wordBreak: 'break-word',
              position: 'relative',
            }}
          >
            {animate ? chars.map((ch, i) => (
              ch === '\n'
                ? <br key={i} />
                : <span key={i} style={{ '--delay': `${Math.min(i * 14, 2400)}ms` } as React.CSSProperties}>{ch}</span>
            )) : message}
          </div>
        ) : (
          <textarea
            className="hand-input"
            style={{
              fontFamily,
              fontSize: 26, lineHeight: '38px',
              width: '100%', height: '100%',
              position: 'relative',
            }}
            value={message}
            onChange={e => setMessage?.(e.target.value)}
            placeholder={`Dear friend,\n\nIt's been a while. I was just thinking...`}
          />
        )}
      </div>

      {/* Signature line */}
      <div style={{ position: 'absolute', bottom: 28, left: 32, right: 32, display: 'flex', alignItems: 'baseline', gap: 10 }}>
        <span className="mono-label" style={{ opacity: 0.5 }}>from &mdash;</span>
        <div style={{ flex: 1, borderBottom: '1px solid rgba(42,36,28,0.3)', paddingBottom: 2 }}>
          {readOnly ? (
            <span style={{ fontFamily, fontSize: 24, color: 'var(--ink)' }}>{senderName || 'a secret admirer'}</span>
          ) : (
            <input
              className="hand-input"
              style={{ fontFamily, fontSize: 24 }}
              value={senderName}
              onChange={e => setSenderName?.(e.target.value)}
              placeholder="your name"
            />
          )}
        </div>
        <span className="mono-label" style={{ opacity: 0.5 }}>in &mdash;</span>
        <div style={{ width: 140, borderBottom: '1px solid rgba(42,36,28,0.3)', paddingBottom: 2 }}>
          {readOnly ? (
            <span style={{ fontFamily, fontSize: 22, color: 'var(--ink)' }}>{fromLocation || '\u2014'}</span>
          ) : (
            <input
              className="hand-input"
              style={{ fontFamily, fontSize: 22 }}
              value={fromLocation}
              onChange={e => setFromLocation?.(e.target.value)}
              placeholder="city"
            />
          )}
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { PAPER_STYLES } from './PaperStyles';
import { STAMPS } from '@/components/stamps';
import DrawingCanvas from './DrawingCanvas';
import DrawingPlayback from './DrawingPlayback';
import { getFontFamily } from '@/lib/constants';
import type { Stroke, PlacedSticker } from '@/lib/types';

interface PostcardBackProps {
  width: number;
  height: number;
  recipient: string;
  setRecipient?: (v: string) => void;
  addressLines: string[];
  setAddressLines?: (v: string[]) => void;
  postalCode: string;
  setPostalCode?: (v: string) => void;
  strokes: Stroke[];
  setStrokes?: (updater: Stroke[] | ((prev: Stroke[]) => Stroke[])) => void;
  stickers: PlacedSticker[];
  setStickers?: (updater: PlacedSticker[] | ((prev: PlacedSticker[]) => PlacedSticker[])) => void;
  selectedStamp: string;
  onStampClick?: () => void;
  paperTone: string;
  handwritingFont: string;
  tool?: string;
  color?: string;
  penSize?: number;
  readOnly?: boolean;
  stampAnimated?: boolean;
}

export default function PostcardBack({
  width, height,
  recipient, setRecipient,
  addressLines, setAddressLines,
  postalCode, setPostalCode,
  strokes, setStrokes,
  stickers, setStickers,
  selectedStamp, onStampClick,
  paperTone, handwritingFont,
  tool, color, penSize,
  readOnly,
  stampAnimated,
}: PostcardBackProps) {
  const paper = PAPER_STYLES[paperTone] || PAPER_STYLES.kraft;
  const stampDef = STAMPS.find(s => s.id === selectedStamp);
  const StampComp = stampDef?.Component;
  const fontFamily = getFontFamily(handwritingFont);

  const [showDust, setShowDust] = useState(false);
  useEffect(() => {
    if (stampAnimated) {
      setShowDust(true);
      const t = setTimeout(() => setShowDust(false), 700);
      return () => clearTimeout(t);
    }
  }, [stampAnimated, selectedStamp]);

  const canvasWidth = width / 2 - 32;
  const canvasHeight = height - 66;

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

      {/* Airmail stripe border */}
      {paper.airmail && (
        <div style={{ position: 'absolute', inset: 0, padding: 5, pointerEvents: 'none' }}>
          <div className="envelope-bg" style={{ position: 'absolute', inset: 0, opacity: 0.9 }} />
          <div style={{ position: 'absolute', inset: 10, background: paper.bg }} />
        </div>
      )}

      {/* Center vertical divider */}
      <div style={{ position: 'absolute', left: '50%', top: 40, bottom: 40, width: 1, background: 'rgba(42,36,28,0.35)' }} />

      {/* POST CARD header */}
      <div style={{
        position: 'absolute', top: 14, left: 0, right: 0,
        textAlign: 'center',
        fontFamily: 'var(--font-space-mono), monospace',
        fontSize: 11, letterSpacing: '0.4em', fontWeight: 700,
        color: 'var(--ink)',
      }}>
        &middot; POST &middot; CARD &middot;
      </div>

      {/* LEFT HALF — drawing canvas */}
      <div style={{
        position: 'absolute',
        left: 24, top: 42,
        width: canvasWidth, bottom: 24,
        border: readOnly ? 'none' : '1px dashed rgba(42,36,28,0.15)',
        borderRadius: 2,
      }}>
        {readOnly ? (
          <DrawingPlayback
            width={canvasWidth}
            height={canvasHeight}
            strokes={strokes}
            stickers={stickers}
          />
        ) : (
          <DrawingCanvas
            width={canvasWidth}
            height={canvasHeight}
            strokes={strokes}
            setStrokes={setStrokes!}
            stickers={stickers}
            setStickers={setStickers!}
            tool={tool || 'pen'}
            color={tool === 'sticker' ? (color || 'heart') : (color || '#2a241c')}
            size={penSize || 2.5}
          />
        )}
        {!readOnly && strokes.length === 0 && stickers.length === 0 && (
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            pointerEvents: 'none',
            fontFamily: 'var(--font-space-mono), monospace',
            fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--ink-soft)', opacity: 0.45,
            textAlign: 'center',
          }}>
            sign &middot; doodle &middot; sketch<br />
            <span style={{ fontFamily, fontSize: 18, textTransform: 'none', letterSpacing: 'normal', opacity: 0.6 }}>a little something for them</span>
          </div>
        )}
      </div>

      {/* RIGHT HALF — address + stamp */}
      <div style={{ position: 'absolute', right: 0, top: 42, width: width / 2, bottom: 24, padding: '0 24px 0 24px' }}>
        {/* Stamp area */}
        <div
          style={{ position: 'absolute', top: 6, right: 24, width: 90, height: 108, cursor: readOnly ? 'default' : 'pointer' }}
          onClick={readOnly ? undefined : onStampClick}
          title={readOnly ? '' : 'click to change stamp'}
        >
          <div style={{ position: 'absolute', inset: 0, border: '1px dashed rgba(42,36,28,0.35)', borderRadius: 2 }} />
          {StampComp && (
            <div key={selectedStamp + (stampAnimated ? '-a' : '')} className={stampAnimated ? 'stamp-thunk' : ''} style={{ transformOrigin: 'center', filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.15))' }}>
              <StampComp />
            </div>
          )}
          {!selectedStamp && !readOnly && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', fontFamily: 'var(--font-space-mono), monospace', fontSize: 9, letterSpacing: '0.15em', color: 'var(--ink-soft)', textAlign: 'center' }}>
              AFFIX<br />STAMP<br />HERE
            </div>
          )}
          {/* Dust particles */}
          {showDust && (
            <>
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i / 8) * Math.PI * 2;
                const dx = Math.cos(angle) * 10;
                const dy = Math.sin(angle) * 10;
                return (
                  <div key={i} className="dust-particle" style={{
                    position: 'absolute', left: '50%', top: '50%',
                    width: 6, height: 6, borderRadius: '50%',
                    background: 'rgba(120,90,50,0.4)',
                    '--dx': dx + 'px', '--dy': dy + 'px',
                  } as React.CSSProperties} />
                );
              })}
            </>
          )}
        </div>

        {/* Recipient label */}
        <div style={{ position: 'absolute', top: 20, left: 24, right: 140 }}>
          <div className="mono-label" style={{ marginBottom: 6 }}>To &mdash;</div>
        </div>

        {/* Address lines */}
        <div style={{ position: 'absolute', top: 134, left: 24, right: 24 }}>
          <div style={{ marginBottom: 10 }}>
            {readOnly ? (
              <div style={{ fontFamily, fontSize: 26, color: 'var(--ink)', borderBottom: '1px solid rgba(42,36,28,0.5)', paddingBottom: 2, minHeight: 34 }}>
                {recipient || ''}
              </div>
            ) : (
              <div className="address-line">
                <input
                  value={recipient}
                  onChange={e => setRecipient?.(e.target.value)}
                  placeholder="recipient name"
                  style={{ fontSize: 26 }}
                />
              </div>
            )}
          </div>
          {addressLines.map((line, idx) => (
            <div key={idx} style={{ marginBottom: 6 }}>
              {readOnly ? (
                <div style={{ fontFamily, fontSize: 22, color: 'var(--ink)', borderBottom: '1px solid rgba(42,36,28,0.5)', paddingBottom: 2, minHeight: 30 }}>
                  {line || ''}
                </div>
              ) : (
                <div className="address-line">
                  <input
                    value={line}
                    onChange={e => {
                      const next = [...addressLines];
                      next[idx] = e.target.value;
                      setAddressLines?.(next);
                    }}
                    placeholder={idx === 0 ? 'street' : idx === 1 ? 'city / neighborhood' : 'country'}
                  />
                </div>
              )}
            </div>
          ))}

          {/* Postal code boxes */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14 }}>
            <span className="mono-label">P.C.</span>
            <div style={{ display: 'flex', gap: 4 }}>
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} style={{
                  width: 26, height: 30,
                  border: '1px solid rgba(42,36,28,0.5)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily, fontSize: 22,
                }}>
                  {readOnly ? (postalCode?.[i] || '') : (
                    <input
                      value={postalCode?.[i] || ''}
                      onChange={e => {
                        const val = e.target.value.slice(-1).toUpperCase();
                        const next = (postalCode || '').padEnd(6, ' ').split('');
                        next[i] = val || ' ';
                        setPostalCode?.(next.join('').trimEnd());
                        if (val && e.target.parentElement?.nextElementSibling) {
                          (e.target.parentElement.nextElementSibling.querySelector('input') as HTMLInputElement)?.focus();
                        }
                      }}
                      maxLength={1}
                      style={{ width: '100%', height: '100%', textAlign: 'center', background: 'transparent', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: 'inherit', color: 'var(--ink)', padding: 0 }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

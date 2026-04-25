'use client';

import { PEN_COLORS } from '@/lib/constants';
import { HAND_STICKERS } from '@/components/stickers';

interface ToolsPanelProps {
  isMobile: boolean;
  tool: string;
  setTool: (t: string) => void;
  penColor: string;
  setPenColor: (c: string) => void;
  penSize: number;
  setPenSize: (s: number) => void;
  currentSticker: string;
  setCurrentSticker: (s: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  onClear: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

function ToolBtn({ active, onClick, children, label }: { active: boolean; onClick: () => void; children: React.ReactNode; label: string }) {
  return (
    <button onClick={onClick} style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
      padding: '8px 4px',
      border: '1.5px solid ' + (active ? 'var(--ink)' : 'rgba(42,36,28,0.3)'),
      background: active ? 'var(--ink)' : 'transparent',
      color: active ? '#f3e8d0' : 'var(--ink)',
      borderRadius: 6, cursor: 'pointer',
    }}>
      {children}
      <span style={{ fontFamily: 'var(--font-space-mono), monospace', fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{label}</span>
    </button>
  );
}

export default function ToolsPanel({
  isMobile, tool, setTool, penColor, setPenColor, penSize, setPenSize,
  currentSticker, setCurrentSticker, onUndo, onRedo, onClear, canUndo, canRedo,
}: ToolsPanelProps) {
  const panelStyle: React.CSSProperties = isMobile ? {
    position: 'fixed',
    left: 12, right: 12, bottom: 12,
    background: '#f3e8d0',
    border: '1.5px solid var(--ink)',
    borderRadius: 10,
    padding: 12,
    boxShadow: '0 -12px 30px -12px rgba(0,0,0,0.35)',
    zIndex: 40,
    maxHeight: '45vh', overflowY: 'auto',
  } : {
    position: 'fixed',
    right: 30,
    top: '50%',
    transform: 'translateY(-50%)',
    background: '#f3e8d0',
    border: '1.5px solid var(--ink)',
    borderRadius: 8,
    padding: 16,
    width: 190,
    boxShadow: '0 20px 40px -20px rgba(0,0,0,0.35)',
    zIndex: 40,
  };

  return (
    <div style={panelStyle}>
      <div className="mono-label" style={{ marginBottom: 10, opacity: 1 }}>Drawing kit</div>

      {/* Tools */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginBottom: 12 }}>
        <ToolBtn active={tool === 'pen'} onClick={() => setTool('pen')} label="pen">
          <svg width="18" height="18" viewBox="0 0 24 24"><path d="M3 21 L7 17 L17 7 L19 9 L9 19 L5 23 Z" fill="currentColor" /></svg>
        </ToolBtn>
        <ToolBtn active={tool === 'eraser'} onClick={() => setTool('eraser')} label="erase">
          <svg width="18" height="18" viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </ToolBtn>
        <ToolBtn active={tool === 'sticker'} onClick={() => setTool('sticker')} label="sticker">
          <span style={{ fontSize: 15 }}>{'\u273F'}</span>
        </ToolBtn>
      </div>

      {tool !== 'sticker' && (
        <div style={{ display: isMobile ? 'grid' : 'block', gridTemplateColumns: isMobile ? '1fr 1fr' : '1fr', gap: 12 }}>
          <div>
            <div className="mono-label" style={{ marginBottom: 6, opacity: 0.6 }}>Color</div>
            <div style={{ display: 'flex', gap: 5, marginBottom: isMobile ? 0 : 12, flexWrap: 'wrap' }}>
              {PEN_COLORS.map(c => (
                <button key={c}
                  onClick={() => setPenColor(c)}
                  style={{
                    width: 26, height: 26, borderRadius: '50%',
                    background: c,
                    border: penColor === c ? '2px solid var(--ink)' : '1px solid rgba(42,36,28,0.3)',
                    outline: penColor === c ? '2px solid #f3e8d0' : 'none',
                    outlineOffset: -4,
                    cursor: 'pointer', padding: 0,
                  }}
                />
              ))}
            </div>
          </div>
          <div>
            <div className="mono-label" style={{ marginBottom: 6, opacity: 0.6 }}>Thickness</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: isMobile ? 0 : 14 }}>
              <input
                type="range" min="1" max="12" step="0.5" value={penSize}
                onChange={e => setPenSize(parseFloat(e.target.value))}
                style={{ flex: 1 }}
              />
              <div style={{ width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: penSize * 1.6, height: penSize * 1.6, borderRadius: '50%', background: penColor }} />
              </div>
            </div>
          </div>
        </div>
      )}

      {tool === 'sticker' && (
        <>
          <div className="mono-label" style={{ marginBottom: 6, opacity: 0.6 }}>Stickers</div>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${isMobile ? 10 : 5}, minmax(0, 1fr))`, gap: 4, marginBottom: 12 }}>
            {HAND_STICKERS.map(s => {
              const Comp = s.Comp;
              return (
                <button key={s.id}
                  onClick={() => setCurrentSticker(s.id)}
                  className="sticker-btn"
                  title={s.label}
                  style={{
                    width: '100%', aspectRatio: '1 / 1', padding: 3,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    outline: currentSticker === s.id ? '2px solid var(--ink)' : 'none',
                    outlineOffset: -2,
                  }}
                >
                  <div style={{ width: '80%', height: '80%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Comp /></div>
                </button>
              );
            })}
          </div>
          <div className="mono-label" style={{ fontSize: 9, opacity: 0.55, marginBottom: 10 }}>
            tap card to place &middot; drag to move &middot; dbl-tap to remove
          </div>
        </>
      )}

      {/* Actions */}
      <div style={{ borderTop: '1px dashed rgba(42,36,28,0.25)', paddingTop: 10, marginTop: 10, display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr 1fr' : '1fr 1fr', gap: 6 }}>
        <button className="btn" style={{ padding: '6px 8px', fontSize: 10 }} onClick={onUndo} disabled={!canUndo}>{'\u21B6'} undo</button>
        <button className="btn" style={{ padding: '6px 8px', fontSize: 10 }} onClick={onRedo} disabled={!canRedo}>redo {'\u21B7'}</button>
        <button className="btn" style={{ padding: '6px 8px', fontSize: 10, gridColumn: isMobile ? 'auto' : '1 / -1' }} onClick={onClear}>clear</button>
      </div>
    </div>
  );
}

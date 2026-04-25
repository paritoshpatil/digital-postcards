// Back of postcard — address lines + drawing canvas + stamp
const { useState: useStateBack, useRef: useRefBack, useEffect: useEffectBack } = React;

function PostcardBack({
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
}) {
  const paper = PAPER_STYLES[paperTone] || PAPER_STYLES.kraft;
  const StampComp = STAMPS.find(s => s.id === selectedStamp)?.Component;

  // Dust particles for stamp thunk
  const [showDust, setShowDust] = useStateBack(false);
  useEffectBack(() => {
    if (stampAnimated) {
      setShowDust(true);
      const t = setTimeout(() => setShowDust(false), 700);
      return () => clearTimeout(t);
    }
  }, [stampAnimated, selectedStamp]);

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

      {/* Airmail stripe border if airmail selected */}
      {paper.airmail && (
        <div style={{ position: 'absolute', inset: 0, padding: 5, pointerEvents: 'none' }}>
          <div className="envelope-bg" style={{ position:'absolute', inset:0, opacity: 0.9 }} />
          <div style={{ position:'absolute', inset: 10, background: paper.bg }} />
        </div>
      )}

      {/* Center vertical divider */}
      <div style={{ position: 'absolute', left: '50%', top: 40, bottom: 40, width: 1, background: 'rgba(42,36,28,0.35)' }} />

      {/* "POST CARD" header centered */}
      <div style={{
        position: 'absolute', top: 14, left: 0, right: 0,
        textAlign: 'center',
        fontFamily: 'Space Mono, monospace',
        fontSize: 11, letterSpacing: '0.4em', fontWeight: 700,
        color: 'var(--ink)',
      }}>
        · POST · CARD ·
      </div>

      {/* LEFT HALF — drawing canvas */}
      <div style={{
        position: 'absolute',
        left: 24, top: 42,
        width: width / 2 - 32, bottom: 24,
        border: readOnly ? 'none' : '1px dashed rgba(42,36,28,0.15)',
        borderRadius: 2,
      }}>
        {readOnly ? (
          <DrawingPlayback
            width={width / 2 - 32}
            height={height - 66}
            strokes={strokes}
            stickers={stickers}
            animate={false}
          />
        ) : (
          <DrawingCanvas
            width={width / 2 - 32}
            height={height - 66}
            strokes={strokes}
            setStrokes={setStrokes}
            stickers={stickers}
            setStickers={setStickers}
            tool={tool}
            color={color}
            size={penSize}
          />
        )}
        {!readOnly && strokes.length === 0 && stickers.length === 0 && (
          <div style={{
            position:'absolute', inset: 0, display:'flex', alignItems:'center', justifyContent:'center',
            pointerEvents: 'none',
            fontFamily: 'Space Mono, monospace',
            fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--ink-soft)', opacity: 0.45,
            textAlign:'center',
          }}>
            sign · doodle · sketch<br/>
            <span style={{ fontFamily: `"${handwritingFont}", cursive`, fontSize: 18, textTransform:'none', letterSpacing:'normal', opacity: 0.6 }}>a little something for them</span>
          </div>
        )}
      </div>

      {/* RIGHT HALF — address + stamp */}
      <div style={{ position: 'absolute', right: 0, top: 42, width: width / 2, bottom: 24, padding: '0 24px 0 24px' }}>
        {/* Stamp area top-right */}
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
            <div style={{ position: 'absolute', inset: 0, display:'flex', alignItems:'center', justifyContent:'center', flexDirection: 'column', fontFamily: 'Space Mono, monospace', fontSize: 9, letterSpacing: '0.15em', color: 'var(--ink-soft)', textAlign: 'center' }}>
              AFFIX<br/>STAMP<br/>HERE
            </div>
          )}
          {/* Dust cloud */}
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
                  }} />
                );
              })}
            </>
          )}
        </div>

        {/* Recipient label */}
        <div style={{ position: 'absolute', top: 20, left: 24, right: 140 }}>
          <div className="mono-label" style={{ marginBottom: 6 }}>To —</div>
        </div>

        {/* Address lines */}
        <div style={{ position: 'absolute', top: 134, left: 24, right: 24 }}>
          <div style={{ marginBottom: 10 }}>
            {readOnly ? (
              <div style={{ fontFamily: `"${handwritingFont}", cursive`, fontSize: 26, color: 'var(--ink)', borderBottom: '1px solid rgba(42,36,28,0.5)', paddingBottom: 2, minHeight: 34 }}>
                {recipient || ''}
              </div>
            ) : (
              <div className="address-line">
                <input
                  value={recipient}
                  onChange={e => setRecipient(e.target.value)}
                  placeholder="recipient name"
                  style={{ fontSize: 26 }}
                />
              </div>
            )}
          </div>
          {addressLines.map((line, idx) => (
            <div key={idx} style={{ marginBottom: 6 }}>
              {readOnly ? (
                <div style={{ fontFamily: `"${handwritingFont}", cursive`, fontSize: 22, color: 'var(--ink)', borderBottom: '1px solid rgba(42,36,28,0.5)', paddingBottom: 2, minHeight: 30 }}>
                  {line || ''}
                </div>
              ) : (
                <div className="address-line">
                  <input
                    value={line}
                    onChange={e => {
                      const next = [...addressLines];
                      next[idx] = e.target.value;
                      setAddressLines(next);
                    }}
                    placeholder={idx === 0 ? 'street' : idx === 1 ? 'city / neighborhood' : 'country'}
                  />
                </div>
              )}
            </div>
          ))}

          {/* postcode boxes */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14 }}>
            <span className="mono-label">P.C.</span>
            <div style={{ display: 'flex', gap: 4 }}>
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} style={{
                  width: 26, height: 30,
                  border: '1px solid rgba(42,36,28,0.5)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: `"${handwritingFont}", cursive`, fontSize: 22,
                }}>
                  {readOnly ? (postalCode?.[i] || '') : (
                    <input
                      value={postalCode?.[i] || ''}
                      onChange={e => {
                        const val = e.target.value.slice(-1).toUpperCase();
                        const next = (postalCode || '').padEnd(6, ' ').split('');
                        next[i] = val || ' ';
                        setPostalCode(next.join('').trimEnd());
                        if (val && e.target.parentElement.nextElementSibling) {
                          e.target.parentElement.nextElementSibling.querySelector('input')?.focus();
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

// Stamp picker panel
function StampPicker({ selected, onSelect, onClose }) {
  const isMobile = window.innerWidth < 760;
  return (
    <div style={{
      position: isMobile ? 'fixed' : 'absolute',
      zIndex: 50,
      ...(isMobile
        ? { left: '50%', top: '50%', transform: 'translate(-50%,-50%)' }
        : { top: -16, right: -16, transform: 'translate(100%, 0)' }
      ),
      background: '#f3e8d0',
      border: '1.5px solid var(--ink)',
      borderRadius: 6,
      padding: 18,
      boxShadow: '0 20px 40px -20px rgba(0,0,0,0.4)',
      minWidth: 260,
    }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 12 }}>
        <div className="mono-label" style={{ opacity: 1, fontSize: 11 }}>Pick a stamp</div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', color: 'var(--ink)', padding: 0, lineHeight: 1 }}>×</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {STAMPS.map(stamp => {
          const Comp = stamp.Component;
          return (
            <div key={stamp.id}
              className={`stamp-option ${selected === stamp.id ? 'selected' : ''}`}
              style={{ cursor: 'pointer' }}
              onClick={() => onSelect(stamp.id)}
            >
              <div style={{ transform: 'scale(0.75)', transformOrigin: 'top left', width: 90, height: 108 }}>
                <Comp />
              </div>
              <div className="mono-label" style={{ marginTop: 4, fontSize: 9, textAlign:'center' }}>{stamp.name}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

Object.assign(window, { PostcardBack, StampPicker });

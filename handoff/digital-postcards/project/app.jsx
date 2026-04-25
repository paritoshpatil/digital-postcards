// Main app — stepper, state, tweaks, tools panel

const { useState, useEffect, useMemo, useRef } = React;

function useViewport() {
  const [vp, setVp] = useState({ w: window.innerWidth, h: window.innerHeight });
  useEffect(() => {
    const onR = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onR);
    window.addEventListener('orientationchange', onR);
    return () => { window.removeEventListener('resize', onR); window.removeEventListener('orientationchange', onR); };
  }, []);
  return vp;
}

const HANDWRITING_FONTS = ['Caveat', 'Kalam', 'Shadows Into Light', 'Homemade Apple'];
const PEN_COLORS = ['#2a241c', '#1a3a7a', '#a63b2d', '#2d6b4d', '#6a2080', '#c26a1a'];

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "paperTone": "kraft",
  "handwritingFont": "Caveat",
  "defaultStamp": "tiger"
}/*EDITMODE-END*/;

function App() {
  const [tweaks, updateTweak] = useTweaks(TWEAK_DEFAULTS);

  const [step, setStep] = useState(0); // 0: compose (front), 1: sign (back), 2: share
  // Flip is derived from step: 0 → front, 1 → back
  const flipped = step === 1;

  // Postcard state
  const [subject, setSubject] = useState('thinking of you');
  const [message, setMessage] = useState("Dear M,\n\nThe light here is the kind you used to talk about — slow, honey-colored, arriving through the kitchen window around four. I've been saving the quiet for you.\n\nWrite back when you can.");
  const [senderName, setSenderName] = useState('Arlo');
  const [fromLocation, setFromLocation] = useState('Lisbon');
  const [recipient, setRecipient] = useState('Mira Achebe');
  const [addressLines, setAddressLines] = useState(['21 Canal Street, Apt 4', 'Brooklyn, NY', 'United States']);
  const [postalCode, setPostalCode] = useState('11211');
  const [strokes, setStrokes] = useState([]);
  const [stickers, setStickers] = useState([]);
  const [selectedStamp, setSelectedStamp] = useState(tweaks.defaultStamp || 'tiger');
  const [stampAnimated, setStampAnimated] = useState(false);
  const [stampPickerOpen, setStampPickerOpen] = useState(false);

  // Sync stamp tweak
  useEffect(() => { setSelectedStamp(tweaks.defaultStamp); }, [tweaks.defaultStamp]);

  // Drawing tools
  const [tool, setTool] = useState('pen'); // pen | eraser | sticker
  const [penColor, setPenColor] = useState('#2a241c');
  const [penSize, setPenSize] = useState(2.5);
  const [currentSticker, setCurrentSticker] = useState('heart');

  // Undo/redo history for strokes
  const strokeHistoryRef = useRef({ past: [], future: [] });
  const prevStrokesRef = useRef(strokes);
  useEffect(() => {
    // When strokes change, push old to past, clear future (unless marker says it's undo/redo)
  }, [strokes]);

  function pushStroke(updater) {
    setStrokes(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      strokeHistoryRef.current.past.push(prev);
      if (strokeHistoryRef.current.past.length > 50) strokeHistoryRef.current.past.shift();
      strokeHistoryRef.current.future = [];
      return next;
    });
  }
  // wrap setStrokes so history is tracked
  const setStrokesTracked = (updater) => {
    setStrokes(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      // only record if length changed meaningfully (new stroke committed)
      if (next !== prev && next.length !== prev.length) {
        strokeHistoryRef.current.past.push(prev);
        if (strokeHistoryRef.current.past.length > 50) strokeHistoryRef.current.past.shift();
        strokeHistoryRef.current.future = [];
      }
      return next;
    });
  };

  function undo() {
    const hist = strokeHistoryRef.current;
    if (hist.past.length === 0) return;
    const prev = hist.past.pop();
    hist.future.push(strokes);
    setStrokes(prev);
  }
  function redo() {
    const hist = strokeHistoryRef.current;
    if (hist.future.length === 0) return;
    const next = hist.future.pop();
    hist.past.push(strokes);
    setStrokes(next);
  }
  function clearAll() {
    strokeHistoryRef.current.past.push(strokes);
    strokeHistoryRef.current.future = [];
    setStrokes([]);
    setStickers([]);
  }

  function changeStamp(id) {
    setSelectedStamp(id);
    setStampAnimated(false);
    requestAnimationFrame(() => setStampAnimated(true));
    setStampPickerOpen(false);
  }

  const postcardData = {
    subject, message, senderName, fromLocation,
    recipient, addressLines, postalCode,
    strokes, stickers, selectedStamp,
    paperTone: tweaks.paperTone,
    handwritingFont: tweaks.handwritingFont,
    date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(),
  };

  const vp = useViewport();
  const isMobile = vp.w < 760;
  // Postcard base is 720x470. Fit within viewport with padding; tools panel reserved on desktop.
  const horizontalPad = isMobile ? 20 : 80;
  const reserveRight = isMobile ? 0 : (step === 1 ? 230 : 0);
  const reserveLeft = isMobile ? 0 : 260; // instruction column
  const availW = Math.max(300, vp.w - horizontalPad * 2 - reserveRight - (isMobile ? 0 : reserveLeft));
  const availH = Math.max(260, vp.h - 220);
  const scale = Math.min(1, availW / 720, availH / 470);
  const W = 720, H = 470;

  const [showRecipient, setShowRecipient] = useState(false);

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Top bar */}
      <header style={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: isMobile ? 12 : 0,
        padding: isMobile ? '16px 16px 12px' : '24px 40px',
        borderBottom: '1px solid rgba(42,36,28,0.15)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, width: isMobile ? '100%' : 'auto', justifyContent: isMobile ? 'space-between' : 'flex-start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <svg width="26" height="26" viewBox="0 0 28 28">
              <rect x="3" y="8" width="22" height="14" rx="1" fill="none" stroke="#2a241c" strokeWidth="1.5"/>
              <path d="M 4 9 L 14 16 L 24 9" fill="none" stroke="#2a241c" strokeWidth="1.5"/>
              <path d="M 18 4 L 22 6 L 18 7 Z" fill="#a63b2d" stroke="#2a241c" strokeWidth="0.8"/>
            </svg>
            <span className="brand" style={{ fontSize: isMobile ? 24 : 28 }}>postcards</span>
            {!isMobile && <span className="mono-label" style={{ marginLeft: 10, opacity: 0.5 }}>/ send something by hand</span>}
          </div>
          {isMobile && (
            <div style={{ display: 'flex', gap: 8 }}>
              {step > 0 && <button className="btn" style={{ padding: '8px 12px', fontSize: 11 }} onClick={() => setStep(step - 1)}>back</button>}
              {step < 2 && (
                <button className="btn primary" style={{ padding: '8px 12px', fontSize: 11 }} onClick={() => setStep(step + 1)}>}>
                  {step === 0 ? 'flip →' : 'send →'}
                </button>
              )}
            </div>
          )}
        </div>

        <Stepper step={step} setStep={setStep} />

        {!isMobile && (
          <div style={{ display: 'flex', gap: 10 }}>
            {step > 0 && <button className="btn" onClick={() => setStep(step - 1)}>back</button>}
            {step < 2 && (
              <button className="btn primary" onClick={() => setStep(step + 1)}>
                {step === 0 ? 'flip it over →' : 'generate link →'}
              </button>
            )}
          </div>
        )}
      </header>

      {/* Content */}
      {step < 2 ? (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: isMobile ? '16px 12px 160px' : '40px 20px 80px',
          position: 'relative',
          gap: isMobile ? 12 : 0,
        }}>
          {/* Instruction copy — inline on mobile, absolute on desktop */}
          {!isMobile && (
            <>
              <div style={{ position: 'absolute', left: 40, top: 60, maxWidth: 220, display: step === 0 ? 'block' : 'none' }}>
                <div className="mono-label" style={{ marginBottom: 8 }}>STEP 01 · COMPOSE</div>
                <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 44, margin: '0 0 10px', fontWeight: 700, lineHeight: 1 }}>
                  write the message.
                </h2>
                <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 12, lineHeight: 1.6, color: 'var(--ink-soft)' }}>
                  take your time. short is fine. one true sentence beats a page of niceties.
                </p>
                <div style={{ marginTop: 20, fontFamily: 'Caveat, cursive', fontSize: 22, color: 'var(--ink-soft)', transform: 'rotate(-2deg)' }}>
                  ↓ try changing the subject too
                </div>
              </div>
              <div style={{ position: 'absolute', left: 40, top: 60, maxWidth: 220, display: step === 1 ? 'block' : 'none' }}>
                <div className="mono-label" style={{ marginBottom: 8 }}>STEP 02 · SIGN</div>
                <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 44, margin: '0 0 10px', fontWeight: 700, lineHeight: 1 }}>
                  doodle & address.
                </h2>
                <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 12, lineHeight: 1.6, color: 'var(--ink-soft)' }}>
                  sign on the left. fill out the address on the right. click the stamp to swap it.
                </p>
              </div>
            </>
          )}

          {isMobile && (
            <div style={{ textAlign: 'center', padding: '0 12px' }}>
              <div className="mono-label" style={{ marginBottom: 4 }}>
                STEP {step === 0 ? '01 · COMPOSE' : '02 · SIGN'}
              </div>
              <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 32, margin: 0, fontWeight: 700, lineHeight: 1 }}>
                {step === 0 ? 'write the message.' : 'doodle & address.'}
              </h2>
            </div>
          )}

          {/* Flip scene — scaled on small viewports */}
          <div className="flip-scene" style={{ width: W * scale, height: H * scale, position: 'relative' }}>
            <div style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: 'top left', transformStyle: 'preserve-3d' }}>
              <div className={`flip-card ${flipped ? 'flipped' : ''}`} style={{ width: W, height: H }}>
              <div className="flip-face">
                <PostcardFront
                  message={message} setMessage={setMessage}
                  subject={subject} setSubject={setSubject}
                  senderName={senderName} setSenderName={setSenderName}
                  fromLocation={fromLocation} setFromLocation={setFromLocation}
                  paperTone={tweaks.paperTone}
                  handwritingFont={tweaks.handwritingFont}
                  width={W} height={H}
                />
              </div>
              <div className="flip-face flip-back">
                <PostcardBack
                  width={W} height={H}
                  recipient={recipient} setRecipient={setRecipient}
                  addressLines={addressLines} setAddressLines={setAddressLines}
                  postalCode={postalCode} setPostalCode={setPostalCode}
                  strokes={strokes} setStrokes={setStrokesTracked}
                  stickers={stickers} setStickers={setStickers}
                  selectedStamp={selectedStamp}
                  onStampClick={() => setStampPickerOpen(!stampPickerOpen)}
                  paperTone={tweaks.paperTone}
                  handwritingFont={tweaks.handwritingFont}
                  tool={tool}
                  color={tool === 'sticker' ? currentSticker : penColor}
                  penSize={penSize}
                  stampAnimated={stampAnimated}
                />
                {stampPickerOpen && (
                  <StampPicker
                    selected={selectedStamp}
                    onSelect={changeStamp}
                    onClose={() => setStampPickerOpen(false)}
                  />
                )}
              </div>
            </div>
            </div>
          </div>

          {/* Drawing tools panel — only when on back */}
          {step === 1 && (
            <ToolsPanel
              isMobile={isMobile}
              tool={tool} setTool={setTool}
              penColor={penColor} setPenColor={setPenColor}
              penSize={penSize} setPenSize={setPenSize}
              currentSticker={currentSticker} setCurrentSticker={setCurrentSticker}
              onUndo={undo} onRedo={redo} onClear={clearAll}
              canUndo={strokeHistoryRef.current.past.length > 0}
              canRedo={strokeHistoryRef.current.future.length > 0}
            />
          )}

          {/* Tiny hint bottom */}
          {step === 0 && (
            <div style={{ position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)', fontFamily: 'Caveat, cursive', fontSize: 22, color: 'var(--ink-soft)' }}>
              when you're ready → flip it over →
            </div>
          )}
        </div>
      ) : (
        <ShareView
          postcardData={postcardData}
          onBack={() => setStep(1)}
          onViewRecipient={() => setShowRecipient(true)}
        />
      )}

      {showRecipient && (
        <RecipientView postcardData={postcardData} onClose={() => setShowRecipient(false)} />
      )}

      {/* Tweaks panel */}
      <TweaksPanel title="Tweaks">
        <TweakSection label="Paper" />
        <TweakRadio
          label="Paper style"
          value={tweaks.paperTone}
          options={[
            { value: 'kraft', label: 'Kraft' },
            { value: 'cream', label: 'Cream' },
            { value: 'airmail', label: 'Airmail' },
            { value: 'white', label: 'White' },
          ]}
          onChange={v => updateTweak('paperTone', v)}
        />
        <TweakSection label="Type" />
        <TweakSelect
          label="Handwriting font"
          value={tweaks.handwritingFont}
          options={HANDWRITING_FONTS}
          onChange={v => updateTweak('handwritingFont', v)}
        />
        <TweakSection label="Stamp" />
        <TweakSelect
          label="Default stamp"
          value={tweaks.defaultStamp}
          options={STAMPS.map(s => ({ value: s.id, label: s.name }))}
          onChange={v => updateTweak('defaultStamp', v)}
        />
      </TweaksPanel>
    </div>
  );
}

function Stepper({ step, setStep }) {
  const labels = ['write', 'sign', 'send'];
  return (
    <div className="stepper">
      {labels.map((l, i) => (
        <React.Fragment key={i}>
          <button
            onClick={() => setStep(i)}
            style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
          >
            <span className={`step-dot ${step === i ? 'active' : ''} ${step > i ? 'done' : ''}`}>{step > i ? '✓' : i + 1}</span>
            <span className="mono-label" style={{ opacity: step === i ? 1 : 0.5 }}>{l}</span>
          </button>
          {i < labels.length - 1 && <span className="step-line" />}
        </React.Fragment>
      ))}
    </div>
  );
}

function ToolsPanel({ tool, setTool, penColor, setPenColor, penSize, setPenSize, currentSticker, setCurrentSticker, onUndo, onRedo, onClear, canUndo, canRedo, isMobile }) {
  const panelStyle = isMobile ? {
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
          <svg width="18" height="18" viewBox="0 0 24 24"><path d="M3 21 L7 17 L17 7 L19 9 L9 19 L5 23 Z" fill="currentColor"/></svg>
        </ToolBtn>
        <ToolBtn active={tool === 'eraser'} onClick={() => setTool('eraser')} label="erase">
          <svg width="18" height="18" viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8"/></svg>
        </ToolBtn>
        <ToolBtn active={tool === 'sticker'} onClick={() => setTool('sticker')} label="sticker">
          <span style={{ fontSize: 15 }}>✿</span>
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
              <div style={{ width: 22, height: 22, display:'flex', alignItems:'center', justifyContent:'center' }}>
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
                ><div style={{ width: '80%', height: '80%', display:'flex', alignItems:'center', justifyContent:'center' }}><Comp /></div></button>
              );
            })}
          </div>
          <div className="mono-label" style={{ fontSize: 9, opacity: 0.55, marginBottom: 10 }}>
            tap card to place · drag to move · dbl-tap to remove
          </div>
        </>
      )}

      {/* Actions */}
      <div style={{ borderTop: '1px dashed rgba(42,36,28,0.25)', paddingTop: 10, marginTop: 10, display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr 1fr' : '1fr 1fr', gap: 6 }}>
        <button className="btn" style={{ padding: '6px 8px', fontSize: 10 }} onClick={onUndo} disabled={!canUndo}>↶ undo</button>
        <button className="btn" style={{ padding: '6px 8px', fontSize: 10 }} onClick={onRedo} disabled={!canRedo}>redo ↷</button>
        <button className="btn" style={{ padding: '6px 8px', fontSize: 10, gridColumn: isMobile ? 'auto' : '1 / -1' }} onClick={onClear}>clear</button>
      </div>
    </div>
  );
}

function ToolBtn({ active, onClick, children, label }) {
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
      <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{label}</span>
    </button>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(<App />);

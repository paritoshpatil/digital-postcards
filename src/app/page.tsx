'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Header from '@/components/ui/Header';
import ToolsPanel from '@/components/ui/ToolsPanel';
import ShareView from '@/components/ui/ShareView';
import RecipientOverlay from '@/components/ui/RecipientOverlay';
import PostcardCustomizer from '@/components/ui/PostcardCustomizer';
import PostcardFront from '@/components/postcard/PostcardFront';
import PostcardBack from '@/components/postcard/PostcardBack';
import StampPicker from '@/components/postcard/StampPicker';
import type { Stroke, PlacedSticker, PostcardData } from '@/lib/types';

function useViewport() {
  const [vp, setVp] = useState({ w: typeof window !== 'undefined' ? window.innerWidth : 1200, h: typeof window !== 'undefined' ? window.innerHeight : 800 });
  useEffect(() => {
    const onR = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onR);
    window.addEventListener('orientationchange', onR);
    return () => {
      window.removeEventListener('resize', onR);
      window.removeEventListener('orientationchange', onR);
    };
  }, []);
  return vp;
}

export default function CreatePage() {
  const [step, setStep] = useState(0);
  const flipped = step === 1;

  // Postcard state
  const [subject, setSubject] = useState('thinking of you');
  const [message, setMessage] = useState("Dear M,\n\nThe light here is the kind you used to talk about \u2014 slow, honey-colored, arriving through the kitchen window around four. I've been saving the quiet for you.\n\nWrite back when you can.");
  const [senderName, setSenderName] = useState('');
  const [fromLocation, setFromLocation] = useState('');
  const [recipient, setRecipient] = useState('');
  const [addressLines, setAddressLines] = useState(['', '', '']);
  const [postalCode, setPostalCode] = useState('');
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [stickers, setStickers] = useState<PlacedSticker[]>([]);
  const [selectedStamp, setSelectedStamp] = useState('tiger');
  const [stampAnimated, setStampAnimated] = useState(false);
  const [stampPickerOpen, setStampPickerOpen] = useState(false);

  // Customization
  const [paperTone, setPaperTone] = useState('kraft');
  const [handwritingFont, setHandwritingFont] = useState('Caveat');

  // Drawing tools
  const [tool, setTool] = useState('pen');
  const [penColor, setPenColor] = useState('#2a241c');
  const [penSize, setPenSize] = useState(2.5);
  const [currentSticker, setCurrentSticker] = useState('heart');

  // Undo/redo history for strokes
  const strokeHistoryRef = useRef<{ past: Stroke[][]; future: Stroke[][] }>({ past: [], future: [] });

  const setStrokesTracked = useCallback((updater: Stroke[] | ((prev: Stroke[]) => Stroke[])) => {
    setStrokes(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      if (next !== prev && next.length !== prev.length) {
        strokeHistoryRef.current.past.push(prev);
        if (strokeHistoryRef.current.past.length > 50) strokeHistoryRef.current.past.shift();
        strokeHistoryRef.current.future = [];
      }
      return next;
    });
  }, []);

  function undo() {
    const hist = strokeHistoryRef.current;
    if (hist.past.length === 0) return;
    const prev = hist.past.pop()!;
    setStrokes(current => {
      hist.future.push(current);
      return prev;
    });
  }

  function redo() {
    const hist = strokeHistoryRef.current;
    if (hist.future.length === 0) return;
    const next = hist.future.pop()!;
    setStrokes(current => {
      hist.past.push(current);
      return next;
    });
  }

  function clearAll() {
    strokeHistoryRef.current.past.push(strokes);
    strokeHistoryRef.current.future = [];
    setStrokes([]);
    setStickers([]);
  }

  function changeStamp(id: string) {
    setSelectedStamp(id);
    setStampAnimated(false);
    requestAnimationFrame(() => setStampAnimated(true));
    setStampPickerOpen(false);
  }

  // Save state
  const [saving, setSaving] = useState(false);
  const [slug, setSlug] = useState<string | null>(null);
  const [showRecipient, setShowRecipient] = useState(false);

  const postcardData: PostcardData = {
    subject, message, senderName, fromLocation,
    recipient, addressLines, postalCode,
    strokes, stickers, selectedStamp,
    paperTone, handwritingFont,
    date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(),
  };

  async function handleSave() {
    if (saving) return;
    setSaving(true);
    try {
      const res = await fetch('/api/postcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postcardData),
      });
      if (!res.ok) throw new Error('Failed to save');
      const data = await res.json();
      setSlug(data.slug);
      setStep(2);
    } catch (err) {
      console.error('Save failed:', err);
      alert('Failed to save postcard. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  function handleNext() {
    if (step === 0) {
      setStep(1);
    } else if (step === 1) {
      handleSave();
    }
  }

  function handleBack() {
    if (step === 1) setStep(0);
    else if (step === 2) setStep(1);
  }

  const vp = useViewport();
  const isMobile = vp.w < 760;
  const horizontalPad = isMobile ? 20 : 80;
  const reserveRight = isMobile ? 0 : (step === 1 ? 230 : 0);
  const reserveLeft = isMobile ? 0 : 260;
  const availW = Math.max(300, vp.w - horizontalPad * 2 - reserveRight - (isMobile ? 0 : reserveLeft));
  const availH = Math.max(260, vp.h - 220);
  const scale = Math.min(1, availW / 720, availH / 470);
  const W = 720, H = 470;

  const nextLabel = step === 0 ? 'flip it over \u2192' : 'generate link \u2192';

  return (
    <div style={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <Header
        step={step}
        setStep={setStep}
        isMobile={isMobile}
        onNext={handleNext}
        onBack={handleBack}
        nextLabel={nextLabel}
        saving={saving}
      />

      {step < 2 ? (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: isMobile ? '16px 12px 160px' : '40px 20px 80px',
          position: 'relative',
          gap: isMobile ? 12 : 0,
        }}>
          {/* Instruction copy — desktop only */}
          {!isMobile && (
            <>
              <div style={{ position: 'absolute', left: 40, top: 60, maxWidth: 220, display: step === 0 ? 'block' : 'none' }}>
                <div className="mono-label" style={{ marginBottom: 8 }}>STEP 01 &middot; COMPOSE</div>
                <h2 style={{ fontFamily: 'var(--font-caveat), cursive', fontSize: 44, margin: '0 0 10px', fontWeight: 700, lineHeight: 1 }}>
                  write the message.
                </h2>
                <p style={{ fontFamily: 'var(--font-space-mono), monospace', fontSize: 12, lineHeight: 1.6, color: 'var(--ink-soft)' }}>
                  take your time. short is fine. one true sentence beats a page of niceties.
                </p>
                <div style={{ marginTop: 20, fontFamily: 'var(--font-caveat), cursive', fontSize: 22, color: 'var(--ink-soft)', transform: 'rotate(-2deg)' }}>
                  {'\u2193'} try changing the subject too
                </div>
              </div>
              <div style={{ position: 'absolute', left: 40, top: 60, maxWidth: 220, display: step === 1 ? 'block' : 'none' }}>
                <div className="mono-label" style={{ marginBottom: 8 }}>STEP 02 &middot; SIGN</div>
                <h2 style={{ fontFamily: 'var(--font-caveat), cursive', fontSize: 44, margin: '0 0 10px', fontWeight: 700, lineHeight: 1 }}>
                  doodle &amp; address.
                </h2>
                <p style={{ fontFamily: 'var(--font-space-mono), monospace', fontSize: 12, lineHeight: 1.6, color: 'var(--ink-soft)' }}>
                  sign on the left. fill out the address on the right. click the stamp to swap it.
                </p>
              </div>
            </>
          )}

          {isMobile && (
            <div style={{ textAlign: 'center', padding: '0 12px' }}>
              <div className="mono-label" style={{ marginBottom: 4 }}>
                STEP {step === 0 ? '01 \u00B7 COMPOSE' : '02 \u00B7 SIGN'}
              </div>
              <h2 style={{ fontFamily: 'var(--font-caveat), cursive', fontSize: 32, margin: 0, fontWeight: 700, lineHeight: 1 }}>
                {step === 0 ? 'write the message.' : 'doodle & address.'}
              </h2>
            </div>
          )}

          {/* Flip scene */}
          <div className="flip-scene" style={{ width: W * scale, height: H * scale, position: 'relative' }}>
            <div style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: 'top left', transformStyle: 'preserve-3d' }}>
              <div className={`flip-card ${flipped ? 'flipped' : ''}`} style={{ width: W, height: H }}>
                <div className="flip-face">
                  <PostcardFront
                    message={message} setMessage={setMessage}
                    subject={subject} setSubject={setSubject}
                    senderName={senderName} setSenderName={setSenderName}
                    fromLocation={fromLocation} setFromLocation={setFromLocation}
                    paperTone={paperTone}
                    handwritingFont={handwritingFont}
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
                    paperTone={paperTone}
                    handwritingFont={handwritingFont}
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
                      isMobile={isMobile}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Customizer — step 0 only */}
          {step === 0 && (
            <PostcardCustomizer
              paperTone={paperTone}
              setPaperTone={setPaperTone}
              handwritingFont={handwritingFont}
              setHandwritingFont={setHandwritingFont}
              isMobile={isMobile}
            />
          )}

          {/* Drawing tools panel — step 1 only */}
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

          {/* Hint — step 0, desktop */}
          {step === 0 && !isMobile && (
            <div style={{ position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)', fontFamily: 'var(--font-caveat), cursive', fontSize: 22, color: 'var(--ink-soft)' }}>
              when you&apos;re ready {'\u2192'} flip it over {'\u2192'}
            </div>
          )}
        </div>
      ) : (
        slug && (
          <ShareView
            postcardData={postcardData}
            slug={slug}
            onBack={() => setStep(1)}
            onViewRecipient={() => setShowRecipient(true)}
          />
        )
      )}

      {showRecipient && (
        <RecipientOverlay postcardData={postcardData} onClose={() => setShowRecipient(false)} />
      )}
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import PostcardFront from '@/components/postcard/PostcardFront';
import PostcardBack from '@/components/postcard/PostcardBack';
import type { PostcardData } from '@/lib/types';

interface RecipientOverlayProps {
  postcardData: PostcardData;
  onClose?: () => void;
  isFullPage?: boolean;
}

export default function RecipientOverlay({ postcardData, onClose, isFullPage }: RecipientOverlayProps) {
  const [flipped, setFlipped] = useState(false);
  const [dims, setDims] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const measure = () => setDims({ w: window.innerWidth, h: window.innerHeight });
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('orientationchange', measure);
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('orientationchange', measure);
    };
  }, []);

  const W = 720, H = 470;
  // Reserve ~200px vertical space for heading + footer text
  const availW = dims ? Math.min(dims.w - 40, 720) : 720;
  const availH = dims ? Math.max(200, dims.h - 200) : 470;
  const scale = dims ? Math.min(1, availW / W, availH / H) : 1;

  return (
    <div style={{
      position: isFullPage ? 'fixed' : 'fixed',
      inset: 0, zIndex: 100,
      background: 'rgba(30,24,16,0.85)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexDirection: 'column', gap: 30,
      backdropFilter: 'blur(6px)',
      opacity: dims ? 1 : 0,
      transition: 'opacity 0.3s ease',
    }}>
      {onClose && (
        <div style={{ position: 'absolute', top: 28, left: 32, right: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="mono-label" style={{ color: '#f3e8d0', opacity: 0.7 }}>RECIPIENT VIEW</div>
          <button className="btn" style={{ color: '#f3e8d0', borderColor: '#f3e8d0' }} onClick={onClose}>close preview</button>
        </div>
      )}

      <div style={{ textAlign: 'center', marginBottom: 10 }}>
        <div style={{ fontFamily: 'var(--font-caveat), cursive', fontSize: 40, color: '#f3e8d0', fontWeight: 700 }}>
          you&apos;ve got post.
        </div>
        <div className="mono-label" style={{ color: '#f3e8d0', opacity: 0.6, marginTop: 4 }}>
          {flipped ? 'click to flip back' : 'click the card to flip'}
        </div>
      </div>

      <div
        className="flip-scene wobble-on-hover"
        style={{ width: W * scale, height: H * scale, cursor: 'pointer', position: 'relative' }}
        onClick={() => setFlipped(!flipped)}
      >
        <div style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: 'top left', transformStyle: 'preserve-3d' }}>
          <div className={`flip-card ${flipped ? 'flipped' : ''}`} style={{ width: W, height: H }}>
            <div className="flip-face">
              <PostcardFront
                message={postcardData.message}
                subject={postcardData.subject}
                senderName={postcardData.senderName}
                fromLocation={postcardData.fromLocation}
                paperTone={postcardData.paperTone}
                handwritingFont={postcardData.handwritingFont}
                readOnly
                animate={!flipped}
                width={W} height={H}
                date={postcardData.date}
              />
            </div>
            <div className="flip-face flip-back">
              <PostcardBack
                width={W} height={H}
                recipient={postcardData.recipient}
                addressLines={postcardData.addressLines}
                postalCode={postcardData.postalCode}
                strokes={postcardData.strokes}
                stickers={postcardData.stickers}
                selectedStamp={postcardData.selectedStamp}
                paperTone={postcardData.paperTone}
                handwritingFont={postcardData.handwritingFont}
                readOnly
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mono-label" style={{ color: '#f3e8d0', opacity: 0.5, marginTop: 10 }}>
        {'\u2190'} from: {postcardData.senderName || 'anonymous'}
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import PostcardFront from '@/components/postcard/PostcardFront';
import PostcardBack from '@/components/postcard/PostcardBack';
import ScaledCard from './ScaledCard';
import type { PostcardData } from '@/lib/types';

interface ShareViewProps {
  postcardData: PostcardData;
  slug: string;
  onBack: () => void;
  onViewRecipient: () => void;
}

export default function ShareView({ postcardData, slug, onBack, onViewRecipient }: ShareViewProps) {
  const [copied, setCopied] = useState(false);

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
  const url = `${baseUrl}/p/${slug}`;

  function copy() {
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div style={{ maxWidth: 880, margin: '0 auto', padding: 'clamp(20px, 6vw, 60px) clamp(16px, 5vw, 40px)' }}>
      <div style={{ textAlign: 'center', marginBottom: 'clamp(24px, 5vw, 36px)' }}>
        <div className="mono-label" style={{ marginBottom: 10 }}>STEP 03 &middot; SHARE</div>
        <h1 style={{ fontFamily: 'var(--font-caveat), cursive', fontSize: 'clamp(40px, 9vw, 60px)', margin: 0, fontWeight: 700 }} className="scribble-underline">
          it&apos;s in the post.
        </h1>
        <div style={{ marginTop: 14, fontFamily: 'var(--font-space-mono), monospace', fontSize: 12, color: 'var(--ink-soft)' }}>
          a shareable link has been generated &mdash; hand it off however you like.
        </div>
      </div>

      <div style={{
        background: '#f3e8d0',
        border: '1.5px solid var(--ink)',
        borderRadius: 6,
        padding: 'clamp(20px, 4vw, 32px)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: 'clamp(20px, 4vw, 40px)',
        alignItems: 'center',
        boxShadow: '0 30px 50px -30px rgba(0,0,0,0.4)',
      }}>
        <div>
          <div className="mono-label" style={{ marginBottom: 10 }}>YOUR LINK</div>
          <div style={{
            fontFamily: 'var(--font-space-mono), monospace',
            fontSize: 18, fontWeight: 700,
            padding: '14px 18px',
            background: '#e8d5a9',
            border: '1px dashed var(--ink)',
            borderRadius: 3,
            wordBreak: 'break-all',
            marginBottom: 14,
          }}>
            {url}
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn primary" onClick={copy}>
              {copied ? '\u2713 copied!' : 'copy link'}
            </button>
            <button className="btn" onClick={onViewRecipient}>preview recipient</button>
            <button className="btn" onClick={onBack}>keep editing</button>
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div className="qr-box">
            <QRCodeSVG
              value={url}
              size={180}
              bgColor="#f3e8d0"
              fgColor="#2a241c"
              level="L"
            />
          </div>
          <div className="mono-label" style={{ marginTop: 10 }}>SCAN TO OPEN</div>
        </div>
      </div>

      {/* Mini preview */}
      <div style={{ marginTop: 50 }}>
        <div className="mono-label" style={{ marginBottom: 18, textAlign: 'center' }}>&middot; postcard preview &middot;</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 'clamp(16px, 4vw, 40px)', flexWrap: 'wrap', alignItems: 'flex-start', textAlign: 'left' }}>
          <ScaledCard rotate={-1.5}>
            <PostcardFront
              message={postcardData.message}
              subject={postcardData.subject}
              senderName={postcardData.senderName}
              fromLocation={postcardData.fromLocation}
              paperTone={postcardData.paperTone}
              handwritingFont={postcardData.handwritingFont}
              readOnly
              width={720} height={470}
              date={postcardData.date}
            />
          </ScaledCard>
          <ScaledCard rotate={1.5}>
            <PostcardBack
              width={720} height={470}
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
          </ScaledCard>
        </div>
      </div>
    </div>
  );
}

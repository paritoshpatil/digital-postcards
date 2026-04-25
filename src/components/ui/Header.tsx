'use client';

import Stepper from './Stepper';

interface HeaderProps {
  step: number;
  setStep: (s: number) => void;
  isMobile: boolean;
  onNext: () => void;
  onBack: () => void;
  nextLabel: string;
  saving?: boolean;
}

export default function Header({ step, setStep, isMobile, onNext, onBack, nextLabel, saving }: HeaderProps) {
  return (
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
            <rect x="3" y="8" width="22" height="14" rx="1" fill="none" stroke="#2a241c" strokeWidth="1.5" />
            <path d="M 4 9 L 14 16 L 24 9" fill="none" stroke="#2a241c" strokeWidth="1.5" />
            <path d="M 18 4 L 22 6 L 18 7 Z" fill="#a63b2d" stroke="#2a241c" strokeWidth="0.8" />
          </svg>
          <span className="brand" style={{ fontSize: isMobile ? 24 : 28 }}>postcards</span>
          {!isMobile && <span className="mono-label" style={{ marginLeft: 10, opacity: 0.5 }}>/ send something by hand</span>}
        </div>
        {isMobile && (
          <div style={{ display: 'flex', gap: 8 }}>
            {step > 0 && <button className="btn" style={{ padding: '8px 12px', fontSize: 11 }} onClick={onBack}>back</button>}
            {step < 2 && (
              <button className="btn primary" style={{ padding: '8px 12px', fontSize: 11 }} onClick={onNext} disabled={saving}>
                {saving ? 'saving...' : (step === 0 ? 'flip \u2192' : 'send \u2192')}
              </button>
            )}
          </div>
        )}
      </div>

      <Stepper step={step} setStep={setStep} />

      {!isMobile && (
        <div style={{ display: 'flex', gap: 10 }}>
          {step > 0 && <button className="btn" onClick={onBack}>back</button>}
          {step < 2 && (
            <button className="btn primary" onClick={onNext} disabled={saving}>
              {saving ? 'saving...' : nextLabel}
            </button>
          )}
        </div>
      )}
    </header>
  );
}

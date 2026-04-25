'use client';

import React from 'react';

interface StepperProps {
  step: number;
  setStep: (s: number) => void;
}

export default function Stepper({ step, setStep }: StepperProps) {
  const labels = ['write', 'sign', 'send'];
  return (
    <div className="stepper">
      {labels.map((l, i) => (
        <React.Fragment key={i}>
          <button
            onClick={() => setStep(i)}
            style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
          >
            <span className={`step-dot ${step === i ? 'active' : ''} ${step > i ? 'done' : ''}`}>
              {step > i ? '\u2713' : i + 1}
            </span>
            <span className="mono-label" style={{ opacity: step === i ? 1 : 0.5 }}>{l}</span>
          </button>
          {i < labels.length - 1 && <span className="step-line" />}
        </React.Fragment>
      ))}
    </div>
  );
}

'use client';

import { STAMPS } from '@/components/stamps';

interface StampPickerProps {
  selected: string;
  onSelect: (id: string) => void;
  onClose: () => void;
  isMobile: boolean;
}

export default function StampPicker({ selected, onSelect, onClose, isMobile }: StampPickerProps) {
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div className="mono-label" style={{ opacity: 1, fontSize: 11 }}>Pick a stamp</div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', color: 'var(--ink)', padding: 0, lineHeight: 1 }}>&times;</button>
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
              <div className="mono-label" style={{ marginTop: 4, fontSize: 9, textAlign: 'center' }}>{stamp.name}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

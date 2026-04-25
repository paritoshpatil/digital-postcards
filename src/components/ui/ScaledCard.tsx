'use client';

import { useState, useEffect } from 'react';

interface ScaledCardProps {
  rotate?: number;
  children: React.ReactNode;
}

export default function ScaledCard({ rotate = 0, children }: ScaledCardProps) {
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    function compute() {
      const maxW = Math.min(window.innerWidth - 48, 420);
      setScale(Math.max(0.28, Math.min(0.58, maxW / 720)));
    }
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, []);

  return (
    <div style={{ width: 720 * scale, height: 470 * scale, transform: `rotate(${rotate}deg)`, transformOrigin: 'center center' }}>
      <div style={{ width: 720, height: 470, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        {children}
      </div>
    </div>
  );
}

'use client';

import { useRef, useEffect } from 'react';
import type { Stroke, PlacedSticker } from '@/lib/types';
import { HAND_STICKERS } from '@/components/stickers';

interface DrawingPlaybackProps {
  width: number;
  height: number;
  strokes: Stroke[];
  stickers: PlacedSticker[];
}

function drawStrokePartial(ctx: CanvasRenderingContext2D, stroke: Stroke, upTo: number) {
  const pts = stroke.points.slice(0, upTo);
  if (pts.length < 1) return;
  ctx.save();
  if (stroke.tool === 'eraser') {
    ctx.globalCompositeOperation = 'destination-out';
  } else {
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = stroke.color;
  }
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = stroke.size;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i].x + pts[i + 1].x) / 2;
    const my = (pts[i].y + pts[i + 1].y) / 2;
    ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
  }
  if (pts.length >= 2) ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
  ctx.stroke();
  ctx.restore();
}

export default function DrawingPlayback({ width, height, strokes, stickers }: DrawingPlaybackProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);
    strokes.forEach(stroke => drawStrokePartial(ctx, stroke, stroke.points.length));
  }, [strokes, width, height]);

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0 }} />
      {stickers.map(s => {
        const def = HAND_STICKERS.find(x => x.id === s.stickerId);
        const Comp = def?.Comp;
        return (
          <div key={s.id} className="placed-sticker"
            style={{ left: s.x, top: s.y, '--r': s.rotation + 'deg', cursor: 'default' } as React.CSSProperties}>
            {Comp ? <Comp /> : null}
          </div>
        );
      })}
    </div>
  );
}

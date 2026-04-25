'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import type { Stroke, PlacedSticker } from '@/lib/types';
import { HAND_STICKERS } from '@/components/stickers';

interface DrawingCanvasProps {
  width: number;
  height: number;
  strokes: Stroke[];
  setStrokes: (updater: Stroke[] | ((prev: Stroke[]) => Stroke[])) => void;
  stickers: PlacedSticker[];
  setStickers: (updater: PlacedSticker[] | ((prev: PlacedSticker[]) => PlacedSticker[])) => void;
  tool: string;
  color: string;
  size: number;
}

function drawStroke(ctx: CanvasRenderingContext2D, stroke: Stroke) {
  if (!stroke.points || stroke.points.length < 1) return;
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

  const pts = stroke.points;
  if (pts.length < 2) {
    ctx.beginPath();
    ctx.arc(pts[0].x, pts[0].y, stroke.size / 2, 0, Math.PI * 2);
    ctx.fillStyle = stroke.tool === 'eraser' ? '#000' : stroke.color;
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length - 1; i++) {
      const midX = (pts[i].x + pts[i + 1].x) / 2;
      const midY = (pts[i].y + pts[i + 1].y) / 2;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
    }
    ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
    ctx.stroke();
  }
  ctx.restore();
}

export default function DrawingCanvas({
  width, height, strokes, setStrokes,
  stickers, setStickers, tool, color, size,
}: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const drawingRef = useRef(false);
  const currentStrokeRef = useRef<Stroke | null>(null);
  const [draggingSticker, setDraggingSticker] = useState<number | null>(null);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    strokes.forEach(stroke => drawStroke(ctx, stroke));
  }, [strokes]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      redraw();
    }
  }, [width, height, redraw]);

  useEffect(() => { redraw(); }, [strokes, redraw]);

  function getPoint(e: React.PointerEvent) {
    const rect = canvasRef.current!.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    return { x, y };
  }

  function onPointerDown(e: React.PointerEvent) {
    if (tool === 'sticker') return;
    e.preventDefault();
    canvasRef.current!.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getPoint(e);
    currentStrokeRef.current = {
      tool: tool as 'pen' | 'eraser',
      color,
      size,
      points: [pt],
    };
    const ctx = canvasRef.current!.getContext('2d');
    if (ctx) drawStroke(ctx, currentStrokeRef.current);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!drawingRef.current || !currentStrokeRef.current) return;
    const pt = getPoint(e);
    const points = currentStrokeRef.current.points;
    const last = points[points.length - 1];
    if (Math.hypot(pt.x - last.x, pt.y - last.y) < 1) return;
    points.push(pt);
    const ctx = canvasRef.current!.getContext('2d');
    if (ctx) drawStroke(ctx, currentStrokeRef.current);
  }

  function onPointerUp() {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    const stroke = currentStrokeRef.current;
    currentStrokeRef.current = null;
    if (stroke && stroke.points.length > 0) {
      setStrokes((prev: Stroke[]) => [...prev, stroke]);
    }
  }

  function onCanvasClick(e: React.MouseEvent) {
    if (tool !== 'sticker' || !color) return;
    const rect = containerRef.current!.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotation = (Math.random() - 0.5) * 30;
    setStickers((prev: PlacedSticker[]) => [...prev, {
      id: Date.now() + Math.random(),
      stickerId: color,
      x, y, rotation,
    }]);
  }

  // Sticker dragging
  function onStickerDown(e: React.PointerEvent, sticker: PlacedSticker) {
    e.stopPropagation();
    setDraggingSticker(sticker.id);
  }

  useEffect(() => {
    if (!draggingSticker) return;
    function move(e: PointerEvent) {
      const rect = containerRef.current!.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setStickers((prev: PlacedSticker[]) => prev.map(s => s.id === draggingSticker ? { ...s, x, y } : s));
    }
    function up() { setDraggingSticker(null); }
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
  }, [draggingSticker, setStickers]);

  const cursorClass = tool === 'eraser' ? 'cursor-eraser' : (tool === 'sticker' ? '' : 'cursor-pen');

  return (
    <div
      ref={containerRef}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'auto' }}
      onClick={onCanvasClick}
    >
      <canvas
        ref={canvasRef}
        className={`draw-canvas ${cursorClass}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: tool === 'sticker' ? 'none' : 'auto' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      />
      {stickers.map(s => {
        const def = HAND_STICKERS.find(x => x.id === s.stickerId);
        const Comp = def?.Comp;
        return (
          <div
            key={s.id}
            className="placed-sticker"
            style={{ left: s.x, top: s.y, '--r': s.rotation + 'deg' } as React.CSSProperties}
            onPointerDown={(e) => onStickerDown(e, s)}
            onDoubleClick={() => setStickers((prev: PlacedSticker[]) => prev.filter(x => x.id !== s.id))}
            title="drag to move, double-click to remove"
          >
            {Comp ? <Comp /> : null}
          </div>
        );
      })}
    </div>
  );
}

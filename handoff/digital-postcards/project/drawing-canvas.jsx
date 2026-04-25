// Drawing canvas with pen, eraser, colors, undo/redo, stickers
const { useRef, useEffect, useState, useCallback } = React;

function DrawingCanvas({ width, height, strokes, setStrokes, stickers, setStickers, tool, color, size, onInteract }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const drawingRef = useRef(false);
  const currentStrokeRef = useRef(null);
  const [draggingSticker, setDraggingSticker] = useState(null);

  // Redraw all strokes
  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    strokes.forEach(stroke => {
      drawStroke(ctx, stroke);
    });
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
    ctx.scale(dpr, dpr);
    redraw();
  }, [width, height, redraw]);

  useEffect(() => { redraw(); }, [strokes, redraw]);

  function drawStroke(ctx, stroke) {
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

    // Smooth quadratic curve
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

  function getPoint(e) {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = (e.clientX ?? e.touches?.[0]?.clientX) - rect.left;
    const y = (e.clientY ?? e.touches?.[0]?.clientY) - rect.top;
    return { x, y };
  }

  function onPointerDown(e) {
    if (tool === 'sticker') return;
    e.preventDefault();
    canvasRef.current.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getPoint(e);
    currentStrokeRef.current = {
      tool, color, size,
      points: [pt],
    };
    // Draw first point
    const ctx = canvasRef.current.getContext('2d');
    drawStroke(ctx, currentStrokeRef.current);
    onInteract?.();
  }

  function onPointerMove(e) {
    if (!drawingRef.current || !currentStrokeRef.current) return;
    const pt = getPoint(e);
    const points = currentStrokeRef.current.points;
    const last = points[points.length - 1];
    if (Math.hypot(pt.x - last.x, pt.y - last.y) < 1) return;
    points.push(pt);
    // Incremental draw
    const ctx = canvasRef.current.getContext('2d');
    drawStroke(ctx, currentStrokeRef.current);
  }

  function onPointerUp(e) {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    const stroke = currentStrokeRef.current;
    currentStrokeRef.current = null;
    if (stroke && stroke.points.length > 0) {
      setStrokes(prev => [...prev, stroke]);
    }
  }

  function onCanvasClick(e) {
    if (tool !== 'sticker' || !color) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotation = (Math.random() - 0.5) * 30;
    // color holds stickerId when tool === 'sticker'
    setStickers(prev => [...prev, { id: Date.now() + Math.random(), stickerId: color, x, y, rotation }]);
    onInteract?.();
  }

  // Sticker dragging
  function onStickerDown(e, sticker) {
    e.stopPropagation();
    setDraggingSticker(sticker.id);
  }
  useEffect(() => {
    if (!draggingSticker) return;
    function move(e) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setStickers(prev => prev.map(s => s.id === draggingSticker ? { ...s, x, y } : s));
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
        const def = window.HAND_STICKERS?.find(x => x.id === s.stickerId);
        const Comp = def?.Comp;
        return (
          <div
            key={s.id}
            className="placed-sticker"
            style={{ left: s.x, top: s.y, '--r': s.rotation + 'deg' }}
            onPointerDown={(e) => onStickerDown(e, s)}
            onDoubleClick={() => setStickers(prev => prev.filter(x => x.id !== s.id))}
            title="drag to move, double-click to remove"
          >
            {Comp ? <Comp /> : s.emoji}
          </div>
        );
      })}
    </div>
  );
}

// Render strokes + stickers for read-only view
function DrawingPlayback({ width, height, strokes, stickers, animate }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    if (!animate) {
      strokes.forEach(stroke => drawStrokeFull(ctx, stroke));
      return;
    }

    // Animate: play each stroke over time
    ctx.clearRect(0, 0, width, height);
    let cancelled = false;
    let strokeIdx = 0, pointIdx = 0;
    function frame() {
      if (cancelled) return;
      if (strokeIdx >= strokes.length) return;
      const stroke = strokes[strokeIdx];
      if (!stroke.points || stroke.points.length === 0) { strokeIdx++; pointIdx = 0; requestAnimationFrame(frame); return; }
      const step = Math.max(1, Math.floor(stroke.points.length / 30));
      pointIdx = Math.min(stroke.points.length, pointIdx + step);
      drawStrokePartial(ctx, stroke, pointIdx);
      if (pointIdx >= stroke.points.length) { strokeIdx++; pointIdx = 0; }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    return () => { cancelled = true; };
  }, [strokes, width, height, animate]);

  function drawStrokeFull(ctx, stroke) {
    drawStrokePartial(ctx, stroke, stroke.points.length);
  }
  function drawStrokePartial(ctx, stroke, upTo) {
    const pts = stroke.points.slice(0, upTo);
    if (pts.length < 1) return;
    ctx.save();
    if (stroke.tool === 'eraser') ctx.globalCompositeOperation = 'destination-out';
    else { ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = stroke.color; }
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = stroke.size;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i].x + pts[i+1].x) / 2;
      const my = (pts[i].y + pts[i+1].y) / 2;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
    }
    if (pts.length >= 2) ctx.lineTo(pts[pts.length-1].x, pts[pts.length-1].y);
    ctx.stroke();
    ctx.restore();
  }

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0 }} />
      {stickers.map(s => {
        const def = window.HAND_STICKERS?.find(x => x.id === s.stickerId);
        const Comp = def?.Comp;
        return (
          <div key={s.id} className="placed-sticker"
            style={{ left: s.x, top: s.y, '--r': s.rotation + 'deg', cursor: 'default' }}>
            {Comp ? <Comp /> : s.emoji}
          </div>
        );
      })}
    </div>
  );
}

Object.assign(window, { DrawingCanvas, DrawingPlayback });

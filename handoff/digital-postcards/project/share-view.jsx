// Share view — fake URL, copy, QR, preview
const { useState: useStateShare, useMemo: useMemoShare } = React;

function makeQRDataUrl(text, size = 180) {
  // Simple deterministic "QR-like" visual (not a real QR) — fits the hand-drawn prototype tone
  // 21x21 grid deterministic from text hash
  const grid = 21;
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  function rnd(n) { h = (h * 1103515245 + 12345 + n) >>> 0; return (h >>> 8) & 0xff; }

  const cells = [];
  for (let y = 0; y < grid; y++) {
    for (let x = 0; x < grid; x++) {
      // Finder patterns
      const inFinder = (fx, fy) => x >= fx && x < fx+7 && y >= fy && y < fy+7;
      const finderFill = (fx, fy) => {
        if ((x === fx || x === fx+6 || y === fy || y === fy+6) && inFinder(fx,fy)) return true;
        if (x >= fx+2 && x <= fx+4 && y >= fy+2 && y <= fy+4) return true;
        return false;
      };
      if (inFinder(0,0)) cells.push(finderFill(0,0) ? 1 : 0);
      else if (inFinder(14,0)) cells.push(finderFill(14,0) ? 1 : 0);
      else if (inFinder(0,14)) cells.push(finderFill(0,14) ? 1 : 0);
      else cells.push(rnd(x * 31 + y) > 128 ? 1 : 0);
    }
  }
  const cell = size / grid;
  let rects = '';
  cells.forEach((c, i) => {
    if (!c) return;
    const x = (i % grid) * cell;
    const y = Math.floor(i / grid) * cell;
    rects += `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${cell.toFixed(2)}" height="${cell.toFixed(2)}" fill="#2a241c"/>`;
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="100%" height="100%" fill="#f3e8d0"/>${rects}</svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function ShareView({ postcardData, onBack, onViewRecipient }) {
  const [copied, setCopied] = useStateShare(false);
  const slug = useMemoShare(() => {
    const words = ['paper', 'ink', 'linen', 'dust', 'plum', 'cedar', 'moth', 'lark', 'harbor', 'tide', 'fern', 'attic', 'brass', 'lantern'];
    let h = 0;
    const str = JSON.stringify(postcardData || {});
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    return `${words[h % words.length]}-${words[(h >> 4) % words.length]}-${(h % 900 + 100)}`;
  }, [postcardData]);

  const url = `postcards.co/${slug}`;
  const qr = useMemoShare(() => makeQRDataUrl(url, 180), [url]);

  function copy() {
    navigator.clipboard?.writeText('https://' + url).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div style={{ maxWidth: 880, margin: '0 auto', padding: 'clamp(20px, 6vw, 60px) clamp(16px, 5vw, 40px)' }}>
      <div style={{ textAlign: 'center', marginBottom: 'clamp(24px, 5vw, 36px)' }}>
        <div className="mono-label" style={{ marginBottom: 10 }}>STEP 03 · SHARE</div>
        <h1 style={{ fontFamily: 'Caveat, cursive', fontSize: 'clamp(40px, 9vw, 60px)', margin: 0, fontWeight: 700 }} className="scribble-underline">
          it's in the post.
        </h1>
        <div style={{ marginTop: 14, fontFamily: 'Space Mono, monospace', fontSize: 12, color: 'var(--ink-soft)' }}>
          a shareable link has been generated — hand it off however you like.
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
            fontFamily: 'Space Mono, monospace',
            fontSize: 18, fontWeight: 700,
            padding: '14px 18px',
            background: '#e8d5a9',
            border: '1px dashed var(--ink)',
            borderRadius: 3,
            wordBreak: 'break-all',
            marginBottom: 14,
          }}>
            https://{url}
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn primary" onClick={copy}>
              {copied ? '✓ copied!' : 'copy link'}
            </button>
            <button className="btn" onClick={onViewRecipient}>preview recipient</button>
            <button className="btn" onClick={onBack}>keep editing</button>
          </div>
          <div style={{ marginTop: 20, fontFamily: 'Caveat, cursive', fontSize: 20, color: 'var(--ink-soft)', lineHeight: 1.2 }}>
            psst — this is a prototype link. real send coming soon.
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div className="qr-box">
            <img src={qr} alt="QR" width={180} height={180} style={{ display: 'block' }} />
          </div>
          <div className="mono-label" style={{ marginTop: 10 }}>SCAN TO OPEN</div>
        </div>
      </div>

      {/* Mini preview */}
      <div style={{ marginTop: 50, textAlign: 'center' }}>
        <div className="mono-label" style={{ marginBottom: 18 }}>· postcard preview ·</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 'clamp(16px, 4vw, 40px)', flexWrap: 'wrap', alignItems: 'flex-start' }}>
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

// Renders a full-size card scaled down — keeps absolute-positioned internals intact.
function ScaledCard({ rotate = 0, children }) {
  const [scale, setScale] = useStateShare(0.5);
  const wrapRef = React.useRef(null);
  React.useEffect(() => {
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

Object.assign(window, { ShareView, makeQRDataUrl });

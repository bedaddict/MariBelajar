import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiRefreshCw, FiVolume2, FiVolumeX } from 'react-icons/fi';
import { useSandAudio } from '../hooks/useSandAudio';
import { AppLink } from './AppRouter';

const traceGuides = [
  { id: '1', label: '1', name: 'Angka Satu', hint: 'Tarik garis lurus dari atas ke bawah' },
  { id: '2', label: '2', name: 'Angka Dua', hint: 'Lengkung ke kanan, turun miring, lalu datar' },
  { id: '3', label: '3', name: 'Angka Tiga', hint: 'Buat dua lengkungan lembut ke kanan' },
  { id: '+', label: '+', name: 'Tanda Tambah', hint: 'Garis tegak dulu, lalu garis mendatar' },
  { id: '−', label: '−', name: 'Tanda Kurang', hint: 'Tarik satu garis mendatar yang tenang' },
];

function drawSandRegion(ctx, fullWidth, fullHeight, startX = 0, endX = fullWidth) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(startX, 0, Math.max(0, endX - startX), fullHeight);
  ctx.clip();

  const grad = ctx.createLinearGradient(0, 0, fullWidth, fullHeight);
  grad.addColorStop(0, '#f5e7c6');
  grad.addColorStop(0.5, '#eedab0');
  grad.addColorStop(1, '#e6cc98');
  ctx.fillStyle = grad;
  ctx.fillRect(startX, 0, Math.max(0, endX - startX), fullHeight);

  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const grainCount = Math.floor((fullWidth * heightSafe(fullHeight)) / 52);
  for (let i = 0; i < grainCount; i += 1) {
    const x = rand() * fullWidth;
    const y = rand() * fullHeight;
    const r = rand() > 0.7 ? 1.35 : 0.85;
    const isDark = rand() > 0.5;
    if (x < startX - 2 || x > endX + 2) continue;
    ctx.fillStyle = isDark
      ? 'rgba(148, 114, 62, 0.14)'
      : 'rgba(255, 251, 240, 0.34)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function heightSafe(h) {
  return Math.max(1, h);
}

function Hero() {
  const [activeGuideId, setActiveGuideId] = useState('1');
  const [hasDrawn, setHasDrawn] = useState(false);
  const [isSweeping, setIsSweeping] = useState(false);
  const [sweepProgress, setSweepProgress] = useState(-0.1);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const rafRef = useRef(null);

  const { updateGrain, silence, playSweep } = useSandAudio(soundEnabled);

  const activeGuide = traceGuides.find((item) => item.id === activeGuideId) || traceGuides[0];

  const resetCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(260, Math.round(rect.width));
    const height = Math.max(220, Math.round(rect.height));

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawSandRegion(ctx, width, height, 0, width);
    setHasDrawn(false);
  }, []);

  useEffect(() => {
    resetCanvas();
    window.addEventListener('resize', resetCanvas);
    return () => {
      window.removeEventListener('resize', resetCanvas);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [resetCanvas]);

  const getPointerPos = (event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  };

  /* Seamless radial sand-carving stamp so strokes never show segment caps */
  const stampSandPoint = (ctx, x, y) => {
    // Soft displaced sand rim highlight
    const rimGrad = ctx.createRadialGradient(x + 1.5, y + 2, 6, x + 1.5, y + 2, 16);
    rimGrad.addColorStop(0, 'rgba(255, 250, 236, 0.24)');
    rimGrad.addColorStop(1, 'rgba(255, 250, 236, 0)');
    ctx.fillStyle = rimGrad;
    ctx.beginPath();
    ctx.arc(x + 1.5, y + 2, 16, 0, Math.PI * 2);
    ctx.fill();

    // Recessed warm shadow & carved trough
    const grooveGrad = ctx.createRadialGradient(x, y, 2, x, y, 12);
    grooveGrad.addColorStop(0, 'rgba(182, 141, 82, 0.52)');
    grooveGrad.addColorStop(0.55, 'rgba(164, 123, 66, 0.34)');
    grooveGrad.addColorStop(1, 'rgba(164, 123, 66, 0)');
    ctx.fillStyle = grooveGrad;
    ctx.beginPath();
    ctx.arc(x, y, 12, 0, Math.PI * 2);
    ctx.fill();
  };

  const carveStroke = (from, to) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.hypot(dx, dy);
    const stepSize = 3;
    const steps = Math.max(1, Math.ceil(dist / stepSize));

    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      stampSandPoint(ctx, from.x + dx * t, from.y + dy * t);
    }

    return dist;
  };

  const handlePointerDown = (event) => {
    if (isSweeping) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const pos = getPointerPos(event);
    isDrawingRef.current = true;
    lastPointRef.current = pos;
    carveStroke(pos, { x: pos.x + 0.5, y: pos.y + 0.5 });
    updateGrain(6);
    setHasDrawn(true);
  };

  const handlePointerMove = (event) => {
    if (!isDrawingRef.current || !lastPointRef.current || isSweeping) return;
    const pos = getPointerPos(event);
    const dist = carveStroke(lastPointRef.current, pos) || 0;
    if (dist > 0.5) {
      updateGrain(dist);
    }
    lastPointRef.current = pos;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
    silence();
  };

  const sweepSand = (nextGuideId) => {
    if (isSweeping) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const rect = canvas?.getBoundingClientRect();

    if (!canvas || !ctx || !rect) {
      resetCanvas();
      if (nextGuideId) setActiveGuideId(nextGuideId);
      return;
    }

    const width = Math.max(260, Math.round(rect.width));
    const height = Math.max(220, Math.round(rect.height));
    const duration = 620;
    let startTime = null;
    let lastWipedX = 0;

    setIsSweeping(true);
    setSweepProgress(0);
    playSweep();

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const raw = Math.min(1, (timestamp - startTime) / duration);
      const eased = raw < 0.5
        ? 2 * raw * raw
        : 1 - ((-2 * raw + 2) ** 2) / 2;

      setSweepProgress(eased);

      const currentX = eased * (width + 28);
      if (currentX > lastWipedX) {
        drawSandRegion(ctx, width, height, Math.max(0, lastWipedX - 2), Math.min(width, currentX));
        lastWipedX = currentX;
      }

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        drawSandRegion(ctx, width, height, 0, width);
        setHasDrawn(false);
        if (nextGuideId) setActiveGuideId(nextGuideId);
        setIsSweeping(false);
        setSweepProgress(-0.1);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  return (
    <section className="hero-studio" aria-label="Mari Belajar 123">
      <div className="container hero-grid">
        <div className="hero-copy-col">
          <h1>Belajar angka dengan cara yang menyenangkan.</h1>
          <p className="hero-lead">
            Platform pembelajaran inklusif yang dirancang khusus untuk mendukung pengidap
            disleksia, memudahkan belajar dengan cara yang unik dan menyenangkan.
          </p>
          <div className="hero-cta-row">
            <AppLink className="btn btn-primary" href="/mengenal-angka.html">
              <span>Mulai belajar angka</span>
              <FiArrowRight size={18} aria-hidden="true" />
            </AppLink>
            <AppLink className="btn btn-secondary" href="/berhitung.html">
              <span>Latihan berhitung</span>
            </AppLink>
          </div>
        </div>

        <motion.div
          className="montessori-board sand-studio-card"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="board-top-bar">
            <div>
              <h2 className="board-word-title">Papan Pasir Montessori</h2>
              <p className="board-word-sub">{activeGuide.hint}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
              <button
                type="button"
                className="audio-pill-btn"
                style={{ padding: '8px 12px' }}
                onClick={() => setSoundEnabled((prev) => !prev)}
                aria-pressed={soundEnabled}
                aria-label={soundEnabled ? 'Matikan suara pasir' : 'Nyalakan suara pasir'}
                title={soundEnabled ? 'Suara pasir aktif' : 'Suara pasir nonaktif'}
              >
                {soundEnabled ? (
                  <FiVolume2 size={17} aria-hidden="true" />
                ) : (
                  <FiVolumeX size={17} aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                className="audio-pill-btn"
                onClick={() => sweepSand()}
                disabled={isSweeping}
                aria-label="Ratakan kembali pasir di papan"
              >
                <FiRefreshCw size={16} aria-hidden="true" />
                <span>Ratakan pasir</span>
              </button>
            </div>
          </div>

          <div className="sand-tray-frame">
            <div className="sand-tray-inner">
              <canvas
                ref={canvasRef}
                className="sand-canvas"
                aria-label={`Papan pasir interaktif untuk menelusuri ${activeGuide.name}`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              />

              <div
                aria-hidden="true"
                className={`sand-guide-overlay${hasDrawn ? ' is-faded' : ''}`}
              >
                <span className="sand-guide-glyph">{activeGuide.label}</span>
              </div>

              {!hasDrawn && !isSweeping && (
                <div aria-hidden="true" className="sand-prompt-chip">
                  Tulis atau ikuti bentuk dengan jari / kursor
                </div>
              )}

              {isSweeping && (
                <div
                  aria-hidden="true"
                  className="sand-sweeper-bar"
                  style={{
                    left: `calc(${sweepProgress * 100}% - ${(1 - sweepProgress) * 26}px)`,
                  }}
                />
              )}
            </div>
          </div>

          <div className="sand-guide-bar" role="group" aria-label="Pilih pola goresan pasir">
            {traceGuides.map((guide) => {
              const active = guide.id === activeGuide.id;
              return (
                <button
                  key={guide.id}
                  type="button"
                  className={`board-num-btn${active ? ' is-active' : ''}`}
                  onClick={() => (hasDrawn ? sweepSand(guide.id) : setActiveGuideId(guide.id))}
                  aria-pressed={active}
                  aria-label={`Pola ${guide.name}`}
                >
                  {active && (
                    <motion.span
                      layoutId="sand-guide-pill"
                      className="board-num-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    />
                  )}
                  <span>{guide.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;

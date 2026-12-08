import { useEffect, useRef } from 'react';

const PARTICLE_COLORS = [
  '#FF4D5A', // Red
  '#39E58C', // Green
  '#438DFF', // Blue
  '#FFD84D', // Yellow
] as const;

const CODE_GLYPHS = ['0', '1', '{ }', '< >', ';', '//', '[]'] as const;
const TRAIL_CAP = 8;

interface FireflyParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number;
  color: string;
  baseAlpha: number;
  pulsePhase: number;
  pulseSpeed: number;
  wanderPhase: number;
  wanderSpeed: number;
  life: number;
  maxLife: number;
  isGlyph: boolean;
  glyph: string;
  font: string;
  hasTrail: boolean;
  trailX: Float32Array;
  trailY: Float32Array;
  trailHead: number;
  trailCount: number;
}

function resetParticle(
  target: FireflyParticle,
  width: number,
  height: number,
  randomLife: boolean,
  spawnFromBottom = false
) {
  const depth = 0.35 + Math.random() * 0.65;
  const isGlyph = Math.random() < 0.14;
  const maxLife = 360 + Math.random() * 480;
  const size = isGlyph ? 10 + depth * 3 : 1.1 + depth * 2.1;

  target.x = Math.random() * width;
  target.y = spawnFromBottom ? height + 10 : Math.random() * height;
  target.vx = (Math.random() - 0.45) * 0.28 * depth;
  target.vy = -(0.12 + Math.random() * 0.28) * depth;
  target.size = size;
  target.depth = depth;
  target.color = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
  target.baseAlpha = isGlyph ? 0.09 + depth * 0.09 : 0.28 + depth * 0.48;
  target.pulsePhase = Math.random() * Math.PI * 2;
  target.pulseSpeed = 0.015 + Math.random() * 0.025;
  target.wanderPhase = Math.random() * Math.PI * 2;
  target.wanderSpeed = 0.008 + Math.random() * 0.014;
  target.life = randomLife ? Math.random() * maxLife : 0;
  target.maxLife = maxLife;
  target.isGlyph = isGlyph;
  target.glyph = CODE_GLYPHS[Math.floor(Math.random() * CODE_GLYPHS.length)];
  target.font = isGlyph ? `500 ${size.toFixed(1)}px "JetBrains Mono", monospace` : '';
  target.hasTrail = !isGlyph && depth > 0.72 && Math.random() < 0.35;
  target.trailHead = 0;
  target.trailCount = 0;
}

function createParticle(width: number, height: number, randomLife = true): FireflyParticle {
  const particle: FireflyParticle = {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    size: 1.5,
    depth: 0.5,
    color: PARTICLE_COLORS[0],
    baseAlpha: 0.4,
    pulsePhase: 0,
    pulseSpeed: 0.02,
    wanderPhase: 0,
    wanderSpeed: 0.01,
    life: 0,
    maxLife: 400,
    isGlyph: false,
    glyph: '0',
    font: '',
    hasTrail: false,
    trailX: new Float32Array(TRAIL_CAP),
    trailY: new Float32Array(TRAIL_CAP),
    trailHead: 0,
    trailCount: 0,
  };
  resetParticle(particle, width, height, randomLife, false);
  return particle;
}

export function AtmosphericBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(pointer: fine)');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let animationFrameId = 0;
    let particles: FireflyParticle[] = [];
    let isTabVisible = !document.hidden;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const getTargetParticleCount = (w: number): number => {
      if (w < 640) return 22;
      if (w < 1024) return 40;
      return 64;
    };

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getTargetParticleCount(width);
      if (particles.length === 0) {
        particles = Array.from({ length: targetCount }, () =>
          createParticle(width, height, true)
        );
      } else if (particles.length < targetCount) {
        while (particles.length < targetCount) {
          particles.push(createParticle(width, height, true));
        }
      } else if (particles.length > targetCount) {
        particles.length = targetCount;
      }

      if (motionQuery.matches) {
        drawStaticParticles();
      }
    };

    const drawStaticParticles = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.globalAlpha = p.baseAlpha * 0.55;
        ctx.fillStyle = p.color;
        if (p.isGlyph) {
          ctx.font = p.font;
          ctx.fillText(p.glyph, p.x, p.y);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const renderFrame = () => {
      animationFrameId = 0;
      if (motionQuery.matches) {
        drawStaticParticles();
        return;
      }
      if (!isTabVisible) {
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const allowPointer = finePointerQuery.matches && width >= 1024 && pointer.active;

      if (allowPointer) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          210
        );
        grad.addColorStop(0, 'rgba(67, 141, 255, 0.045)');
        grad.addColorStop(0.6, 'rgba(255, 255, 255, 0.015)');
        grad.addColorStop(1, 'rgba(5, 5, 5, 0)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = grad;
        ctx.fillRect(pointer.x - 210, pointer.y - 210, 420, 420);
      }

      const radius = 165;
      const radiusSq = radius * radius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life += 1;
        p.pulsePhase += p.pulseSpeed;
        p.wanderPhase += p.wanderSpeed;

        p.x += p.vx + Math.cos(p.wanderPhase) * 0.14 * p.depth;
        p.y += p.vy + Math.sin(p.wanderPhase * 0.85) * 0.08 * p.depth;

        if (allowPointer) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 4 && distSq < radiusSq) {
            const dist = Math.sqrt(distSq);
            const force = ((radius - dist) / radius) * 0.22 * p.depth;
            p.x += (dx / dist) * force * 0.65 - (dy / dist) * force * 0.35;
            p.y += (dy / dist) * force * 0.65 + (dx / dist) * force * 0.35;
          }
        }

        if (p.hasTrail) {
          p.trailX[p.trailHead] = p.x;
          p.trailY[p.trailHead] = p.y;
          p.trailHead = (p.trailHead + 1) % TRAIL_CAP;
          if (p.trailCount < TRAIL_CAP) p.trailCount += 1;
        }

        const lifeProgress = p.life / p.maxLife;
        let lifeAlpha = 1;
        if (lifeProgress < 0.14) {
          lifeAlpha = lifeProgress / 0.14;
        } else if (lifeProgress > 0.82) {
          lifeAlpha = Math.max(0, (1 - lifeProgress) / 0.18);
        }

        if (
          p.life >= p.maxLife ||
          p.x < -40 ||
          p.x > width + 40 ||
          p.y < -40 ||
          p.y > height + 40
        ) {
          resetParticle(p, width, height, false, Math.random() < 0.65);
          continue;
        }

        const pulse = 0.65 + 0.35 * Math.sin(p.pulsePhase);
        const alpha = p.baseAlpha * lifeAlpha * pulse;
        if (alpha <= 0.005) continue;

        ctx.fillStyle = p.color;

        if (p.isGlyph) {
          ctx.globalAlpha = alpha;
          ctx.font = p.font;
          ctx.fillText(p.glyph, p.x, p.y);
        } else {
          if (p.hasTrail && p.trailCount > 2) {
            const startIdx = (p.trailHead - p.trailCount + TRAIL_CAP) % TRAIL_CAP;
            for (let t = 0; t < p.trailCount - 1; t++) {
              const idx = (startIdx + t) % TRAIL_CAP;
              const ratio = (t + 1) / p.trailCount;
              ctx.globalAlpha = alpha * ratio * 0.24;
              ctx.beginPath();
              ctx.arc(
                p.trailX[idx],
                p.trailY[idx],
                Math.max(0.5, p.size * ratio * 0.7),
                0,
                Math.PI * 2
              );
              ctx.fill();
            }
          }

          ctx.globalAlpha = alpha * 0.25;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3.1, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = Math.min(1, alpha * 1.15);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (animationFrameId === 0 && !motionQuery.matches && isTabVisible) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== 0) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const handleMotionChange = () => {
      stopLoop();
      if (motionQuery.matches) {
        drawStaticParticles();
      } else {
        startLoop();
      }
    };

    resizeCanvas();
    if (motionQuery.matches) {
      drawStaticParticles();
    } else {
      startLoop();
    }

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      stopLoop();
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
    >
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
      <div className="bg-film-grain absolute inset-0 opacity-[0.025] mix-blend-overlay" />
    </div>
  );
}

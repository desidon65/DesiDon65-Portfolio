import {useEffect, useRef} from 'react';

const DEPTH_TIERS = [
  {fontSize: 12, minSpeed: 55, maxSpeed: 95, alpha: 0.36, minTrail: 12, maxTrail: 18},
  {fontSize: 15, minSpeed: 95, maxSpeed: 155, alpha: 0.62, minTrail: 15, maxTrail: 24},
  {fontSize: 18, minSpeed: 150, maxSpeed: 230, alpha: 0.9, minTrail: 18, maxTrail: 28},
];

function randomBinaryDigit() {
  return Math.random() < 0.5 ? '0' : '1';
}

export default function MatrixRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );

    let width = window.innerWidth || document.documentElement.clientWidth || 1280;
    let height = window.innerHeight || document.documentElement.clientHeight || 720;
    let dpr = 1;
    let streams = [];
    let rafId = 0;
    let lastTime = performance.now();
    let resizeTimer = 0;

    const createStreams = () => {
      const isMobile = width < 768;
      const columnSpacing = isMobile ? 24 : 16;
      const maxColumns = isMobile ? 44 : 130;
      const columnCount = Math.max(
        12,
        Math.min(Math.floor(width / columnSpacing), maxColumns),
      );
      const stepX = width / columnCount;

      const list = [];
      for (let i = 0; i < columnCount; i += 1) {
        const roll = Math.random();
        const tierIndex = roll < 0.35 ? 0 : roll < 0.75 ? 1 : 2;
        const tier = DEPTH_TIERS[tierIndex];
        const trailLength =
          tier.minTrail +
          Math.floor(Math.random() * (tier.maxTrail - tier.minTrail + 1));
        const speed =
          tier.minSpeed + Math.random() * (tier.maxSpeed - tier.minSpeed);
        const chars = Array.from({length: trailLength}, () =>
          randomBinaryDigit(),
        );

        list.push({
          x: i * stepX + stepX * 0.2,
          // Distribute initial y across the full viewport so streams are immediately visible on load
          y:
            Math.random() * (height + trailLength * tier.fontSize) -
            trailLength * tier.fontSize * 0.25,
          speed,
          fontSize: tier.fontSize,
          trailLength,
          tierIndex,
          alpha: tier.alpha,
          chars,
          flickerTimer: 0,
        });
      }
      return list;
    };

    const updateCanvasSize = () => {
      width = window.innerWidth || document.documentElement.clientWidth || 1280;
      height = window.innerHeight || document.documentElement.clientHeight || 720;
      const isMobile = width < 768;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      streams = createStreams();
    };

    const drawFrame = (dt, animate) => {
      ctx.clearRect(0, 0, width, height);
      const isMobile = width < 768;

      for (let tierIdx = 0; tierIdx < DEPTH_TIERS.length; tierIdx += 1) {
        const tier = DEPTH_TIERS[tierIdx];
        ctx.font = `600 ${tier.fontSize}px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace`;
        ctx.textBaseline = 'top';

        for (let i = 0; i < streams.length; i += 1) {
          const stream = streams[i];
          if (stream.tierIndex !== tierIdx) continue;

          if (animate) {
            stream.y += stream.speed * dt;
            stream.flickerTimer += dt;

            if (stream.flickerTimer >= 0.08) {
              stream.flickerTimer = 0;
              stream.chars[0] = randomBinaryDigit();
              const randomIdx = Math.floor(Math.random() * stream.trailLength);
              stream.chars[randomIdx] = randomBinaryDigit();
            }

            if (stream.y - stream.trailLength * stream.fontSize > height + 16) {
              stream.y = -Math.random() * 180 - stream.fontSize;
              stream.speed =
                tier.minSpeed + Math.random() * (tier.maxSpeed - tier.minSpeed);
              if (Math.random() < 0.35) {
                stream.chars = Array.from({length: stream.trailLength}, () =>
                  randomBinaryDigit(),
                );
              }
            }
          }

          for (let j = 0; j < stream.trailLength; j += 1) {
            const charY = stream.y - j * stream.fontSize;
            if (charY < -stream.fontSize || charY > height) continue;

            const fade = 1 - j / stream.trailLength;

            if (j === 0) {
              // Glowing bright Matrix green leading digit
              ctx.fillStyle =
                tierIdx === 2
                  ? 'rgba(215, 255, 224, 0.98)'
                  : 'rgba(0, 255, 65, 0.92)';
              if (!isMobile || tierIdx === 2) {
                ctx.shadowColor = '#00FF41';
                ctx.shadowBlur = tierIdx === 2 ? 12 : 6;
              }
              ctx.fillText(stream.chars[j], stream.x, charY);
              ctx.shadowBlur = 0;
            } else {
              const trailAlpha = stream.alpha * fade * fade;
              if (trailAlpha < 0.025) continue;
              const green = j < 4 ? 255 : Math.max(130, 255 - j * 6);
              const blue = j < 3 ? 65 : 24;
              ctx.fillStyle = `rgba(0, ${green}, ${blue}, ${trailAlpha.toFixed(3)})`;
              ctx.fillText(stream.chars[j], stream.x, charY);
            }
          }
        }
      }
    };

    const loop = (now) => {
      if (document.hidden || reducedMotionQuery.matches) {
        rafId = 0;
        return;
      }
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
      lastTime = now;
      drawFrame(dt, true);
      rafId = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (rafId || document.hidden) return;
      if (reducedMotionQuery.matches) {
        drawFrame(0, false);
        return;
      }
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(loop);
    };

    const stop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    const handleMotionChange = () => {
      stop();
      start();
    };

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        updateCanvasSize();
        if (reducedMotionQuery.matches) {
          drawFrame(0, false);
        }
      }, 100);
    };

    updateCanvasSize();
    drawFrame(0, false);
    start();

    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);
    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', handleMotionChange);
    }

    return () => {
      stop();
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (typeof reducedMotionQuery.removeEventListener === 'function') {
        reducedMotionQuery.removeEventListener('change', handleMotionChange);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen bg-transparent"
    />
  );
}

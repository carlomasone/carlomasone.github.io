(() => {
  const spotlight = document.querySelector(".cm-spotlight");
  if (!spotlight) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let stopTransition;

  function playTransition() {
    if (reducedMotion.matches || document.hidden) return;
    stopTransition?.();

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) return;
    canvas.className = "cm-lattice-transition";
    canvas.setAttribute("aria-hidden", "true");
    spotlight.after(canvas);

    const style = window.getComputedStyle(canvas);
    const tileWidth = parseFloat(style.getPropertyValue("--cm-lattice-width"));
    const tileHeight = parseFloat(style.getPropertyValue("--cm-lattice-height"));
    const halfWidth = tileWidth / 2;
    const halfHeight = tileHeight / 2;
    const directions = [[0, tileHeight], [-halfWidth, halfHeight], [halfWidth, halfHeight]];
    const bounds = canvas.getBoundingClientRect();
    const { width, height } = bounds;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.scale(scale, scale);
    context.lineCap = "round";

    const columns = Math.ceil(width / halfWidth);
    const rows = Math.ceil(height / tileHeight);
    const density = Math.min(.23, 180 / ((columns + 1) * (rows + 1) * directions.length));
    const pulses = [];

    // The mask tile has staggered columns of vertices, half a tile apart.
    for (let column = 0; column <= columns; column++) {
      for (let row = -1; row <= rows; row++) {
        const x = column * halfWidth;
        const y = row * tileHeight + (column % 2) * halfHeight;
        for (const [dx, dy] of directions) {
          if (y + dy < 0 || y > height || Math.max(x, x + dx) < 0 || Math.min(x, x + dx) > width) continue;
          if (Math.random() > density) continue;
          const depth = Math.max(0, Math.min(1, (y + dy / 2) / height));
          pulses.push({
            x, y, dx, dy,
            onset: .025 + depth * .51 + Math.random() * .28,
            duration: .10 + Math.random() * .075,
            strength: .17 + Math.random() * .22,
            trail: .20 + Math.random() * .30,
            glint: Math.random() < .34,
          });
        }
      }
    }

    const start = performance.now();
    const sweepDuration = 1240;
    let frame;
    stopTransition = () => {
      window.cancelAnimationFrame(frame);
      canvas.remove();
      stopTransition = undefined;
    };

    function draw(now) {
      const progress = (now - start) / sweepDuration;
      if (progress >= 1 || reducedMotion.matches || document.hidden) {
        stopTransition();
        return;
      }

      context.clearRect(0, 0, width, height);
      context.strokeStyle = context.fillStyle = style.color;
      for (const { x, y, dx, dy, onset, duration, strength, trail, glint } of pulses) {
        const phase = (progress - onset) / duration;
        if (phase <= 0 || phase >= 1) continue;

        const travel = .16 + .84 * phase;
        const tail = Math.max(0, travel - trail);
        const headX = x + dx * travel;
        const headY = y + dy * travel;
        const signal = Math.sin(Math.PI * phase) * strength;
        context.beginPath();
        context.moveTo(x + dx * tail, y + dy * tail);
        context.lineTo(headX, headY);
        context.lineWidth = 2.4;
        context.globalAlpha = signal * .13;
        context.stroke();
        context.lineWidth = 1.15;
        context.globalAlpha = signal;
        context.stroke();

        if (glint) {
          context.globalAlpha = signal * .76;
          context.beginPath();
          context.arc(headX, headY, .95, 0, 2 * Math.PI);
          context.fill();
        }
      }
      frame = window.requestAnimationFrame(draw);
    }
    frame = window.requestAnimationFrame(draw);
  }

  const referrer = document.referrer && new URL(document.referrer);
  const navigation = performance.getEntriesByType("navigation")[0];
  if (referrer && referrer.origin === location.origin && referrer.pathname !== location.pathname && navigation?.type !== "reload") {
    playTransition();
  }
  window.addEventListener("pagehide", () => stopTransition?.());
  window.addEventListener("pageshow", ({ persisted }) => {
    if (persisted) playTransition();
  });
})();

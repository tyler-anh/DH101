/* ==========================================================================
   Interactive Deep-Space Starfield & Neural Constellation Canvas
   Respects prefers-reduced-motion & manual Reduce Motion toggle
   ========================================================================== */
window.DH101 = window.DH101 || {};

window.DH101.CosmosCanvas = (() => {
  let canvas = null;
  let ctx = null;
  let stars = [];
  let width = 0;
  let height = 0;
  let rafId = null;
  let reducedMotion = false;
  let mouseX = 0.5;
  let mouseY = 0.5;
  let scrollBoost = 0;
  let lastScrollY = 0;

  function createStars(count) {
    const palette = [
      "rgba(239, 244, 251, 0.85)",
      "rgba(92, 225, 230, 0.78)",
      "rgba(167, 139, 250, 0.72)",
      "rgba(245, 185, 113, 0.65)"
    ];
    stars = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.5,
      depth: Math.random() * 0.8 + 0.2,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.14 - 0.05,
      phase: Math.random() * Math.PI * 2,
      color: palette[idx % palette.length],
      connectable: idx % 3 === 0
    }));
  }

  function resize() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const targetCount = width < 768 ? 55 : 105;
    createStars(targetCount);
    if (reducedMotion) renderFrame(0);
  }

  function renderFrame(time) {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    // Subtle cosmic nebula radial glows
    const grad1 = ctx.createRadialGradient(
      width * (0.2 + (mouseX - 0.5) * 0.06),
      height * (0.25 + (mouseY - 0.5) * 0.06),
      20,
      width * 0.2,
      height * 0.25,
      Math.max(width, height) * 0.55
    );
    grad1.addColorStop(0, "rgba(92, 225, 230, 0.075)");
    grad1.addColorStop(1, "rgba(6, 9, 19, 0)");
    ctx.fillStyle = grad1;
    ctx.fillRect(0, 0, width, height);

    const grad2 = ctx.createRadialGradient(
      width * (0.82 - (mouseX - 0.5) * 0.05),
      height * (0.72 - (mouseY - 0.5) * 0.05),
      20,
      width * 0.82,
      height * 0.72,
      Math.max(width, height) * 0.5
    );
    grad2.addColorStop(0, "rgba(167, 139, 250, 0.08)");
    grad2.addColorStop(1, "rgba(6, 9, 19, 0)");
    ctx.fillStyle = grad2;
    ctx.fillRect(0, 0, width, height);

    const parallaxX = (mouseX - 0.5) * 26;
    const parallaxY = (mouseY - 0.5) * 20;

    if (!reducedMotion) {
      scrollBoost *= 0.92;
    }

    const connectNodes = [];

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      if (!reducedMotion) {
        s.x += s.vx * s.depth;
        s.y += (s.vy - scrollBoost * 0.45) * s.depth;

        if (s.x < -10) s.x = width + 10;
        if (s.x > width + 10) s.x = -10;
        if (s.y < -10) s.y = height + 10;
        if (s.y > height + 10) s.y = -10;
      }

      const drawX = s.x + parallaxX * s.depth;
      const drawY = s.y + parallaxY * s.depth;
      const twinkle = reducedMotion ? 0.75 : 0.55 + 0.45 * Math.sin(time * 0.0014 + s.phase);

      ctx.globalAlpha = twinkle;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(drawX, drawY, s.r, 0, Math.PI * 2);
      ctx.fill();

      if (s.connectable) {
        connectNodes.push({ x: drawX, y: drawY });
      }
    }

    // Faint constellation filaments between nearby signal nodes
    ctx.lineWidth = 0.7;
    for (let i = 0; i < connectNodes.length; i++) {
      for (let j = i + 1; j < connectNodes.length; j++) {
        const dx = connectNodes[i].x - connectNodes[j].x;
        const dy = connectNodes[i].y - connectNodes[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145) {
          ctx.globalAlpha = (1 - dist / 145) * 0.16;
          ctx.strokeStyle = "#5CE1E6";
          ctx.beginPath();
          ctx.moveTo(connectNodes[i].x, connectNodes[i].y);
          ctx.lineTo(connectNodes[j].x, connectNodes[j].y);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  function loop(time) {
    renderFrame(time);
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }
  }

  function setReducedMotion(flag) {
    reducedMotion = Boolean(flag);
    document.documentElement.classList.toggle("reduce-motion", reducedMotion);
    if (reducedMotion) {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = null;
      renderFrame(0);
    } else if (!rafId) {
      rafId = window.requestAnimationFrame(loop);
    }
  }

  function init(canvasEl) {
    canvas = canvasEl;
    if (!canvas) return;
    ctx = canvas.getContext("2d");

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stored = false;
    try { stored = localStorage.getItem("dh101_reduce_motion") === "1"; } catch (_) {}
    reducedMotion = prefersReduced || stored;
    document.documentElement.classList.toggle("reduce-motion", reducedMotion);

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (e) => {
      if (reducedMotion) return;
      mouseX = e.clientX / Math.max(window.innerWidth, 1);
      mouseY = e.clientY / Math.max(window.innerHeight, 1);
    }, { passive: true });

    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      scrollBoost = Math.max(-8, Math.min(8, (y - lastScrollY) * 0.15));
      lastScrollY = y;
    }, { passive: true });

    if (reducedMotion) {
      renderFrame(0);
    } else {
      rafId = window.requestAnimationFrame(loop);
    }
  }

  return { init, setReducedMotion, isReducedMotion: () => reducedMotion };
})();

/* ==========================================================================
   Architectural Exhibition Coordinate Grid & Quiet Topology Canvas
   Adapts cleanly to Light & Dark modes • Respects reduced-motion preferences
   ========================================================================== */
window.DH101 = window.DH101 || {};

window.DH101.CosmosCanvas = (() => {
  let canvas = null;
  let ctx = null;
  let nodes = [];
  let width = 0;
  let height = 0;
  let rafId = null;
  let reducedMotion = false;
  let mouseX = 0.5;
  let mouseY = 0.5;
  let scrollY = 0;

  function isLightTheme() {
    return document.documentElement.dataset.theme === "light";
  }

  function createNodes(count) {
    nodes = Array.from({ length: count }, (_, idx) => ({
      x: ((idx * 0.61803398875) % 1) * width,
      y: (((idx * 0.38196601125) + (idx % 5) * 0.17) % 1) * height,
      r: idx % 4 === 0 ? 2.1 : 1.3,
      depth: 0.25 + (idx % 5) * 0.14,
      vx: ((idx % 3) - 1) * 0.08,
      vy: (((idx + 1) % 3) - 1) * 0.06,
      phase: idx * 0.9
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
    const targetCount = width < 768 ? 22 : 38;
    createNodes(targetCount);
    if (reducedMotion) renderFrame(0);
  }

  function renderFrame(time) {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    const light = isLightTheme();
    const gridColor = light ? "rgba(20, 24, 33, 0.042)" : "rgba(181, 192, 209, 0.042)";
    const ringColor = light ? "rgba(13, 115, 119, 0.075)" : "rgba(92, 225, 230, 0.065)";
    const lineColor = light ? "rgba(13, 115, 119, 0.13)" : "rgba(92, 225, 230, 0.11)";
    const nodeColor = light ? "rgba(13, 115, 119, 0.35)" : "rgba(92, 225, 230, 0.36)";
    const accentGlow = light ? "rgba(168, 93, 25, 0.05)" : "rgba(92, 225, 230, 0.055)";

    // Quiet radial ambient tone (no loud neon)
    const cx = width * (0.78 + (mouseX - 0.5) * 0.04);
    const cy = height * (0.18 + (mouseY - 0.5) * 0.04);
    const radial = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(width, height) * 0.45);
    radial.addColorStop(0, accentGlow);
    radial.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, width, height);

    // Architectural exhibition grid lines
    const step = width < 768 ? 72 : 96;
    const offsetY = reducedMotion ? 0 : -(scrollY * 0.08) % step;
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x < width; x += step) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, height);
    }
    for (let y = offsetY; y < height; y += step) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
    }
    ctx.stroke();

    // Poised orbital exhibition rings behind top-right focal area
    ctx.strokeStyle = ringColor;
    ctx.lineWidth = 1;
    const ringX = width * 0.82 + (mouseX - 0.5) * 18;
    const ringY = height * 0.24 + (mouseY - 0.5) * 14;
    [160, 250, 340].forEach((radius, idx) => {
      ctx.beginPath();
      const startAng = reducedMotion ? 0 : time * 0.00012 * (idx % 2 === 0 ? 1 : -1);
      ctx.arc(ringX, ringY, radius, startAng, startAng + Math.PI * 1.45);
      ctx.stroke();
    });

    // Subtle structural constellation nodes
    const parallaxX = (mouseX - 0.5) * 16;
    const parallaxY = (mouseY - 0.5) * 12;
    const positioned = [];

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!reducedMotion) {
        n.x += n.vx * n.depth;
        n.y += n.vy * n.depth;
        if (n.x < 0) n.x = width;
        if (n.x > width) n.x = 0;
        if (n.y < 0) n.y = height;
        if (n.y > height) n.y = 0;
      }
      const dx = n.x + parallaxX * n.depth;
      const dy = n.y + parallaxY * n.depth;
      positioned.push({ x: dx, y: dy, r: n.r });
    }

    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 0.8;
    for (let i = 0; i < positioned.length; i++) {
      for (let j = i + 1; j < positioned.length; j++) {
        const dist = Math.hypot(positioned[i].x - positioned[j].x, positioned[i].y - positioned[j].y);
        if (dist < 190) {
          ctx.globalAlpha = (1 - dist / 190) * 0.65;
          ctx.beginPath();
          ctx.moveTo(positioned[i].x, positioned[i].y);
          ctx.lineTo(positioned[j].x, positioned[j].y);
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 1;
    ctx.fillStyle = nodeColor;
    for (const p of positioned) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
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

  function refreshTheme() {
    if (reducedMotion) renderFrame(0);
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
      scrollY = window.scrollY;
    }, { passive: true });

    if (reducedMotion) {
      renderFrame(0);
    } else {
      rafId = window.requestAnimationFrame(loop);
    }
  }

  return { init, setReducedMotion, refreshTheme, isReducedMotion: () => reducedMotion };
})();

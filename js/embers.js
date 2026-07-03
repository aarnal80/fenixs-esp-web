(function () {
  const canvas = document.getElementById("fx-embers");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let w, h, particles;
  const COUNT = 46;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function makeParticle(atBottom) {
    const hue = Math.random() < 0.5 ? "224,20,44" : "255,122,26";
    return {
      x: Math.random() * w,
      y: atBottom ? h + Math.random() * 60 : Math.random() * h,
      r: 1 + Math.random() * 2.4,
      speed: 0.25 + Math.random() * 0.55,
      drift: (Math.random() - 0.5) * 0.4,
      phase: Math.random() * Math.PI * 2,
      color: hue,
      alpha: 0.15 + Math.random() * 0.4,
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: COUNT }, () => makeParticle(false));
  }

  function tick(t) {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.y -= p.speed;
      p.x += Math.sin(t / 1400 + p.phase) * p.drift;
      if (p.y < -10) Object.assign(p, makeParticle(true));
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
      grad.addColorStop(0, `rgba(${p.color},${p.alpha})`);
      grad.addColorStop(1, `rgba(${p.color},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }

  init();
  window.addEventListener("resize", resize);

  if (!reduceMotion) {
    requestAnimationFrame(tick);
  } else {
    // Static single paint for reduced-motion users.
    tick(0);
  }
})();

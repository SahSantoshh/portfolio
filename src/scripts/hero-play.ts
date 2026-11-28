const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initNameFlip(): void {
  const btn = document.querySelector<HTMLButtonElement>("[data-name-flip]");
  if (!btn || btn.dataset.bound === "true") return;
  btn.dataset.bound = "true";

  const words = Array.from(btn.querySelectorAll<HTMLElement>("[data-latin]"));
  let showing: "latin" | "deva" = "latin";
  let busy = false;
  let touched = false;

  const flip = async (to: "latin" | "deva") => {
    if (busy || to === showing) return;
    busy = true;
    const instant = reduced();
    await Promise.all(
      words.map(async (word, i) => {
        const swap = () => {
          word.textContent = to === "deva" ? word.dataset.deva! : word.dataset.latin!;
          word.classList.toggle("is-deva", to === "deva");
        };
        if (instant) return swap();
        await new Promise((r) => setTimeout(r, i * 90));
        await word.animate(
          [{ transform: "rotateX(0deg)" }, { transform: "rotateX(90deg)" }],
          { duration: 170, easing: "ease-in", fill: "forwards" },
        ).finished;
        swap();
        await word.animate(
          [{ transform: "rotateX(-90deg)" }, { transform: "rotateX(0deg)" }],
          { duration: 320, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
        ).finished;
        word.getAnimations().forEach((a) => a.cancel());
      }),
    );
    showing = to;
    btn.setAttribute("aria-pressed", String(to === "deva"));
    busy = false;
  };

  btn.addEventListener("click", () => {
    touched = true;
    flip(showing === "latin" ? "deva" : "latin");
  });

  if (!reduced()) {
    setTimeout(async () => {
      if (touched) return;
      await flip("deva");
      setTimeout(() => {
        if (!touched) flip("latin");
      }, 2400);
    }, 1800);
  }
}

function initGemToy(): void {
  const stage = document.querySelector<HTMLElement>("[data-hero-stage]");
  const gem = document.querySelector<HTMLElement>("[data-gem-toy]");
  const hint = document.querySelector<HTMLElement>("[data-gem-hint]");
  if (!stage || !gem || gem.dataset.bound === "true") return;
  gem.dataset.bound = "true";

  let x = 0;
  let y = 0;
  let vx = 0;
  let vy = 0;
  let rot = -10;
  let dragging = false;
  let raf = 0;
  let grab = { x: 0, y: 0 };
  let last = { x: 0, y: 0, t: 0 };

  // offsetLeft/Top ignore transforms, so rotation never skews the bounds
  const bounds = () => ({
    minX: -gem.offsetLeft,
    maxX: stage.clientWidth - gem.offsetWidth - gem.offsetLeft,
    minY: -gem.offsetTop,
    maxY: stage.clientHeight - gem.offsetHeight - gem.offsetTop,
  });

  const paint = () => {
    gem.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg)`;
  };

  const tick = () => {
    const b = bounds();
    vy += 0.35;
    x += vx;
    y += vy;
    if (x < b.minX) ((x = b.minX), (vx *= -0.55));
    if (x > b.maxX) ((x = b.maxX), (vx *= -0.55));
    if (y < b.minY) ((y = b.minY), (vy *= -0.55));
    if (y > b.maxY) {
      y = b.maxY;
      vy *= -0.5;
      vx *= 0.9;
    }
    vx *= 0.99;
    rot += vx * 0.8;
    paint();
    const resting = Math.abs(vx) < 0.05 && Math.abs(vy) < 0.6 && y >= b.maxY - 0.5;
    if (resting) {
      vx = vy = 0;
      cancelAnimationFrame(raf);
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(tick);
  };

  gem.addEventListener("pointerdown", (e) => {
    gem.setPointerCapture(e.pointerId);
    dragging = true;
    cancelAnimationFrame(raf);
    raf = 0;
    const s = stage.getBoundingClientRect();
    grab = {
      x: e.clientX - (s.left + gem.offsetLeft + x),
      y: e.clientY - (s.top + gem.offsetTop + y),
    };
    last = { x: e.clientX, y: e.clientY, t: performance.now() };
    gem.classList.add("is-held");
    hint?.classList.add("is-gone");
  });

  gem.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const s = stage.getBoundingClientRect();
    const nx = e.clientX - grab.x - (s.left + gem.offsetLeft);
    const ny = e.clientY - grab.y - (s.top + gem.offsetTop);
    const now = performance.now();
    const dt = Math.max(now - last.t, 1);
    vx = ((e.clientX - last.x) / dt) * 16;
    vy = ((e.clientY - last.y) / dt) * 16;
    last = { x: e.clientX, y: e.clientY, t: now };
    x = nx;
    y = ny;
    rot += vx * 0.6;
    paint();
  });

  const release = () => {
    if (!dragging) return;
    dragging = false;
    gem.classList.remove("is-held");
    if (reduced()) {
      vx = vy = 0;
      return;
    }
    raf = requestAnimationFrame(tick);
  };
  gem.addEventListener("pointerup", release);
  gem.addEventListener("pointercancel", release);

  window.addEventListener("resize", () => {
    x = y = vx = vy = 0;
    rot = -10;
    paint();
  });

  paint();
}

function init(): void {
  initNameFlip();
  initGemToy();
}

init();
document.addEventListener("astro:page-load", init);

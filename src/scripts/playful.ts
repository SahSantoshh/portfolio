const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = () => window.matchMedia("(hover: hover)").matches;

function initSpotlight(): void {
  document.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((el) => {
    if (el.dataset.bound === "true") return;
    el.dataset.bound = "true";
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--sx", `${e.clientX - r.left}px`);
      el.style.setProperty("--sy", `${e.clientY - r.top}px`);
    });
  });
}

function initHoverFlip(): void {
  document.querySelectorAll<HTMLElement>("[data-flip-hover]").forEach((link) => {
    if (link.dataset.bound === "true") return;
    link.dataset.bound = "true";
    const word = link.querySelector<HTMLElement>("[data-latin]");
    if (!word) return;
    let target: "latin" | "deva" = "latin";
    let busy = false;

    const apply = (to: "latin" | "deva") => {
      word.textContent = to === "deva" ? word.dataset.deva! : word.dataset.latin!;
      word.classList.toggle("is-deva", to === "deva");
    };

    const go = async (to: "latin" | "deva") => {
      target = to;
      if (busy) return;
      busy = true;
      while (word.classList.contains("is-deva") !== (target === "deva")) {
        const next = target;
        if (reduced()) {
          apply(next);
          continue;
        }
        await word.animate(
          [{ transform: "rotateX(0deg)" }, { transform: "rotateX(90deg)" }],
          { duration: 140, easing: "ease-in", fill: "forwards" },
        ).finished;
        apply(next);
        await word.animate(
          [{ transform: "rotateX(-90deg)" }, { transform: "rotateX(0deg)" }],
          { duration: 260, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
        ).finished;
        word.getAnimations().forEach((a) => a.cancel());
      }
      busy = false;
    };

    if (canHover()) {
      link.addEventListener("pointerenter", () => go("deva"));
      link.addEventListener("pointerleave", () => go("latin"));
    }
    link.addEventListener("focus", () => go("deva"));
    link.addEventListener("blur", () => go("latin"));
  });
}

function init(): void {
  initSpotlight();
  initHoverFlip();
}

init();
document.addEventListener("astro:page-load", init);

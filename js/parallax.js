/* Parallax leve: atualiza somente camadas visíveis e respeita redução de movimento. */
export function initParallax() {
  const layers = [...document.querySelectorAll("[data-parallax]")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !layers.length) return;

  let ticking = false;
  const update = () => {
    const viewportHeight = window.innerHeight;
    layers.forEach((layer) => {
      const rect = layer.parentElement.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > viewportHeight) return;
      const speed = Number(layer.dataset.parallax) || 0.1;
      const offset = (viewportHeight - rect.top) * speed;
      layer.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
    ticking = false;
  };

  const requestUpdate = () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  };
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  update();
}

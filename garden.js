/* Blooming lavender: stems grow, florets open, then sway with the wind */
(() => {
  const colors = ['#7a4fa3', '#8e62b8', '#a57cca', '#6d4592', '#bd9ada'];
  const rand = (a, b) => a + Math.random() * (b - a);

  function stem(i, total, back) {
    const x = (i + Math.random()) * 260 / total;
    const h = (back ? rand(150, 310) : rand(230, 460)) * (1 - 0.4 * x / 300);
    const lean = rand(-15, 50), cx = x + lean * 0.15, cy = 500 - h * 0.55;
    const delay = rand(0, 0.9);
    const at = (t, a, b, c) => (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t * t * c;
    let flowers = '';
    for (let k = 0; k < 16; k++) {
      const t = 1 - k * 0.026, w = 3 + Math.min(k, 9) * 0.7;
      const px = at(t, x, cx, x + lean), py = at(t, 500, cy, 500 - h);
      for (const s of [-1, 1]) {
        const bx = px + s * rand(1, w), by = py + rand(-4, 4);
        flowers += `<g class="floret" style="animation-delay:${(delay + 1.2 + (15 - k) * 0.08).toFixed(2)}s"><ellipse cx="${bx}" cy="${by}" rx="${2 + w * 0.22}" ry="${3.5 + w * 0.3}" fill="${colors[Math.floor(rand(0, 5))]}" transform="rotate(${s * 35} ${bx} ${by})"/></g>`;
      }
    }
    return `<g opacity="${back ? 0.4 : 0.95}"><g class="sway" style="transform-origin:${x}px 500px;animation-duration:${rand(2.8, 4.6)}s;animation-delay:-${rand(0, 4)}s">
      <path class="grow" pathLength="1" style="animation-delay:${delay}s" d="M${x} 500Q${cx} ${cy} ${x + lean} ${500 - h}" fill="none" stroke="#7f8f62" stroke-width="2.5"/>
      <path class="grow" pathLength="1" style="animation-delay:${delay + 0.3}s" d="M${x} 500q${rand(-30, 30)} -70 ${rand(-40, 40)} -125" fill="none" stroke="#97a678" stroke-width="3"/>
      ${flowers}</g></g>`;
  }

  function side() {
    let out = '';
    for (let i = 0; i < 9; i++) out += stem(i, 9, true);
    for (let i = 0; i < 8; i++) out += stem(i, 8, false);
    for (let i = 0; i < 10; i++) out += `<circle class="pollen" cx="${rand(20, 260)}" cy="${rand(250, 470)}" r="${rand(1.5, 3.5)}" style="animation-delay:${rand(2, 8)}s"/>`;
    return `<svg viewBox="0 0 300 500" preserveAspectRatio="xMinYMax meet">${out}</svg>`;
  }

  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle('bloom', e.isIntersecting));
  }, { threshold: 0.15 });

  document.querySelectorAll('.lavender').forEach((box) => {
    box.innerHTML = `<span class="side left">${side()}</span><span class="side right">${side()}</span>`;
    watcher.observe(box);
  });

  // Mouse or finger movement acts like a breeze
  let calm;
  window.addEventListener('pointermove', (e) => {
    const push = (e.clientX / window.innerWidth - 0.5) * 10;
    document.querySelectorAll('.lavender svg').forEach((svg) => {
      const flip = svg.parentElement.classList.contains('right') ? -1 : 1;
      svg.style.transform = `skewX(${-push * flip}deg)`;
    });
    clearTimeout(calm);
    calm = setTimeout(() => document.querySelectorAll('.lavender svg').forEach((s) => (s.style.transform = '')), 600);
  }, { passive: true });
})();

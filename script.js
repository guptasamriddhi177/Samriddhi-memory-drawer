const stage = document.querySelector('.stage');
const board = document.querySelector('.top-board');
document.querySelectorAll('.dr').forEach(d => {
  const side = d.classList[1];
  const vert = side === 'top' || side === 'bottom';
  const out = side === 'left' || side === 'top' ? -1 : 1;
  const PEEK = 22;
  let p = 0, start = null, from = 0;
  // distance between tucked-in and pulled-out positions
  const travel = () => {
    const b = board, W = stage.clientWidth, H = stage.clientHeight;
    const gap = side === 'left' ? b.offsetLeft : side === 'right' ? W - b.offsetLeft - b.offsetWidth
      : side === 'top' ? b.offsetTop - H * 0.01 : H * 0.99 - b.offsetTop - b.offsetHeight;
    return gap - PEEK;
  };
  const set = v => {
    p = Math.max(0, Math.min(1, v));
    const t = -(1 - p) * travel() * out;
    d.style.transform = vert ? `translateY(${t}px)` : `translateX(${t}px)`;
  };
  const settle = open => { set(open ? 1 : 0); d.setAttribute('aria-expanded', open); };
  const pos = e => vert ? e.clientY : e.clientX;
  d.addEventListener('pointerdown', e => {
    start = pos(e); from = p; d.classList.add('dragging'); d.setPointerCapture(e.pointerId);
  });
  d.addEventListener('pointermove', e => {
    if (start !== null) set(from + (pos(e) - start) * out / travel());
  });
  const end = () => {
    if (start === null) return;
    start = null; d.classList.remove('dragging');
    settle(from < 0.5 ? p > 0.3 : p > 0.7);
  };
  d.addEventListener('pointerup', end);
  d.addEventListener('pointercancel', end);
  d.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); settle(p < 0.5); }
  });
  addEventListener('resize', () => set(p));
  set(0);
});

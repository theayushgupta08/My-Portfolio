// Tells index.css where the mouse is, so it can show colour in a circle around it.
const root = document.documentElement;

window.addEventListener('pointermove', (event) => {
  if (event.pointerType === 'touch') return;
  root.style.setProperty('--x', `${event.clientX}px`);
  root.style.setProperty('--y', `${event.clientY}px`);
  root.classList.add('lens');
}, { passive: true });

root.addEventListener('pointerleave', () => root.classList.remove('lens'));

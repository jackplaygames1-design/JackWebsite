const pointerMotion = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
let pendingFrame = 0;
let offsetX = 0;
let offsetY = 0;
function updateCheckerboard() {
  document.body.style.setProperty("--check-x", offsetX + "px");
  document.body.style.setProperty("--check-y", offsetY + "px");
  pendingFrame = 0;
}
window.addEventListener("pointermove", event => {
  if (!pointerMotion.matches || event.pointerType === "touch") return;
  offsetX = (event.clientX / innerWidth - 0.5) * 10;
  offsetY = (event.clientY / innerHeight - 0.5) * 10;
  if (!pendingFrame) pendingFrame = requestAnimationFrame(updateCheckerboard);
}, { passive: true });

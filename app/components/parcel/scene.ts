import { createStudio } from "../studio";
import { createParcel } from "./model";
import { createLamp } from "./lamp";

export function mountParcel(canvas: HTMLCanvasElement, ready: () => void) {
  const { scene, camera, renderer, dispose } = createStudio(canvas, 12.4);
  const parcel = createParcel();
  const lamp = createLamp();
  scene.add(parcel.root, lamp.root);
  const stage = canvas.closest<HTMLElement>(".delivery")!;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const opened = () => stage.dataset.open === "true";
  let visible = false, frame = 0, last = 0, time = 0, rendered = false;
  let progress = Number(opened()), x = 0, y = 0, aimX = 0, aimY = 0;
  let changeStart = 0, from = progress;

  function schedule() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(render);
  }

  function render(now: number) {
    frame = 0;
    if (!visible || document.hidden) return;
    const target = Number(opened());
    const reduced = motion.matches;
    if (!reduced && progress === target && now - last < 32) return schedule();
    const delta = Math.min(.06, (now - last) / 1000);
    time += delta;
    last = now;
    // The parcel lifts away, leaving a warm lamp bouncing into place.
    const elapsed = Math.max(0, now - changeStart) / 840;
    progress = reduced || elapsed >= Math.abs(target - from) ? target : from + Math.sign(target - from) * elapsed;
    const lift = Math.sin(Math.min(1, progress * 1.55) * Math.PI / 2) ** 2;
    const reveal = Math.max(0, (progress - .36) / .64);
    const ease = 1 - Math.exp(-delta * 6);
    x = reduced ? 0 : x + (aimX - x) * ease;
    y = reduced ? 0 : y + (aimY - y) * ease;
    const sway = reduced ? 0 : Math.sin(time * 1.35);
    parcel.root.visible = lift < 1;
    parcel.root.scale.setScalar(1 - lift);
    parcel.root.position.set(.88 * lift, .14 + .08 * sway + 2.24 * lift, -lift);
    parcel.root.rotation.set(.11 + .10 * y, -.4 + x * .46 + .09 * sway + .78 * lift, -.09 + .046 * sway - .27 * lift);
    lamp.root.visible = reveal > 0;
    lamp.root.scale.setScalar(1 + (reveal - 1) ** 2 * (2.4 * reveal - 1));
    lamp.root.position.y = .10 - 1.7 * (1 - reveal) ** 2 + .05 * sway;
    lamp.root.rotation.set(.1 + .13 * y, -.28 + .49 * x + .085 * sway, -.05 + .025 * sway - .35 * (1 - reveal));
    renderer.render(scene, camera);
    if (!rendered) { rendered = true; ready(); }
    if (!reduced) schedule();
  }

  function resize() {
    const size = Math.max(1, Math.min(1100, Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio))));
    renderer.setSize(size, size, false);
    schedule();
  }
  function pose(e: PointerEvent) {
    if (motion.matches || e.pointerType !== "mouse") return;
    const rect = canvas.getBoundingClientRect();
    aimX = (e.clientX - rect.left) * 2 / rect.width - 1;
    aimY = (e.clientY - rect.top) * 2 / rect.height - 1;
  }
  function reset() { aimX = aimY = 0; }

  const state = new MutationObserver(() => {
    changeStart = performance.now();
    from = progress;
    schedule();
  });
  state.observe(stage, { attributeFilter: ["data-open"] });
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  view.observe(stage);
  canvas.addEventListener("pointermove", pose);
  canvas.addEventListener("pointerleave", reset);
  motion.addEventListener("change", schedule);
  document.addEventListener("visibilitychange", schedule);
  resize();

  return { dispose() {
    cancelAnimationFrame(frame);
    state.disconnect();
    size.disconnect();
    view.disconnect();
    canvas.removeEventListener("pointermove", pose);
    canvas.removeEventListener("pointerleave", reset);
    motion.removeEventListener("change", schedule);
    document.removeEventListener("visibilitychange", schedule);
    parcel.dispose();
    lamp.dispose();
    dispose();
  } };
}

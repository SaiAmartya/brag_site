import * as T from "three";
import { createStudio } from "../studio";
import { createRobot } from "./model";

export function mountRobot(canvas: HTMLCanvasElement, ready: () => void) {
  const { scene, camera, renderer, dispose } = createStudio(canvas, 11.55);
  const robot = createRobot();
  scene.add(robot.root);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = true, frame = 0, time = 0, last = 0;
  let rendered = false;
  let yaw = 0, goal = 0, pointer = 0, start = 0, initial = 0;
  let lookX = 0, lookY = 0, targetX = 0, targetY = 0;
  let autoReset = 0;
  let turnStart = 0;
  let turnFrom = 0;
  function animate(now: number) {
    frame = 0;
    if (!visible || document.hidden) return;
    // Keep full-rate interaction but cap the idle float and wave at 30 fps.
    if (!motion.matches && !pointer && Math.abs(goal - yaw) < 0.01 && now - last < 32) {
      schedule();
      return;
    }
    if (turnStart) {
      const progress = Math.min(1, Math.max(0, (now - turnStart) / 780));
      goal = turnFrom + Math.PI * (1 - Math.cos(progress * Math.PI));
      if (progress === 1) turnStart = 0;
    }
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const reduced = motion.matches;
    const blend = reduced ? 1 : 1 - Math.exp(-dt * 9);
    if (!reduced) time += dt;
    const t = reduced ? 0 : time;
    const float = Math.sin(t * 1.7);
    yaw += (goal - yaw) * blend;
    lookX += ((reduced ? 0 : targetX) - lookX) * blend;
    lookY += ((reduced ? 0 : targetY) - lookY) * blend;
    robot.root.position.set(-0.092, 0.047 + float * 0.089, 0);
    robot.root.rotation.set(0.043, yaw - 0.36, 0.154 + float * 0.027, "YXZ");
    robot.head.rotation.set(-0.048 + lookY, -0.025 + lookX, -0.015 - float * 0.06);
    robot.kick.rotation.x = -0.95 + Math.sin(t * 1.7) * 0.125;
    robot.wave.rotation.z = -0.49 + Math.sin(t * 5.3) * (0.07 + 0.22 * Math.pow(Math.cos(t * 0.66), 8));
    robot.face.draw(Math.min(1, Math.abs((t + 1.1) % 4.6 - 3.3) * 11));
    renderer.render(scene, camera);
    if (!rendered) {
      rendered = true;
      ready();
    }
    if (!reduced) frame = requestAnimationFrame(animate);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(animate);
  }
  function resize() {
    const px = Math.min(Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)), 1280);
    renderer.setSize(Math.max(px, 1), Math.max(px, 1), false);
    schedule();
  }
  function resetSoon() {
    clearTimeout(autoReset);
    autoReset = window.setTimeout(() => {
      goal = Math.round(goal / (2 * Math.PI)) * 2 * Math.PI;
      schedule();
    }, 2200);
  }
  function begin(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0) return;
    clearTimeout(autoReset);
    turnStart = 0;
    pointer = e.pointerId;
    canvas.setPointerCapture(pointer);
    start = e.clientX;
    initial = yaw;
    goal = yaw;
  }
  function move(e: PointerEvent) {
    if (pointer && pointer === e.pointerId) {
      goal = initial + (e.clientX - start) * 7 / canvas.clientWidth;
      schedule();
    } else if (e.pointerType === "mouse") {
      targetX = (e.clientX / innerWidth - 0.6) * 0.37;
      targetY = (e.clientY / innerHeight - 0.5) * 0.26;
    }
  }
  function spin() {
    if (motion.matches) {
      goal += Math.PI / 2;
    } else {
      turnFrom = yaw;
      turnStart = performance.now();
    }
    schedule();
    resetSoon();
  }
  function end(e: PointerEvent) {
    if (pointer !== e.pointerId) return;
    pointer = 0;
    if (e.type === "pointerup" && Math.abs(e.clientX - start) < 5) spin();
    else resetSoon();
  }
  function activate(e: MouseEvent) {
    if (e.detail === 0) spin();
  }
  function keyboard(e: KeyboardEvent) {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      turnStart = 0;
      goal += e.key === "ArrowLeft" ? -0.7 : 0.7;
      schedule();
      resetSoon();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      spin();
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  const sizing = new ResizeObserver(resize);
  sizing.observe(canvas);
  observer.observe(canvas);
  canvas.addEventListener("pointerdown", begin);
  window.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
  canvas.addEventListener("keydown", keyboard);
  canvas.addEventListener("click", activate);
  motion.addEventListener("change", schedule);
  document.addEventListener("visibilitychange", schedule);
  resize();

  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(autoReset);
    observer.disconnect();
    sizing.disconnect();
    canvas.removeEventListener("pointerdown", begin);
    window.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerup", end);
    canvas.removeEventListener("pointercancel", end);
    canvas.removeEventListener("keydown", keyboard);
    canvas.removeEventListener("click", activate);
    motion.removeEventListener("change", schedule);
    document.removeEventListener("visibilitychange", schedule);
    robot.root.traverse((object) => {
      if (object instanceof T.Mesh) {
        object.geometry.dispose();
        object.material.dispose();
      }
    });
    robot.face.map.dispose();
    dispose();
  };
}

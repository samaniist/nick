import * as T from "three";
import { makeCase, fitCamera } from "./amazon-scene.model";
import { vertexShader, fragmentShader } from "./amazon-scene.studio";

export function mountCase(
  host: HTMLButtonElement, canvas: HTMLCanvasElement, context: WebGL2RenderingContext,
  kind: string, onReady: () => void, onExpand: (value: boolean) => void,
) {
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(26,1,.1,40);
  const surface = new T.ShaderMaterial({
    vertexShader, fragmentShader, uniforms: { opening: { value: 0 } },
  });
  const { object, pose } = makeCase(kind, surface);
  scene.add(object);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = T.MathUtils.clamp;
  let canDraw = false, disposed = false, visible = false, shown = false;
  let frame = 0, last = 0;
  let yaw = 0, tilt = 0, opening = 0, initial = 1;
  let heading = 0, targetTilt = 0, look = 0, scroll = 0;
  let expanded = false, drag = false, ignoreClick = false;
  let startX = 0, savedHeading = 0;

  // One short introductory lift, then draw only while responding to input.
  function schedule() {
    if (!frame && !disposed && visible && canDraw && !document.hidden) {
      frame = requestAnimationFrame(paint);
    }
  }

  function paint(now: number) {
    frame = 0;
    if (disposed || !visible || document.hidden || !canDraw) return;
    const dt = last ? Math.min((now - last) / 1000, .04) : .016;
    last = now;
    const reduce = motion.matches;
    const amount = reduce ? 1 : 1 - Math.exp(-dt * (drag ? 23 : 8));
    initial = reduce ? 0 : Math.max(0,initial - dt * .64);
    const lift = Math.sin(initial * Math.PI) ** 2;
    const target = expanded ? 1 : reduce ? 0 : .38 * lift + scroll * .77;
    const turn = heading + (reduce ? 0 : look - lift * .097 + scroll * .148);
    const incline = reduce ? 0 : targetTilt;
    yaw += (turn - yaw) * amount;
    tilt += (incline - tilt) * amount;
    opening += (target - opening) * (reduce ? 1 : 1 - Math.exp(-dt * 6.5));
    pose(yaw,tilt,opening);
    surface.uniforms.opening.value = opening;
    renderer.render(scene,camera);
    if (!shown) {
      shown = true;
      onReady();
    }
    if (initial > 0 || Math.abs(turn-yaw) + Math.abs(incline-tilt) + Math.abs(target-opening) > .0007) {
      schedule();
    } else last = 0;
  }

  function readScroll() {
    if (motion.matches || !visible || disposed) return;
    const rect = host.getBoundingClientRect();
    const next = clamp((host.offsetHeight * .11 - rect.top) / Math.max(1,rect.height * .8),0,1);
    if (Math.abs(next - scroll) < .0005) return;
    scroll = next;
    schedule();
  }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canDraw = w > 0 && h > 0;
    if (!canDraw) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2, 1250 / Math.max(w,h));
    renderer.setSize(Math.round(w * ratio), Math.round(h * ratio), false);
    fitCamera(camera,w/h);
    readScroll();
    schedule();
  }
  function pointerDown(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) return;
    drag = true;
    ignoreClick = false;
    startX = event.clientX;
    savedHeading = heading + look;
    host.setPointerCapture(event.pointerId);
  }
  function pointerMove(event: PointerEvent) {
    if (!event.isPrimary) return;
    const rect = host.getBoundingClientRect();
    if (drag) {
      const dx = event.clientX - startX;
      if (Math.abs(dx) < 5 && !ignoreClick) return;
      ignoreClick = true;
      heading = savedHeading + dx * 4.8 / Math.max(1,rect.width);
      look = 0;
    } else if (event.pointerType === "mouse" && !motion.matches) {
      look = ((event.clientX - rect.left) / rect.width - .5) * .46;
      targetTilt = (.5 - (event.clientY - rect.top) / rect.height) * .205;
    }
    schedule();
  }
  function pointerUp() { drag = false; }
  function reset() { look = 0; targetTilt = 0; schedule(); }
  function click(event: MouseEvent) {
    if (event.detail > 0 && ignoreClick) return;
    expanded = !expanded;
    onExpand(expanded);
    initial = 0;
    schedule();
  }
  function key(event: KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "Home") return;
    event.preventDefault();
    initial = 0;
    heading = event.key === "Home" ? 0 : heading + (event.key === "ArrowRight" ? .48 : -.48);
    reset();
  }
  const inView = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) { readScroll(); schedule(); }
  });
  const sizes = new ResizeObserver(resize);
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  host.addEventListener("pointerdown",pointerDown,options);
  host.addEventListener("pointermove",pointerMove,options);
  host.addEventListener("pointerup",pointerUp,options);
  host.addEventListener("lostpointercapture",pointerUp,options);
  host.addEventListener("pointercancel",pointerUp,options);
  host.addEventListener("pointerleave",reset,options);
  host.addEventListener("click",click,options);
  host.addEventListener("keydown",key,options);
  motion.addEventListener("change",reset,options);
  document.addEventListener("visibilitychange",schedule,options);
  window.addEventListener("scroll",readScroll,{...options,passive:true});
  sizes.observe(canvas);
  inView.observe(host);

  return () => {
    disposed = true;
    listeners.abort();
    inView.disconnect();
    sizes.disconnect();
    cancelAnimationFrame(frame);
    for (const layer of object.children) if (layer instanceof T.Mesh) layer.geometry.dispose();
    surface.dispose();
    renderer.dispose();
  };
}

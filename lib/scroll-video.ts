/** Retain the latest scroll request while the decoder is busy or buffering. */
export function createScrollVideo(video: HTMLVideoElement, enabled: () => boolean) {
  let progress = 0;
  let disposed = false;
  let frame = 0;
  const flush = () => {
    frame = 0;
    if (disposed || !enabled() || video.seeking || video.readyState < 1 || !Number.isFinite(video.duration)) return;
    // These films are 24 fps. Fractional-frame seeks repeatedly decode the same
    // image on high-refresh displays; address each frame once instead.
    const lastFrame = Math.max(0, Math.ceil(video.duration * 24) - 1);
    const time = Math.round(progress * lastFrame) / 24;
    if (Math.abs(video.currentTime - time) < 1 / 240) return;
    // Metadata is enough to seek. Waiting for current-frame data can leave a
    // paused decoder stuck after the browser evicts its offscreen frame.
    video.currentTime = time;
  };
  // Give the browser a rendering opportunity between seeks, including seeks
  // queued while decoding. Never recursively seek from the seeked event.
  const schedule = () => {
    if (!disposed && !frame) frame = requestAnimationFrame(flush);
  };
  const events = ['loadedmetadata', 'loadeddata', 'canplay', 'seeked'] as const;
  events.forEach(event => video.addEventListener(event, schedule));
  return {
    setProgress(value: number) {
      progress = Math.max(0, Math.min(1, value));
      schedule();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      events.forEach(event => video.removeEventListener(event, schedule));
    },
  };
}

/** Scroll films need random access to the whole file, not streaming ranges.
 * A paused <video> may stop preloading and stall its next seek on the network.
 * Keep the poster until a complete local Blob is available. */
export function createScrollVideoSource(video: HTMLVideoElement, onError: () => void) {
  let controller: AbortController | null = null;
  let pending: Promise<boolean> | null = null;
  let objectUrl: string | null = null;
  let disposed = false;

  const reset = () => {
    controller?.abort();
    controller = null;
    pending = null;
    video.pause();
    video.removeAttribute("src");
    video.load();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = null;
  };

  return {
    load(src: string): Promise<boolean> {
      if (disposed) return Promise.resolve(false);
      if (pending) return pending;
      const request = new AbortController();
      controller = request;
      pending = (async () => {
        try {
          const response = await fetch(src, { signal: request.signal, priority: "low" });
          if (!response.ok) throw new Error(`Video request failed: ${response.status}`);
          const blob = await response.blob();
          if (disposed || request.signal.aborted) return false;
          objectUrl = URL.createObjectURL(blob);
          video.preload = "auto";
          video.src = objectUrl;
          video.load();
          return true;
        } catch {
          if (!disposed && !request.signal.aborted) onError();
          return false;
        }
      })();
      return pending;
    },
    reset,
    dispose() {
      disposed = true;
      reset();
    },
  };
}

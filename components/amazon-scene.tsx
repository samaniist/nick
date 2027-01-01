"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./amazon-scene.module.css";

type SceneProps = { kind: string; lang: "en" | "de" };

export default function AmazonScene(props: SceneProps) {
  return <Case key={props.kind} {...props} />;
}

function Case({ kind, lang }: SceneProps) {
  const host = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready,setReady] = useState(false);
  const [expanded,setExpanded] = useState(false);

  useEffect(() => {
    const button = host.current!, surface = canvas.current!;
    let release: (() => void) | undefined, revision = 0;
    async function load() {
      const id = ++revision;
      try {
        const gl = surface.getContext("webgl2", {
          alpha: true, antialias: true, powerPreference: "low-power",
        });
        if (!gl) return;
        const { mountCase } = await import("./amazon-scene.renderer");
        if (id !== revision || gl.isContextLost()) return;
        release = mountCase(button, surface, gl, kind, () => setReady(true),setExpanded);
      } catch {
        // Asset failures and unavailable GPUs retain the server-rendered still.
      }
    }
    function lost(event: Event) {
      event.preventDefault();
      revision++;
      release?.();
      release = undefined;
      setReady(false);
      setExpanded(false);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void load();
    },{rootMargin:"120px"});
    observer.observe(button);
    surface.addEventListener("webglcontextlost",lost);
    surface.addEventListener("webglcontextrestored",load);
    return () => {
      revision++;
      observer.disconnect();
      surface.removeEventListener("webglcontextlost",lost);
      surface.removeEventListener("webglcontextrestored",load);
      release?.();
    };
  },[kind]);

  return (
    <button ref={host} type="button" className={s.stage} disabled={!ready}
      data-amazon-scene={kind} data-ready={ready}
      aria-pressed={expanded} aria-hidden={!ready}
      aria-label={lang === "de"
        ? "3D-Verpackung öffnen oder schließen. Zum Drehen ziehen oder Pfeiltasten verwenden."
        : "Open or close the 3D case. Drag or use the arrow keys to turn it."}>
      <Image src={"/amazon-scene/" + kind + ".webp"} alt="" fill unoptimized loading="eager"
        className={s.still} draggable={false} />
      <canvas ref={canvas} className={s.canvas} aria-hidden="true" />
    </button>
  );
}

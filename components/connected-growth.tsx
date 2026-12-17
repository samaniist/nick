import { ArrowUpRight } from "./icons";
import Image from "next/image";
import Link from "next/link";
import type { RefObject } from "react";
import "./connected-growth.css";


/** Live typography and links stay separate from the cinematic background. */
export default function ConnectedGrowth({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  return (
    <section ref={sectionRef} id="connected-growth" className="connected-growth" aria-labelledby="connected-growth-title">
      <div className="connected-growth-static" aria-hidden="true">
        <Image src="/case-studies/mag-home.png" alt="" width={1672} height={941} sizes="100vw" />
      </div>
      <div className="connected-growth-heading">
        <p className="connected-growth-eyebrow">02 / MAG Rénovation · Concept</p>
        <h2 id="connected-growth-title"><span className="reveal-line"><span>From blueprint</span></span><span className="reveal-line"><span className="cg-accent">to browser.</span></span></h2>
        <Link className="engine-demo" href="/mag">Open the live demo <ArrowUpRight/></Link>
      </div>
      <p className="connected-growth-note">One studio. Every connection counts.</p>
    </section>
  );
}

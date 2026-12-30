"use client";

import { localize, type Lang } from "@/lib/i18n";

import { Archivo_Black } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

import Magnetic from "@/components/magnetic";
import { useInView } from "@/components/viz-hooks";
import { ArrowUpRight } from "@/components/icons";

const archivoBlack = Archivo_Black({ weight: "400", subsets: ["latin"] });

function Rise({
  inView,
  delay,
  className = "",
  children,
}: {
  inView: boolean;
  delay: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${inView ? "viz-rise" : "opacity-0"} ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* Slowly spinning "start a project" badge; spins faster on hover. */
function SpinBadge({de}:{de:boolean}) {
  return (
    <a
      href="mailto:hello@nexlytic.de"
      aria-label={de ? "Projekt starten" : "Start a project"}
      className="group relative block h-40 w-40 sm:h-44 sm:w-44"
    >
      <svg
        viewBox="0 0 160 160"
        className="h-full w-full animate-[spin_16s_linear_infinite] motion-reduce:animate-none group-hover:[animation-duration:6s]"
        aria-hidden="true"
      >
        <defs>
          <path
            id="badge-circle"
            d="M80,80 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0"
          />
        </defs>
        <text
          className="fill-zinc-300 uppercase transition-colors group-hover:fill-white"
          style={{ fontSize: "10px", letterSpacing: "1.5px" }}
        >
          {/* textLength pins the text to the full circumference so the loop has no seam */}
          <textPath href="#badge-circle" textLength="389" lengthAdjust="spacingAndGlyphs">
            {de ? "Projekt starten • Projekt starten • Projekt starten •" : "Start a project • Start a project • Start a project •"}{" "}
          </textPath>
        </text>
      </svg>
      <span
        className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/15 text-2xl text-white transition-all duration-300 group-hover:bg-white group-hover:text-black"
        aria-hidden="true"
      >
        <ArrowUpRight className="h-6 w-6" />
      </span>
    </a>
  );
}

export default function Footer({ showCta = true, lang="en" }: { showCta?: boolean; lang?: Lang }) {
  const de = lang === "de";
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <footer ref={ref} className="relative bg-black font-sans text-white">

      {/* CTA band */}
      {showCta && (
        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-24 sm:px-10 lg:grid-cols-[1fr_minmax(280px,380px)] lg:items-center lg:gap-8">
        <div>
          <Rise inView={inView} delay={0}>
            <p className="text-base font-medium text-zinc-400">{de ? "Bereit für den nächsten Schritt?" : "Ready for real growth?"}</p>
          </Rise>
          <Rise inView={inView} delay={80}>
            <h2
              className={`${archivoBlack.className} mt-4 text-4xl uppercase leading-[1.02] tracking-[-0.01em] text-transparent sm:text-6xl lg:text-7xl`}
              style={{ WebkitTextStroke: "2px #fafafa" }}
            >
              {de ? "Arbeiten wir" : "Let’s Work"}
              <br />
              {de ? "zusammen." : "Together"}
            </h2>
          </Rise>
          <Rise inView={inView} delay={160}>
            <Magnetic className="mt-10">
              <a
                href="mailto:hello@nexlytic.de"
                className="inline-block rounded-[3px] bg-white px-6 py-3 text-[15px] font-medium text-black transition-colors hover:bg-zinc-200"
              >
                {de ? "Kontakt aufnehmen" : "Get in touch now"}
              </a>
            </Magnetic>
          </Rise>
        </div>

        <div className="flex flex-col gap-10 lg:items-end">
          <Rise inView={inView} delay={240}>
            <p className="max-w-sm text-base leading-relaxed text-zinc-400 sm:text-lg">
              {de ? "Ob Website oder Kampagne, wir messen, welche Maßnahmen Ihrem Unternehmen Anfragen und Umsatz bringen." : "Nexlytic stands for data-driven marketing and strategic growth. We combine creativity with measurable results for lasting success."}
            </p>
          </Rise>
          <Rise inView={inView} delay={320}>
            <Magnetic strength={0.35}>
              <SpinBadge de={de} />
            </Magnetic>
          </Rise>
        </div>
        </div>
      )}

      {/* link columns */}
      <div className="border-t border-white/10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[1fr_auto]">
          <div>
            <Image
              src="/nexlytic.svg"
              alt="Nexlytic"
              width={144}
              height={32}
              className="h-9 w-auto"
            />
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-zinc-400">
              {de ? "Ihre Digitalagentur in München für Webdesign, E-Commerce und Marketing." : "Your digital agency for measurable growth and sustainable results."}
            </p>
            <a
              href="mailto:hello@nexlytic.de"
              className="mt-4 inline-block text-[15px] text-zinc-400 transition-colors hover:text-white"
            >
              hello@nexlytic.de
            </a>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8 sm:justify-self-end lg:gap-10">
            <a href="tel:+4917670767725" className="group flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[18px] w-[18px]"
                  aria-hidden="true"
                >
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                </svg>
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.18em] text-zinc-500">
                  {de ? "Telefon" : "Call us"}
                </span>
                <span className="mt-0.5 block text-[15px] text-zinc-200 transition-colors group-hover:text-white">
                  +49 176 70767725
                </span>
              </span>
            </a>

            <span className="hidden h-10 w-px bg-white/10 sm:block" aria-hidden="true" />

            <a
              href="https://maps.google.com/?q=M%C3%BCnchen%2C+Deutschland"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[18px] w-[18px]"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.18em] text-zinc-500">
                  {de ? "Standort" : "Location"}
                </span>
                <span className="mt-0.5 block text-[15px] text-zinc-200 transition-colors group-hover:text-white">
                  {de ? "München, Deutschland" : "Munich, Germany"}
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-7">
          <p className="text-center text-sm text-zinc-500 sm:text-left">
            Copyright © 2026 Nexlytic | {de ? "Alle Rechte vorbehalten" : "All rights reserved"}
          </p>
          <nav
            aria-label={de ? "Rechtliche Informationen" : "Legal information"}
            className="flex items-center justify-center gap-2 sm:justify-end"
          >
            <Link
              href={localize("/impressum",lang)}
              className="inline-flex min-h-11 items-center rounded-full px-4 text-sm text-zinc-400 transition-colors duration-200 hover:bg-white/[0.05] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {de ? "Impressum" : "Legal notice"}
            </Link>
            <Link
              href={localize("/datenschutz",lang)}
              className="inline-flex min-h-11 items-center rounded-full px-4 text-sm text-zinc-400 transition-colors duration-200 hover:bg-white/[0.05] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {de ? "Datenschutz" : "Privacy"}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

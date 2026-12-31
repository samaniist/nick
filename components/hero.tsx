import type { Lang } from "@/lib/i18n";
import StudioIntro from "./home/studio-intro";
import Image from "next/image";
import HeroFilm from "@/components/hero-film";

/* Client logos, all rendered as flat light-gray marks on transparent
   backgrounds via brightness-0 invert. */
const clients = [
  { name: "PHM Connect", src: "/clients/phm.png", width: 500, height: 500, size: "h-13" },
  { name: "Mondzorg Haveneiland", src: "/clients/haveneiland.png", width: 800, height: 200, size: "h-10" },
  { name: "Fiberglasdiscount", src: "/clients/fiberglasdiscount.svg", width: 990, height: 199, size: "h-8" },
  { name: "Mondzorgpraktijk Veenendaal", src: "/clients/veenendaal.png", width: 347, height: 60, size: "h-8" },
  { name: "Smoke Gigant", src: "/clients/smoke-gigant.png", width: 180, height: 50, size: "h-8" },
  { name: "Atlantis Integrative Medicine & Psychiatry", src: "/clients/atlantis.png", width: 2992, height: 620, size: "h-9" },
];

export default function Hero({ showClients = true, lang="en" }: { showClients?: boolean; lang?: Lang }) {
  const de = lang === "de";
  return (
    <>
      <HeroFilm lang={lang}>
        <div data-nx-spacer="" aria-hidden="true" />
        <StudioIntro lang={lang} />
      </HeroFilm>
      {showClients && <div id="hero-clients" className="hero-film-clients relative z-10 flex flex-col gap-y-4 px-6 pb-12 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-12 sm:gap-y-5 sm:px-10 lg:px-14">
        <span className="text-[17px] font-semibold">{de ? "Unsere Kunden" : "Trusted By:"}</span>

        {/* mobile: one endless sliding row (same seamless two-copy marquee as
            the growth-partner strip), edges faded out with a mask */}
        <div
          className="overflow-hidden sm:hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          }}
        >
          <ul className="gp-marquee flex w-max items-center">
            {[...clients, ...clients].map((c, i) => (
              <li key={`${c.name}-${i}`} className="mr-8" aria-hidden={i >= clients.length}>
                <Image
                  src={c.src}
                  alt={i < clients.length ? c.name : ""}
                  width={c.width}
                  height={c.height}
                  unoptimized={c.src.endsWith(".svg")}
                  className="h-6 w-auto max-w-none brightness-0 invert opacity-55"
                />
              </li>
            ))}
          </ul>
        </div>

        {/* tablet/desktop: the wrapping list as before */}
        <ul className="hidden flex-wrap items-center gap-x-10 gap-y-6 sm:flex">
          {clients.map((c) => (
            <li key={c.name}>
              <Image
                src={c.src}
                alt={c.name}
                width={c.width}
                height={c.height}
                unoptimized={c.src.endsWith(".svg")}
                className={`${c.size} w-auto max-w-none brightness-0 invert opacity-55 transition-opacity duration-300 hover:opacity-90`}
              />
            </li>
          ))}
        </ul>
      </div>}
    </>
  );
}

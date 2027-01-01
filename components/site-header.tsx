"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { localize, type Lang } from "@/lib/i18n";
import LanguageSwitch from "./language-switch";
import { ArrowUpRight } from "./icons";
import MegaPreview from "./mega-preview";
import { glyphs, menuCatalog, type Section, type Menu } from "./menu-catalog";
import s from "./site-header.module.css";

const compact = "(max-width: 1059px)";

function Panel({ menu, active, drawer, path }: {
  menu: Menu; active: boolean; drawer: boolean; path: string;
}) {
  const first = menu.groups[0].items[0];
  const [preview, setPreview] = useState(first);
  return (
    <div id={"nx-panel-" + menu.id} className={s.panel} inert={!active}
      onPointerLeave={() => setPreview(first)}>
      <div className={s.grid}>
        {menu.groups.map(group => (
          <div className={s.column} key={group.title}>
            <p className={s.groupName}>{group.title}</p>
            {group.items.map(item => (
              <a key={item.href} href={item.href} className={s.entry}
                aria-current={path === item.href ? "page" : undefined}
                onPointerEnter={event => {
                  if (!drawer && event.pointerType === "mouse") setPreview(item);
                }}
                onFocus={() => { if (!drawer) setPreview(item); }}>
                <svg className={s.glyph} aria-hidden="true" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
                  <path d={glyphs[item.icon]} />
                </svg>
                <span>{item.label}{item.detail && <small>{item.detail}</small>}</span>
              </a>
            ))}
          </div>
        ))}
        <div className={s.feature}>
          <div className={s.art} aria-hidden="true">
            {active && !drawer && <MegaPreview kind={preview.kind} />}
            <span key={preview.href}>{preview.label}</span>
          </div>
          <a className={s.overview} href={menu.href} aria-current={path === menu.href ? "page" : undefined}>
            {menu.overview}<ArrowUpRight strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function SiteHeader({ lang }: { lang: Lang }) {
  // A new route should never inherit a previously open panel or scroll lock.
  const path = usePathname();
  return <Navigation key={path} path={path} lang={lang} />;
}

function Navigation({ path, lang }: { path: string; lang: Lang }) {
  const de = lang === "de";
  const menus = useMemo(() => menuCatalog(lang), [lang]);
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const [section, setSection] = useState<Section | null>(null);
  const [drawer, setDrawer] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const hoverOnly = useRef(false);
  const expanded = drawer || Boolean(section);
  const href = (url: string) => localize(url, lang);
  const current = path.startsWith(href("/services/shopify")) ? "shopify"
    : path.startsWith(href("/services/amazon")) ? "amazon"
    : path.startsWith(href("/services")) ? "services" : path.includes("/tools/") ? "tools" : null;

  const close = useCallback(() => {
    window.clearTimeout(timer.current);
    hoverOnly.current = false;
    setSection(null);
    setDrawer(false);
  }, []);

  useEffect(() => {
    const header = root.current!;
    const size = matchMedia(compact);
    let lastY = window.scrollY;
    function scroll() {
      const y = Math.max(0, window.scrollY);
      if (Math.abs(y - lastY) < 6 && y > 0) return;
      header.toggleAttribute("data-scrolled", y > 12);
      header.toggleAttribute("data-hidden", y > header.offsetHeight && y > lastY);
      lastY = y;
    }
    header.toggleAttribute("data-scrolled", lastY > 12);
    size.addEventListener("change", close);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("pageshow", close);
    window.addEventListener("hashchange", close);
    return () => {
      window.clearTimeout(timer.current);
      size.removeEventListener("change", close);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pageshow", close);
      window.removeEventListener("hashchange", close);
    };
  }, [close]);

  useEffect(() => {
    if (!expanded) return;
    const header = root.current!;
    // Keep the mobile drawer modal without altering any existing inert regions.
    const behind = drawer ? Array.from(document.body.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement && child !== header &&
        !child.inert && !child.matches("script,link,style")
    ) : [];
    behind.forEach(child => { child.inert = true; });
    function dismiss(event: Event) {
      if (!header.contains(event.target as Node)) close();
    }
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        const target = drawer ? burger.current :
          header.querySelector<HTMLButtonElement>('[aria-controls="nx-panel-' + section + '"]');
        close();
        target?.focus({ preventScroll: true });
      }
      if (drawer && event.key === "Tab") {
        const items = header.querySelectorAll<HTMLElement>("a[href],button");
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", keydown);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      behind.forEach(child => { child.inert = false; });
      document.removeEventListener("keydown", keydown);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, [expanded, drawer, section, close]);

  function select(id: Section, hover = false) {
    window.clearTimeout(timer.current);
    hoverOnly.current = hover;
    setSection(id);
    if (drawer) {
      // The preceding accordion can collapse above the new heading.
      requestAnimationFrame(() => {
        const target = list.current?.querySelector<HTMLButtonElement>('[aria-controls="nx-panel-' + id + '"]');
        if (target && list.current) {
          list.current.scrollTop += target.getBoundingClientRect().top - list.current.getBoundingClientRect().top;
        }
      });
    }
  }

  // Leave a short corridor for diagonal mouse movements toward the last column.
  function leavePanels() {
    window.clearTimeout(timer.current);
    if (!drawer && section) timer.current = window.setTimeout(close, 240);
  }

  return (
    <header ref={root} data-nx-menu="" data-open={expanded} data-drawer={drawer}
      className={s.header}
      onFocus={event => {
        if (!drawer && section && !event.target.closest("." + s.disclosure)) close();
      }}
      onClick={event => {
        if ((event.target as Element).closest("a")) close();
      }}
      onPointerOver={event => {
        if ((event.target as Element).closest('[id^="nx-panel-"]')) window.clearTimeout(timer.current);
      }}
      onPointerLeave={event => {
        window.clearTimeout(timer.current);
        if (!drawer && event.pointerType === "mouse" && !root.current?.querySelector(":focus-visible")) {
          timer.current = window.setTimeout(close, 250);
        }
      }}
      onPointerEnter={() => window.clearTimeout(timer.current)}>
      <nav className={s.bar} aria-label={de ? "Hauptnavigation" : "Primary navigation"}>
        <a className={s.brand} href={href("/")} aria-label={de ? "Nexlytic Startseite" : "Nexlytic home"}>
          <Image src="/nexlytic.svg" alt="Nexlytic" width={162} height={36} unoptimized />
        </a>
        <button ref={burger} type="button" className={s.burger} aria-controls="nx-navigation"
          aria-label={drawer ? (de ? "Menü schließen" : "Close menu") : (de ? "Menü öffnen" : "Open menu")}
          aria-expanded={drawer} onClick={() => drawer ? close() : setDrawer(true)}>
          <span /><span />
        </button>
        {drawer && !section && (
          <svg className={s.watermark} aria-hidden="true" viewBox="0 0 40 48">
            <path fill="currentColor" d="M0 42 7 6H18L34 42H23L14 21 10 42Z M29 6H40L34 36 27 20Z" />
          </svg>
        )}
        <div className={s.list} ref={list} id="nx-navigation">
          {menus.map(menu => {
            const active = section === menu.id;
            return (
              <div key={menu.id} className={s.disclosure}>
                <button type="button" className={s.trigger} aria-expanded={active}
                  data-current={menu.id === current} aria-controls={"nx-panel-" + menu.id}
                  onPointerEnter={event => {
                    if (event.pointerType !== "mouse" || matchMedia(compact).matches) return;
                    window.clearTimeout(timer.current);
                    if (!active) timer.current = window.setTimeout(() => select(menu.id, true), 140);
                  }}
                  onPointerLeave={() => window.clearTimeout(timer.current)}
                  onFocus={event => {
                    if (!drawer && !active && event.currentTarget.matches(":focus-visible")) close();
                  }}
                  onKeyDown={event => {
                    if (event.key !== "ArrowDown") return;
                    event.preventDefault();
                    select(menu.id);
                    requestAnimationFrame(() => document.getElementById("nx-panel-" + menu.id)?.querySelector("a")?.focus());
                  }}
                  onClick={() => {
                    window.clearTimeout(timer.current);
                    if (active && !hoverOnly.current) setSection(null);
                    else select(menu.id);
                  }}>
                  {menu.title}
                  <svg viewBox="0 0 16 16" aria-hidden="true" fill="none">
                    <path d="m3.5 6 4.5 4.5L12.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <Panel menu={menu} path={path} active={active} drawer={drawer} />
              </div>
            );
          })}
          <a className={s.direct} href={href("/case-studies")}
            aria-current={path === href("/case-studies") ? "page" : undefined}
            onPointerEnter={leavePanels}>
            {de ? "Referenzen" : "Our Work"}<ArrowUpRight />
          </a>
          <a className={s.direct} href={href("/#about-saman")} onPointerEnter={leavePanels}>
            {de ? "Über uns" : "About"}<ArrowUpRight />
          </a>
        </div>
        <LanguageSwitch />
        <a className={s.talk} href={href("/contact")} onPointerEnter={leavePanels}>
          {de ? "Erstgespräch" : "Let’s Talk"} <ArrowUpRight strokeWidth={1.8} />
        </a>
      </nav>
    </header>
  );
}

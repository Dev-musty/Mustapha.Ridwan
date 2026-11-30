import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { LuArrowLeft, LuArrowUpRight } from "react-icons/lu";
import { profile } from "../content";
import lockup from "../assets/brand/mustrid-lockup.svg";
import { delay, useReveal } from "./useReveal";

/* ---------- Scroll reveal wrapper ---------- */

export function Reveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const [ref, shown] = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${shown ? "is-visible" : ""} ${className}`} style={delay(delayMs)}>
      {children}
    </div>
  );
}

/* ---------- Corner brackets (top-right + bottom-left) ---------- */

export function Corners({ size = 14 }: { size?: number }) {
  const bar = "absolute bg-metal-50";
  return (
    <>
      <span aria-hidden className="corner corner-tr pointer-events-none absolute -top-[2px] -right-[2px]" style={{ width: size, height: size }}>
        <span className={`${bar} left-0 top-0 h-[2px] w-full`} />
        <span className={`${bar} right-0 top-0 w-[2px] h-full`} />
      </span>
      <span aria-hidden className="corner corner-bl pointer-events-none absolute -bottom-[2px] -left-[2px]" style={{ width: size, height: size }}>
        <span className={`${bar} left-0 bottom-0 h-[2px] w-full`} />
        <span className={`${bar} left-0 top-0 w-[2px] h-full`} />
      </span>
    </>
  );
}

/* ---------- Logo ---------- */

/**
 * Brand lockup: MR mark + "mustrid", exported from Figma as one outlined SVG
 * so the wordmark sits on the same baseline as the MR letters.
 * 28px tall on mobile, 32px from tablet up.
 */
export function Logo() {
  return (
    <Link to="/" aria-label="mustrid, home" className="hover-lift flex items-center">
      <img src={lockup} alt="" width={119} height={32} className="h-7 w-auto md:h-8" />
    </Link>
  );
}

/** Top bar used on subpages. */
export function PageHeader() {
  return (
    <header className="px-5 pt-6 md:px-12 md:pt-7 lg:px-20 lg:pt-8">
      <div className="mx-auto flex h-7 max-w-[1280px] items-center md:h-8 lg:h-11">
        <Logo />
      </div>
    </header>
  );
}

/* ---------- Footer ---------- */

export function Footer({ tone = "page" }: { tone?: "landing" | "page" }) {
  const sub = tone === "landing" ? "text-fog" : "text-metal-300";
  const head = tone === "landing" ? "text-mist" : "text-metal-50";
  return (
    <footer className="relative border-t border-white/[0.06] bg-metal-950 px-5 pt-14 pb-8 md:px-12 md:pt-[72px] md:pb-10 lg:px-20 lg:pt-[88px] lg:pb-11">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 md:gap-16 lg:gap-[72px]">
        <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="flex flex-col gap-3">
            <h2 className={`${head} font-semibold text-[24px] md:text-[32px] leading-[1.15] max-w-[330px] md:max-w-[420px] lg:max-w-[520px]`}>
              Hiring for a backend or AI engineering role?
            </h2>
            <p className={`${sub} text-[14px] md:text-[16px]`}>
              Available for hire. Based in Lagos, open to remote roles.
            </p>
          </div>
          <div className="flex shrink-0 items-start gap-2.5">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-[2px] bg-metal-50 px-5 py-[13px] text-[16px] font-medium text-metal-950 transition-[background-color,transform] duration-200 hover:bg-white active:scale-[0.98]"
            >
              Let’s talk
            </a>
            <Link
              to="/projects"
              className="group flex items-center gap-2.5 rounded-[2px] border border-white/10 bg-white/[0.06] py-[13px] pl-5 pr-3.5 text-[16px] font-medium text-metal-50 transition-colors duration-200 hover:border-white/25 hover:bg-white/10"
            >
              My work
              <span className="flex size-5 items-center justify-center rounded-full bg-white/[0.16]">
                <LuArrowUpRight size={12} aria-hidden className="nudge nudge-out" />
              </span>
            </Link>
          </div>
        </div>
        <div className="flex items-start justify-between text-[14px] md:text-[16px]">
          <span className={head}>{profile.domain}</span>
          <span className={sub}>© {profile.year} {profile.name}</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Page shell for subpages ---------- */

export function PageShell({
  children,
  width,
  top = "list",
}: {
  children: ReactNode;
  width: number;
  top?: "list" | "detail";
}) {
  const pt = top === "list" ? "pt-12 md:pt-16 lg:pt-[72px]" : "pt-10 md:pt-14 lg:pt-16";
  return (
    <div className="page-bg min-h-screen">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="relative">
        <PageHeader />
        <main className={`px-5 pb-[72px] md:px-12 md:pb-24 lg:px-20 lg:pb-[120px] ${pt}`}>
          <div className="rise mx-auto w-full" style={{ maxWidth: width }}>
            {children}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export function BackLink({ to, label, arrow = "icon" }: { to: string; label: string; arrow?: "icon" | "text" }) {
  if (arrow === "text") {
    return (
      <Link to={to} className="group inline-block text-[16px] font-medium text-metal-300 transition-colors duration-200 hover:text-metal-50">
        <span className="nudge nudge-back">←</span> {label}
      </Link>
    );
  }
  return (
    <Link to={to} className="group inline-flex items-center gap-2 text-[14px] font-medium text-metal-300 transition-colors duration-200 hover:text-metal-50">
      <LuArrowLeft size={14} aria-hidden className="nudge nudge-back" />
      {label}
    </Link>
  );
}

/* ---------- Bulleted points ---------- */

export function Points({
  items,
  size = "md",
  gap = "gap-3",
  stagger = false,
}: {
  items: string[];
  size?: "md" | "lg";
  gap?: string;
  /** Fade items in one by one when a parent has data-open="true". */
  stagger?: boolean;
}) {
  const text =
    size === "lg"
      ? "text-[16px] leading-[1.65] lg:text-[18px]"
      : "text-[16px] leading-[1.6]";
  const dot = size === "lg" ? "mt-[10px] lg:mt-[12px]" : "mt-[9px]";
  return (
    <ul className={`flex flex-col ${gap}`}>
      {items.map((t, i) => (
        <li
          key={t}
          className={`flex items-start gap-3.5 ${stagger ? "stagger-item" : ""}`}
          style={stagger ? delay(80 + i * 55) : undefined}
        >
          <span aria-hidden className={`${dot} size-[5px] shrink-0 rounded-full bg-metal-300`} />
          <span className={`${text} flex-1 text-metal-200`}>{t}</span>
        </li>
      ))}
    </ul>
  );
}

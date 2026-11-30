import { Link } from "react-router-dom";
import roadDesktop from "../assets/journey/road-desktop.svg";
import roadTablet from "../assets/journey/road-tablet.svg";
import roadMobile from "../assets/journey/road-mobile.svg";
import { journey, toolkit, type JourneyStop } from "../content";
import { Arrow, SkillGlyph } from "./icons";
import { Corners } from "./ui";
import { delay, useReveal } from "./useReveal";

type Variant = "desktop" | "tablet" | "mobile";

/* Stop positions inside the road box, taken from the Figma frames. */
const LAYOUT: Record<
  Variant,
  {
    road: string;
    w: number;
    h: number;
    stops: { x: number; y: number; w: number; align: "start" | "end" }[];
  }
> = {
  desktop: {
    road: roadDesktop,
    w: 860,
    h: 790,
    stops: [
      { x: 560, y: 190, w: 300, align: "start" },
      { x: 0, y: 308, w: 300, align: "end" },
      { x: 560, y: 426, w: 300, align: "start" },
      { x: 0, y: 544, w: 300, align: "end" },
      { x: 560, y: 650, w: 300, align: "start" },
    ],
  },
  tablet: {
    road: roadTablet,
    w: 576,
    h: 700,
    stops: [
      { x: 388, y: 70, w: 182, align: "start" },
      { x: 6, y: 188, w: 182, align: "end" },
      { x: 388, y: 306, w: 182, align: "start" },
      { x: 6, y: 424, w: 182, align: "end" },
      { x: 388, y: 532, w: 182, align: "start" },
    ],
  },
  mobile: {
    road: roadMobile,
    w: 308,
    h: 820,
    stops: [
      { x: 112, y: 60, w: 192, align: "start" },
      { x: 112, y: 202, w: 192, align: "start" },
      { x: 112, y: 344, w: 192, align: "start" },
      { x: 112, y: 486, w: 192, align: "start" },
      { x: 112, y: 618, w: 192, align: "start" },
    ],
  },
};

const STOP_TEXT: Record<Variant, { title: string; body: string; pad: string }> = {
  desktop: { title: "text-[18px]", body: "text-[14px] leading-[20px]", pad: "pt-3 pb-3.5 px-3.5" },
  tablet: { title: "text-[16px]", body: "text-[14px] leading-[18px]", pad: "pt-2.5 pb-3 px-3" },
  mobile: { title: "text-[14px]", body: "text-[12px] leading-[16px]", pad: "pt-2.5 pb-3 px-3" },
};

function Stop({ stop, variant, pos, shown, index }: { stop: JourneyStop; variant: Variant; pos: (typeof LAYOUT)["desktop"]["stops"][number]; shown: boolean; index: number }) {
  const t = STOP_TEXT[variant];
  const end = pos.align === "end";
  const fluid = variant === "mobile";
  return (
    <li
      className={`reveal ${shown ? "is-visible" : ""} absolute flex flex-col gap-1.5 ${end ? "items-end text-right" : "items-start"} ${
        stop.current
          ? `rounded-[2px] bg-metal-50 shadow-[0_0_24px_rgba(255,255,255,0.12)] ${t.pad}`
          : ""
      }`}
      style={{
        left: pos.x,
        top: pos.y,
        width: fluid ? `min(${pos.w}px, calc(100% - ${pos.x + 4}px))` : pos.w,
        ...delay(500 + index * 180),
      }}
    >
      <span
        className={`rounded-[1px] px-1.5 py-[3px] font-mono text-[12px] font-bold tracking-[0.05em] ${
          stop.current ? "bg-metal-950 text-mist" : "bg-metal-50 text-coal"
        }`}
      >
        {stop.date}
      </span>
      <span className={`${t.title} font-semibold ${stop.current ? "text-coal" : "text-mist"}`}>{stop.title}</span>
      <span className={`${t.body} ${stop.current ? "text-slate" : "text-fog"}`}>{stop.body}</span>
    </li>
  );
}

function Road({ variant, shown }: { variant: Variant; shown: boolean }) {
  const l = LAYOUT[variant];
  return (
    <div
      className="relative overflow-hidden"
      style={variant === "mobile" ? { width: "100%", maxWidth: l.w, height: l.h } : { width: l.w, height: l.h }}
    >
      <img src={l.road} alt="" aria-hidden width={l.w} height={l.h} className={`road-draw ${shown ? "is-visible" : ""} absolute left-0 top-0 max-w-none`} />
      <ol aria-label="Career journey">
        {journey.map((s, i) => (
          <Stop key={s.date} stop={s} variant={variant} pos={l.stops[i]} shown={shown} index={i} />
        ))}
      </ol>
    </div>
  );
}

/* Toolkit tiles in an inverted L around the card's top-left corner. */
function Toolkit({ variant, shown }: { variant: Variant; shown: boolean }) {
  const cfg = {
    desktop: { tile: 52, step: 62, x0: -26, y0: -26, across: 7, logo: 24, viewAll: { x: 406, y: -10 } },
    tablet: { tile: 52, step: 56, x0: -26, y0: -26, across: 7, logo: 24, viewAll: { x: 370, y: -10 } },
    mobile: { tile: 32, step: 38, x0: -4, y0: -16, across: 5, logo: 17, viewAll: { x: 188, y: -10 } },
  }[variant];
  const small = variant === "mobile";
  return (
    <>
      <ul aria-label="Toolkit">
        {toolkit.map((t, i) => {
          const row = i < cfg.across;
          const x = row ? cfg.x0 + i * cfg.step : cfg.x0;
          const y = row ? cfg.y0 : cfg.y0 + (i - cfg.across + 1) * cfg.step;
          return (
            <li
              key={t.name}
              title={t.name}
              className={`pop ${shown ? "is-visible" : ""} absolute flex items-center justify-center border border-white/10 ${
                t.inverted ? "bg-metal-50 text-metal-950" : "bg-metal-700 text-metal-50"
              } ${small ? "rounded-[1.5px] drop-shadow-[0_6px_6px_rgba(5,10,26,0.5)]" : "rounded-[2px] drop-shadow-[0_8px_8px_rgba(5,10,26,0.5)]"}`}
              style={{ left: x - 1, top: y - 1, width: cfg.tile, height: cfg.tile, ...delay(i * 45) }}
            >
              <SkillGlyph icon={t.icon} size={cfg.logo} />
              <span className="sr-only">{t.name}</span>
            </li>
          );
        })}
      </ul>
      <Link
        to="/skills"
        className={`pop ${shown ? "is-visible" : ""} group absolute flex items-center gap-1.5 text-[14px] font-medium leading-[1.4] text-mist`}
        style={{ left: cfg.viewAll.x - 1, top: cfg.viewAll.y - 1, ...delay(cfg.across * 45) }}
      >
        View all <Arrow className="nudge nudge-x" />
      </Link>
    </>
  );
}

export function Journey() {
  const [ref, shown] = useReveal<HTMLElement>(0.1);
  return (
    <section ref={ref} aria-labelledby="journey-title">
      {/* Desktop */}
      <div className="hidden lg:block">
        <div className="card relative mx-auto h-[860px] w-[960px]">
          <div className="absolute left-[39px] top-[43px]">
            <h2 id="journey-title" className="absolute left-10 top-0 z-10 w-[400px] text-[40px] font-bold leading-[1.1] tracking-[-0.02em] text-mist">
              JOURNEY
            </h2>
            <p className="absolute left-10 top-[52px] z-10 flex items-center gap-[0.6ch] whitespace-nowrap font-mono text-[14px] text-white">
              2+ years · aug 2024 <Arrow /> now
            </p>
            <Road variant="desktop" shown={shown} />
          </div>
          <Corners size={18} />
          <Toolkit variant="desktop" shown={shown} />
        </div>
      </div>

      {/* Tablet */}
      <div className="hidden pt-6 md:block lg:hidden">
        <div className="card relative w-[calc(100%-40px)] max-w-[698px] pt-9 pb-9 pl-10">
          <Header size="md" />
          <Road variant="tablet" shown={shown} />
          <Corners size={18} />
          <Toolkit variant="tablet" shown={shown} />
        </div>
      </div>

      {/* Mobile */}
      <div className="pt-11 md:hidden">
        <div className="card relative py-[30px] pl-11 pr-5">
          <Header size="sm" />
          <Road variant="mobile" shown={shown} />
          <Corners size={18} />
          <Toolkit variant="mobile" shown={shown} />
        </div>
      </div>
    </section>
  );
}

function Header({ size }: { size: "md" | "sm" }) {
  return (
    <div className={`flex flex-col gap-1.5 ${size === "md" ? "pb-6" : "pb-5"}`}>
      <p className="text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-mist" role="heading" aria-level={2}>
        JOURNEY
      </p>
      <p className="flex items-center gap-[0.6ch] whitespace-nowrap font-mono text-[14px] leading-[1.4] text-white">2+ years · aug 2024 <Arrow /> now</p>
    </div>
  );
}

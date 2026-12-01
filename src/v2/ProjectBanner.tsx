import { Fragment } from "react";
import type { Project } from "../content";
import lockup from "../assets/brand/mustrid-lockup.svg";
import { Arrow } from "./icons";

/**
 * 16:9 project banner, built from the Figma "Project banner" frame (1600×900).
 * Sizes are in container-width units (1cqw = 16px at 1600px) with minimums
 * so small text stays readable on phones.
 */
export function ProjectBanner({ project }: { project: Project }) {
  const { banner } = project;
  const px = (n: number, min: number) => `max(${(n / 16).toFixed(3)}cqw, ${min}px)`;
  return (
    <div className="@container absolute inset-0 overflow-hidden" aria-hidden>
      <div className="page-bg absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(154 156 162 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(154 156 162 / 0.05) 1px, transparent 1px)",
          backgroundSize: "3.125cqw 3.125cqw",
        }}
      />
      <div className="relative flex h-full flex-col" style={{ padding: `${px(100, 16)} ${px(100, 18)}` }}>
        <div className="flex items-start justify-between gap-4">
          <span
            className="rounded-[1px] bg-metal-50 font-mono font-bold tracking-[0.05em] text-coal"
            style={{ fontSize: px(22, 8), padding: `${px(6, 2)} ${px(11, 4)}` }}
          >
            {banner.kicker}
          </span>
          <img src={lockup} alt="" style={{ height: px(51, 14) }} className="w-auto" />
        </div>

        <p
          className="font-semibold text-metal-50"
          style={{
            fontSize: px(96, 20),
            lineHeight: 1.05,
            letterSpacing: "-0.025em",
            marginTop: px(48, 10),
            maxWidth: "72%",
          }}
        >
          {project.name}
        </p>

        {banner.prompt && (
          <div
            className="hidden w-fit items-center rounded-[2px] border border-white/[0.14] bg-white/[0.03] font-mono text-metal-50 @min-[480px]:flex"
            style={{ fontSize: px(26, 9), gap: px(14, 6), padding: `${px(16, 6)} ${px(24, 8)}`, marginTop: px(56, 12) }}
          >
            <span className="text-metal-300">&gt;</span>
            {banner.prompt}
          </div>
        )}

        <div className="mt-auto">
          <div className="flex flex-wrap items-center" style={{ gap: px(16, 5) }}>
            {banner.flow.map((n, i) => (
              <Fragment key={n}>
                <span
                  className={`rounded-[2px] border border-white/[0.16] font-mono font-medium ${
                    i === banner.highlight ? "bg-metal-50 text-coal" : "bg-white/[0.03] text-metal-50"
                  }`}
                  style={{ fontSize: px(20, 8), padding: `${px(12, 4)} ${px(18, 6)}` }}
                >
                  {n}
                </span>
                {i < banner.flow.length - 1 && (
                  <span className="text-metal-300" style={{ fontSize: px(22, 8) }}>
                    <Arrow />
                  </span>
                )}
              </Fragment>
            ))}
          </div>
          {banner.footnote && (
            <p className="font-mono text-metal-300" style={{ fontSize: px(20, 8), marginTop: px(28, 6) }}>
              {banner.footnote}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

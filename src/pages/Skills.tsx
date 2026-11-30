import { skillGroups } from "../content";
import { SkillGlyph } from "../v2/icons";
import { BackLink, Corners, PageShell } from "../v2/ui";
import { delay } from "../v2/useReveal";

export default function Skills() {
  return (
    <PageShell width={880} top="detail">
      <BackLink to="/" label="Home" />
      <h1 className="mt-5 text-[32px] font-semibold leading-[1.15] text-metal-50 md:text-[40px]">Skills</h1>
      <p className="mt-3 text-[16px] leading-[1.6] text-metal-300 lg:text-[18px]">
        The languages, frameworks and tools I use to build backends and AI features.
      </p>

      <div className="mt-6 flex flex-col gap-4 md:mt-7 lg:mt-10">
        {skillGroups.map((g, i) => (
          <section
            key={g.title}
            style={delay(140 + i * 70)}
            aria-label={g.title}
            className="card rise px-[18px] pt-4 pb-[18px] md:px-[22px] md:pt-5 md:pb-[22px] lg:px-[26px] lg:pt-6 lg:pb-[26px]"
          >
            <h2 className="text-[18px] font-semibold leading-[1.4] text-metal-50">{g.title}</h2>
            <p className="mt-1 text-[14px] leading-[1.6] text-metal-300">{g.blurb}</p>
            <ul className="mt-[18px] flex flex-wrap gap-2">
              {g.skills.map((s) => (
                <li
                  key={s.name}
                  className="flex items-center gap-2 rounded-[2px] border border-white/[0.14] bg-white/[0.02] py-2 pl-2.5 pr-3 transition-[border-color,background-color] duration-200 hover:border-white/30 hover:bg-white/[0.05]"
                >
                  <SkillGlyph icon={s.icon} size={16} className="shrink-0 text-metal-50" />
                  <span className="font-mono text-[14px] leading-[1.4] text-metal-200">{s.name}</span>
                </li>
              ))}
            </ul>
            <Corners />
          </section>
        ))}
      </div>
    </PageShell>
  );
}

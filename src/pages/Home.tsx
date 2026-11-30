import { Link } from "react-router-dom";
import { LuArrowUpRight, LuLinkedin, LuMail } from "react-icons/lu";
import resume from "../assets/MUSTHAPHA RIDWAN RESUME.pdf";
import { companies, profile, projects, type Company, type Project } from "../content";
import { Journey } from "../v2/Journey";
import { Arrow } from "../v2/icons";
import { Corners, Footer, Logo, Reveal } from "../v2/ui";
import { delay } from "../v2/useReveal";

export default function Home() {
  return (
    <div className="page-bg min-h-screen">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="relative">
        <header className="px-5 pt-6 pb-10 md:px-12 md:pt-7 md:pb-11 lg:px-20 lg:pt-8 lg:pb-8">
          <div className="rise mx-auto flex h-7 max-w-[1280px] items-center md:h-8 lg:h-11">
            <Logo />
          </div>
        </header>

        <main>
          <section className="px-5 pt-10 pb-[72px] md:px-12 md:pb-24 lg:px-20 lg:pt-14 lg:pb-[140px]">
            <div className="mx-auto flex max-w-[1280px] flex-col gap-5 md:gap-12 lg:gap-14">
              <div className="rise" style={delay(80)}>
                <About />
              </div>
              <Journey />
            </div>
          </section>

          <ExperiencePreview />
        </main>
      </div>
      <Footer tone="landing" />
    </div>
  );
}

/* ---------- About ---------- */

const iconBtn =
  "flex size-11 items-center justify-center rounded-[2px] border border-white/[0.16] bg-white/[0.04] text-metal-50 transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 md:size-10";

function About() {
  const strong = "font-medium text-metal-50";
  return (
    <section aria-label="About me" className="card flex flex-col gap-3.5 px-[22px] pt-6 pb-[26px] md:gap-4 md:px-7 md:pt-[26px] md:pb-7 lg:gap-[18px] lg:px-8 lg:pt-[30px] lg:pb-8">
      <p className="text-[16px] leading-[1.6] text-fog lg:text-[18px] lg:tracking-[-0.005em]">
        I’m Mustapha Ridwan, a backend and AI engineer in Lagos. I build scalable server-side
        systems, APIs, payment integrations and efficient database layers. My work spans{" "}
        <span className={strong}>payments</span>, <span className={strong}>retrieval pipelines</span> and{" "}
        <span className={strong}>AI agents</span>.
      </p>
      <div className="flex items-center gap-3">
        <a href={`mailto:${profile.email}`} aria-label="Email me" className={iconBtn}>
          <LuMail size={18} aria-hidden />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className={iconBtn}>
          <LuLinkedin size={18} aria-hidden />
        </a>
        <a href={resume} target="_blank" rel="noreferrer" className="group flex items-center gap-1.5 py-2.5 pl-2 text-[16px] font-medium text-mist">
          <span className="text-link">Résumé</span>
          <LuArrowUpRight size={14} aria-hidden className="nudge nudge-out" />
        </a>
      </div>
      <Corners />
    </section>
  );
}

/* ---------- Experience preview ---------- */

function ViewAll({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      aria-label={label}
      className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[14px] font-medium text-fog transition-colors duration-200 hover:text-mist lg:text-[16px]"
    >
      View all <Arrow className="nudge nudge-x" />
    </Link>
  );
}

function ExperiencePreview() {
  const tracks: { title: string; track: "backend" | "ai" }[] = [
    { title: "Backend Engineer", track: "backend" },
    { title: "AI Engineer", track: "ai" },
  ];
  return (
    <section aria-labelledby="experience-title" className="px-5 pt-14 pb-20 md:px-12 md:pt-16 md:pb-24 lg:px-20 lg:pt-14 lg:pb-[120px]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-14 md:gap-16 lg:gap-[72px]">
        <Reveal className="flex items-end justify-between">
          <h2 id="experience-title" className="text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-mist lg:text-[40px]">
            EXPERIENCE
          </h2>
          <div className="lg:pb-3.5">
            <ViewAll to="/experience" label="View all experience" />
          </div>
        </Reveal>

        {tracks.map(({ title, track }) => (
          <div key={track} className="flex flex-col gap-6 md:gap-7 lg:gap-10">
            <Reveal className="flex flex-col gap-6 md:gap-7 lg:gap-5">
              <h3 className="text-[20px] font-bold leading-[1.15] tracking-[-0.02em] text-mist md:text-[24px]">{title}</h3>
              <div className="flex flex-col gap-[22px] lg:gap-7">
                {companies
                  .filter((c) => c.track === track)
                  .map((c) => (
                    <CareerItem key={c.name} company={c} />
                  ))}
              </div>
            </Reveal>

            <div className="flex flex-col gap-6 md:gap-7 lg:gap-5">
              <Reveal className="flex items-center justify-between">
                <h3 className="text-[20px] font-bold leading-[1.15] tracking-[-0.02em] text-mist md:text-[24px]">SELECTED WORK</h3>
                <ViewAll to="/projects" label="View all projects" />
              </Reveal>
              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4 lg:gap-5">
                {projects
                  .filter((p) => p.track === track && p.featured)
                  .map((p, i) => (
                    <Reveal key={p.slug} delayMs={i * 110} className="flex">
                      <WorkCard project={p} />
                    </Reveal>
                  ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CareerItem({ company }: { company: Company }) {
  return (
    <div className="relative flex flex-col gap-3 lg:gap-3.5">
      <div className="flex items-center gap-3">
        <span className="flex size-6 items-center justify-center rounded-[4px] bg-white/10 text-[12px] font-semibold text-fog">
          {company.initial}
        </span>
        <span className="text-[18px] font-semibold text-mist lg:text-[20px]">{company.name}</span>
      </div>
      <ul className="flex flex-col gap-3 pl-10">
        {company.roles.slice(0, 1).map((r) => (
          <li key={r.title} className="flex flex-col gap-1 text-[14px] text-fog md:flex-row md:items-center md:gap-0 md:text-[16px]">
            <span className="md:w-[60px] md:shrink-0 lg:w-16">{r.year}</span>
            <span className="flex items-center">
              {r.title}
              {r.current && (
                <span className="ml-5 rounded-[2px] border border-white/[0.18] px-2 py-[3px] font-mono text-[12px] font-medium leading-[1.4] text-metal-300">
                  Now
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
      <span
        aria-hidden
        className="absolute left-[11px] top-[26px] h-[19px] w-[22px] rounded-bl-[8px] border-b border-l border-white/[0.22] md:h-[20.5px] lg:h-[24.5px]"
      />
    </div>
  );
}

function WorkCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="card group flex w-full flex-col gap-2.5 px-5 pt-[18px] pb-5 transition-[background-color,border-color] duration-300 hover:border-white/25 hover:bg-white/[0.03] md:px-[22px] md:pt-5 md:pb-[22px] lg:px-7 lg:pt-[26px] lg:pb-7"
    >
      <span className="text-[18px] font-semibold leading-[1.6] text-mist lg:text-[20px]">{project.name}</span>
      <span className="text-[14px] leading-[1.6] text-fog lg:text-[16px]">{project.summary}</span>
      <span className="whitespace-pre-wrap text-[14px] leading-[1.6] text-fog">{project.cardMeta}</span>
      <Corners />
    </Link>
  );
}

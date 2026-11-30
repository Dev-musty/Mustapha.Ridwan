import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import { projects, type Project } from "../content";
import { BackLink, Corners, PageShell } from "../v2/ui";
import { delay } from "../v2/useReveal";

export default function Projects() {
  return (
    <PageShell width={960}>
      <BackLink to="/" label="Home" />
      <h1 className="mt-5 text-[32px] font-semibold leading-[1.15] text-metal-50 md:text-[40px]">Projects</h1>
      <p className="mt-3 text-[16px] leading-[1.6] text-metal-300 lg:text-[18px]">
        Personal backend and AI projects, plus one hackathon entry.
      </p>
      <ul className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-2 lg:mt-12 lg:gap-5">
        {projects.map((p, i) => (
          <li key={p.slug} className="rise flex" style={delay(140 + i * 70)}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </PageShell>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="card group flex w-full flex-col p-5 transition-[background-color,border-color] duration-300 hover:border-white/25 hover:bg-white/[0.03] md:p-[22px] lg:p-7"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="flex-1 text-[20px] font-semibold leading-[1.15] text-metal-50 lg:text-[24px]">{project.name}</h2>
        <span className="font-mono text-[12px] leading-[1.4] text-metal-300">{project.type}</span>
      </div>
      <p className="mt-[18px] text-[16px] font-medium leading-[1.4] text-metal-50">{project.roleShort}</p>
      <p className="mt-2 text-[16px] leading-[1.6] text-metal-300">{project.summary}</p>
      <div className="min-h-[22px] flex-1" />
      <div className="flex items-end justify-between gap-3">
        <ul className="flex flex-1 flex-wrap gap-2" aria-label="Tags">
          {project.tags.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
        <span className="flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-metal-50">
          Read <LuArrowRight size={14} aria-hidden className="nudge nudge-x" />
        </span>
      </div>
      <Corners />
    </Link>
  );
}

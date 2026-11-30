import { Navigate, useParams } from "react-router-dom";
import { LuArrowUpRight, LuImage } from "react-icons/lu";
import { projectBySlug } from "../content";
import { BackLink, Corners, PageShell, Points } from "../v2/ui";

const label = "font-mono text-[12px] font-medium leading-[1.4] tracking-[0.06em] text-metal-300";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projectBySlug(slug);
  if (!project) return <Navigate to="/projects" replace />;

  const details = [
    {
      label: "ROLE",
      // ["Frontend Developer", "Backend Developer"] -> "Frontend & Backend Developer"
      value: project.roles
        .map((r, i, all) => (i < all.length - 1 ? r.replace(/ Developer$/, "") : r))
        .join(" & "),
    },
    { label: "STACK", value: project.stack },
    project.extra ?? { label: "TYPE", value: project.kind },
  ];

  return (
    <PageShell width={800} top="detail">
      <BackLink to="/projects" label="Projects" />

      <figure className="card relative mt-6 flex aspect-video w-full flex-col items-center justify-center gap-2.5 overflow-visible bg-white/[0.03]">
        {project.image ? (
          <img src={project.image} alt={`${project.name} screenshot`} className="absolute inset-0 size-full object-cover" />
        ) : (
          <>
            <LuImage size={28} aria-hidden className="text-metal-300" />
            <figcaption className="flex flex-col items-center gap-2.5 font-mono text-metal-300">
              <span className="text-[14px] font-medium">Project screenshot</span>
              <span className="text-[12px]">16 : 9 · 1600 × 900</span>
            </figcaption>
          </>
        )}
        <Corners size={16} />
      </figure>

      <div className="mt-12 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h1 className="text-[32px] font-semibold leading-[1.15] text-metal-50 md:text-[40px]">{project.name}</h1>
        <ul className="flex flex-wrap gap-2" aria-label="Tags">
          {project.tags.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-2 text-[16px] leading-[1.6] text-metal-300">{project.kind}</p>

      <dl className="mt-7 flex flex-col border-y border-white/10 md:flex-row">
        {details.map((d, i) => (
          <div
            key={d.label}
            className={`flex flex-1 flex-col gap-1.5 py-4 ${
              i > 0 ? "border-t border-white/10 md:border-t-0 md:border-l md:pl-5" : ""
            }`}
          >
            <dt className="font-mono text-[12px] leading-[1.4] text-metal-300">{d.label}</dt>
            <dd className="text-[16px] font-medium leading-[1.4] text-metal-50">{d.value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-12" aria-labelledby="overview">
        <h2 id="overview" className={label}>OVERVIEW</h2>
        <p className="mt-3 text-[16px] leading-[1.65] text-metal-200 lg:text-[18px]">{project.overview}</p>
      </section>

      <section className="mt-12" aria-labelledby="my-role">
        <h2 id="my-role" className={label}>MY ROLE</h2>
        <div className="mt-3">
          <Points items={project.roles} size="lg" />
        </div>
      </section>

      {project.impact.length > 0 && (
        <section className="mt-12" aria-labelledby="impact">
          <h2 id="impact" className={label}>CONTRIBUTION &amp; IMPACT</h2>
          <div className="mt-3">
            <Points items={project.impact} size="lg" />
          </div>
        </section>
      )}

      {(project.liveUrl || project.repoUrl) && (
        <div className="mt-12 flex flex-wrap gap-6">
          {project.liveUrl && <OutLink href={project.liveUrl}>Visit live site</OutLink>}
          {project.repoUrl && <OutLink href={project.repoUrl}>View code on GitHub</OutLink>}
        </div>
      )}
    </PageShell>
  );
}

function OutLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 py-1 text-[16px] font-medium text-metal-50">
      <span className="text-link">{children}</span>
      <LuArrowUpRight size={14} aria-hidden className="nudge nudge-out" />
    </a>
  );
}

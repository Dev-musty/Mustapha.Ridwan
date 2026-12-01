import type { ReactNode } from "react";
import { Navigate, useParams } from "react-router-dom";
import { LuArrowUpRight } from "react-icons/lu";
import { projectBySlug } from "../content";
import { ProjectBanner } from "../v2/ProjectBanner";
import { RichText } from "../v2/RichText";
import { BackLink, Corners, PageShell, Points } from "../v2/ui";

const label = "font-mono text-[12px] font-medium leading-[1.4] tracking-[0.06em] text-metal-300";
const body = "text-[16px] leading-[1.65] text-metal-200 lg:text-[18px]";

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

  const { links } = project;
  const hasLinks = links.architecture || links.source || links.live;

  return (
    <PageShell width={800} top="detail">
      <BackLink to="/projects" label="Projects" />

      <figure className="card relative mt-6 aspect-video w-full overflow-visible">
        <ProjectBanner project={project} />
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

      <Section id="overview" title="OVERVIEW">
        <div className="flex flex-col gap-4">
          {project.overview.map((p) => (
            <p key={p.slice(0, 32)} className={body}>
              <RichText text={p} />
            </p>
          ))}
        </div>
        {project.capabilities && (
          <div className="mt-8">
            <h3 className="text-[16px] font-semibold text-metal-50 lg:text-[18px]">{project.capabilities.heading}</h3>
            <table className="mt-3 w-full border-collapse text-left">
              <thead className="hidden md:table-header-group">
                <tr className="border-b border-white/10">
                  <th className={`${label} w-[38%] py-2.5 pr-6 font-medium`}>CAPABILITY</th>
                  <th className={`${label} py-2.5 font-medium`}>HOW</th>
                </tr>
              </thead>
              <tbody>
                {project.capabilities.rows.map(([what, how]) => (
                  <tr key={what} className="flex flex-col gap-1.5 border-b border-white/10 py-3.5 md:table-row md:py-0">
                    <td className="align-top text-[15px] font-medium leading-[1.55] text-metal-50 md:py-3.5 md:pr-6 lg:text-[16px]">
                      {what}
                    </td>
                    <td className="align-top text-[15px] leading-[1.6] text-metal-200 md:py-3.5 lg:text-[16px]">
                      <RichText text={how} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>

      {project.roles.length > 0 && (
        <Section id="my-role" title="MY ROLE">
          <Points items={project.roles} size="lg" />
        </Section>
      )}

      {project.contribution.length > 0 && (
        <Section id="contribution" title="CONTRIBUTION">
          <Points items={project.contribution} size="lg" />
        </Section>
      )}

      {project.inProgress && (
        <Section id="in-progress" title="IN PROGRESS">
          <div className="card relative px-5 py-4 md:px-6 md:py-5">
            <p className={body}>
              <RichText text={project.inProgress} />
            </p>
          </div>
        </Section>
      )}

      {hasLinks && (
        <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3">
          {links.architecture && <OutLink href={links.architecture}>Architecture diagram</OutLink>}
          {links.source && <OutLink href={links.source}>Source code</OutLink>}
          {links.live && <OutLink href={links.live}>Visit live site</OutLink>}
        </div>
      )}
    </PageShell>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="mt-12" aria-labelledby={id}>
      <h2 id={id} className={label}>
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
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

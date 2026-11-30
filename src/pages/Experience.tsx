import { useState } from "react";
import { LuChevronsDownUp, LuChevronsUpDown, LuCodeXml } from "react-icons/lu";
import { companies, type Company, type Role } from "../content";
import { BackLink, Corners, PageShell, Points } from "../v2/ui";
import { delay } from "../v2/useReveal";

export default function Experience() {
  const current = companies.filter((c) => c.current);
  const previous = companies.filter((c) => !c.current);
  return (
    <PageShell width={720}>
      <BackLink to="/" label="Home" arrow="text" />
      <h1 className="mt-[18px] text-[32px] font-semibold leading-none text-metal-50 lg:text-[40px]">Experience</h1>
      <p className="mt-2.5 text-[16px] leading-[1.6] text-metal-300 lg:text-[18px]">
        Where I’ve worked and what I built there.
      </p>

      <Group label="Current" companies={current} className="mt-12" delayMs={120} />
      <Group label="Previous" companies={previous} className="mt-10" delayMs={220} />
    </PageShell>
  );
}

function Group({
  label,
  companies,
  className = "",
  delayMs,
}: {
  label: string;
  companies: Company[];
  className?: string;
  delayMs: number;
}) {
  return (
    <section className={`rise ${className}`} style={delay(delayMs)} aria-label={label}>
      <h2 className="text-[16px] text-metal-300">{label}</h2>
      <div className="mt-4 flex flex-col gap-4">
        {companies.map((c) => (
          <CompanyCard key={c.name} company={c} />
        ))}
      </div>
    </section>
  );
}

function CompanyCard({ company }: { company: Company }) {
  return (
    <article className="card group/card flex flex-col gap-[22px] px-4 pt-4 pb-[18px] transition-colors duration-300 hover:border-white/20 md:px-[22px] md:pt-[22px] md:pb-6">
      <div className="flex items-center gap-3.5">
        <span className="flex size-[34px] shrink-0 items-center justify-center bg-white/[0.08] text-[16px] font-semibold text-metal-300">
          {company.initial}
        </span>
        <h3 className="flex-1 text-[18px] font-semibold leading-[1.6] text-metal-50 md:text-[20px]">{company.name}</h3>
        {company.current && (
          <span className="rounded-[2px] border border-white/[0.18] px-[7px] py-0.5 font-mono text-[12px] font-medium leading-[1.4] text-metal-300">
            Now
          </span>
        )}
      </div>
      <ol className="flex flex-col gap-6">
        {company.roles.map((r, i) => (
          <RoleItem key={r.title} role={r} last={i === company.roles.length - 1} />
        ))}
      </ol>
      <Corners />
    </article>
  );
}

function RoleItem({ role, last }: { role: Role; last: boolean }) {
  const [open, setOpen] = useState(false);
  const id = `role-${role.title.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <li className="relative flex flex-col gap-2">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="group flex w-full items-start gap-3.5 rounded-[2px] text-left"
      >
        <span
          className={`flex size-7 shrink-0 items-center justify-center rounded-[4px] border bg-white/[0.06] text-metal-200 transition-colors duration-300 group-hover:border-white/30 ${
            open ? "border-white/30" : "border-white/[0.12]"
          }`}
        >
          <LuCodeXml size={16} aria-hidden />
        </span>
        <span className="flex-1 text-[16px] font-medium leading-[1.6] text-metal-50 md:text-[18px]">{role.title}</span>
        {/* Toggle: the two chevron icons cross-fade with a quarter turn. */}
        <span aria-hidden className="relative mt-[3px] size-[18px] shrink-0 text-metal-200 transition-colors duration-200 group-hover:text-metal-50">
          <LuChevronsUpDown
            size={18}
            className={`absolute inset-0 transition-[opacity,transform] duration-300 ease-out ${
              open ? "rotate-90 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100"
            }`}
          />
          <LuChevronsDownUp
            size={18}
            className={`absolute inset-0 transition-[opacity,transform] duration-300 ease-out ${
              open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-75 opacity-0"
            }`}
          />
        </span>
      </button>

      <div className="flex items-center gap-3 pl-[42px] text-[14px] text-metal-300 md:text-[16px]">
        <span>
          {role.start}
          {role.end && ` – ${role.end}`}
        </span>
        {role.note && (
          <>
            <span aria-hidden className="h-3.5 w-px bg-white/[0.15]" />
            <span>{role.note}</span>
          </>
        )}
      </div>

      {/* Animates height from 0 to auto via grid rows; inert while closed. */}
      <div id={id} className="dd-panel" data-open={open} inert={!open}>
        <div>
          <div className="pt-[18px] md:pl-[42px]">
            <Points items={role.points} gap="gap-3 lg:gap-3.5" stagger />
            {role.stack.length > 0 && (
              <ul className="flex flex-wrap gap-2 pt-[22px] lg:pt-6" aria-label="Stack">
                {role.stack.map((s, i) => (
                  <li
                    key={s}
                    className="stagger-item rounded-[2px] border border-white/[0.14] bg-white/[0.04] px-2 py-1 font-mono text-[12px] leading-[1.4] text-metal-300"
                    style={delay(80 + role.points.length * 55 + i * 30)}
                  >
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Connector to the next role; stretches as the dropdown opens. */}
      {!last && <span aria-hidden className="absolute left-[14px] top-[30px] -bottom-6 w-px bg-white/[0.15]" />}
    </li>
  );
}

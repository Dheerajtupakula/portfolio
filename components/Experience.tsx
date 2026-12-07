import { Building2, CalendarDays, Check } from "lucide-react";
import { experience as e } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section border-t border-line">
      <div className="container-x">
        <SectionHeading eyebrow="Experience" title="Where I've worked." />
        <div className="relative mt-12 pl-8 sm:pl-12">
          <span aria-hidden className="absolute bottom-0 left-[7px] top-2 w-px bg-gradient-to-b from-accent/60 via-line to-transparent sm:left-[11px]" />
          <Reveal>
            <span aria-hidden className="absolute left-0 top-2 grid h-[15px] w-[15px] place-items-center rounded-full border border-accent bg-bg sm:h-6 sm:w-6">
              <span className="h-1.5 w-1.5 rounded-full bg-accent sm:h-2 sm:w-2" />
            </span>
            <article className="card p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{e.role}</h3>
                  <p className="mt-1.5 flex items-center gap-2 text-sm text-muted"><Building2 size={15} aria-hidden /> {e.company} · {e.place}</p>
                </div>
                <p className="chip gap-2 !text-accent"><CalendarDays size={13} aria-hidden /> {e.period}</p>
              </div>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">{e.summary}</p>
              <ul className="mt-6 space-y-3">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed text-ink/90 sm:text-[15px]">
                    <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden /> <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-line pt-6">
                <p className="text-xs uppercase tracking-[0.18em] text-subtle">Key projects</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {e.projects.map((p) => (
                    <li key={p.name} className="rounded-2xl border border-line bg-elevated px-4 py-3">
                      <p className="text-sm font-medium">{p.name}</p>
                      <p className="mt-0.5 text-xs text-muted">{p.stack}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight, Check, LayoutDashboard } from "lucide-react";
import { projects } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="section border-t border-line">
      <div className="container-x">
        <SectionHeading eyebrow="Featured Projects" title="What I've built." text="Two production systems built end to end, plus dashboard work for other clients." />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {projects.featured.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <article className="card group flex h-full flex-col p-6 transition duration-300 hover:-translate-y-1 hover:border-white/15 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-accent">{p.kind}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">{p.name}</h3>
                  </div>
                  <ArrowUpRight size={20} className="text-subtle transition group-hover:text-accent" aria-hidden />
                </div>
                <p className="mt-1 text-sm text-subtle">{p.client}</p>
                <p className="mt-5 text-base leading-relaxed text-muted">{p.description}</p>
                <p className="mt-6 text-xs uppercase tracking-[0.18em] text-subtle">My contribution</p>
                <ul className="mt-3 space-y-2.5">
                  {p.contribution.map((c) => (
                    <li key={c} className="flex gap-3 text-sm leading-relaxed text-ink/90"><Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />{c}</li>
                  ))}
                </ul>
                <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                  {p.tech.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-5">
          <div className="card p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.18em] text-subtle">Other client projects</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {projects.other.map((o) => (
                <div key={o.name} className="flex gap-4 rounded-2xl border border-line bg-elevated p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-dim text-accent"><LayoutDashboard size={18} aria-hidden /></span>
                  <div>
                    <h3 className="text-base font-semibold">{o.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{o.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

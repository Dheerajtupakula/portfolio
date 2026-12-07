import { about } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="About" title="Building products people rely on." />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <dl className="grid grid-cols-3 gap-3 pt-4">
              {about.highlights.map((h) => (
                <div key={h.label} className="card p-4">
                  <dt className="order-2 mt-1 text-xs leading-snug text-subtle">{h.label}</dt>
                  <dd className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">{h.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {about.strengths.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="card h-full p-5 transition duration-300 hover:-translate-y-1 hover:border-white/15">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-dim text-accent"><Icon name={s.icon} size={18} /></span>
                  <h3 className="mt-4 text-sm font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

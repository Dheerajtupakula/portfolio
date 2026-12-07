import { skills } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";

export default function Skills() {
  return (
    <section id="skills" className="section border-t border-line">
      <div className="container-x">
        <SectionHeading eyebrow="Technical Skills" title="The tools I build with." text="Technologies I use in production, grouped by where they sit in the stack." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => (
            <Reveal key={g.name} delay={(i % 3) * 0.06}>
              <div className="card h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-white/15">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-dim text-accent"><Icon name={g.icon} size={17} /></span>
                  <h3 className="text-base font-semibold">{g.name}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((s) => <li key={s} className="chip !text-[13px] !text-ink/90">{s}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

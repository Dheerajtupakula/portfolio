import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="section border-t border-line">
      <div className="container-x">
        <SectionHeading eyebrow="Education" title="Academic background." />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.08}>
              <div className="card flex h-full gap-5 p-6 sm:p-8">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-dim text-accent"><GraduationCap size={20} aria-hidden /></span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{e.degree}</h3>
                  <p className="mt-1.5 text-sm text-muted">{e.school}</p>
                  <p className="mt-3 chip">{e.board}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

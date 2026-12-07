import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <Reveal className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h2">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed text-muted">{text}</p>}
    </Reveal>
  );
}

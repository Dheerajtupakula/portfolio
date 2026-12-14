import { Mail, MapPin, Phone, Send, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { profile } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const subject = encodeURIComponent("Hello Dheeraj, I found your portfolio");
  const body = encodeURIComponent("Hi Dheeraj,\n\n");
  const mailto = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${subject}&body=${body}`;

  const rows = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  return (
    <section id="contact" className="section border-t border-line">
      <div className="container-x">
        <div className="card relative overflow-hidden p-6 sm:p-12">
          <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-[90px]" />
          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <SectionHeading eyebrow="Contact" title="Let's work together." text="I'm open to full stack roles and projects across web and mobile. Send me an email and I'll get back to you." />
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={mailto} className="btn btn-primary"><Send size={16} aria-hidden /> Send me an email</a>
                <a href={gmail} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Open in Gmail <ExternalLink size={15} aria-hidden /></a>
              </div>
              {(profile.github || profile.linkedin) && (
                <div className="mt-8 flex gap-2">
                  {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:text-ink"><GithubIcon /></a>}
                  {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:text-ink"><LinkedinIcon /></a>}
                </div>
              )}
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="space-y-4">
                {rows.map((r) => (
                  <li key={r.label} className="flex items-center gap-4 rounded-2xl border border-line bg-elevated p-4 sm:p-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-dim text-accent"><r.icon size={18} aria-hidden /></span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-[0.16em] text-subtle">{r.label}</p>
                      {r.href ? <a href={r.href} className="break-words text-sm text-ink transition hover:text-accent sm:text-base">{r.value}</a> : <p className="text-sm text-ink sm:text-base">{r.value}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

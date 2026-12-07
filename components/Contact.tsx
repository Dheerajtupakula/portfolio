"use client";
import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { profile } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const f = new FormData(form);
    if (f.get("_honey")) return; // spam trap
    const name = String(f.get("name") ?? "");
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email: String(f.get("email") ?? ""),
          message: String(f.get("message") ?? ""),
          _subject: `Portfolio enquiry from ${name}`,
          _replyto: String(f.get("email") ?? ""),
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === "false" || data.success === false) throw new Error("failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const rows = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { icon: MapPin, label: "Location", value: profile.location },
  ];
  const field = "mt-2 w-full rounded-2xl border border-line bg-elevated px-4 py-3 text-sm text-ink placeholder:text-subtle transition focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/30";

  return (
    <section id="contact" className="section border-t border-line">
      <div className="container-x">
        <div className="card relative overflow-hidden p-6 sm:p-12">
          <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-[90px]" />
          <div className="relative grid gap-12 lg:grid-cols-2">
            <Reveal>
              <SectionHeading eyebrow="Contact" title="Let's work together." text="I'm open to full stack roles and projects across web and mobile. Send a message and I'll get back to you." />
              <ul className="mt-10 space-y-5">
                {rows.map((r) => (
                  <li key={r.label} className="flex items-center gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-elevated text-accent"><r.icon size={18} aria-hidden /></span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-subtle">{r.label}</p>
                      {r.href ? <a href={r.href} className="text-sm text-ink transition hover:text-accent sm:text-base">{r.value}</a> : <p className="text-sm text-ink sm:text-base">{r.value}</p>}
                    </div>
                  </li>
                ))}
              </ul>
              {(profile.github || profile.linkedin) && (
                <div className="mt-8 flex gap-2">
                  {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:text-ink"><GithubIcon /></a>}
                  {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:text-ink"><LinkedinIcon /></a>}
                </div>
              )}
            </Reveal>

            <Reveal delay={0.1}>
              <form onSubmit={onSubmit} className="space-y-5" aria-label="Contact form">
                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                <div>
                  <label htmlFor="name" className="text-sm font-medium">Name</label>
                  <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium">Email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} />
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-medium">Message</label>
                  <textarea id="message" name="message" required rows={5} placeholder="Tell me about the role or project" className={`${field} resize-none`} />
                </div>
                <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto"><Send size={16} aria-hidden /> {status === "sending" ? "Sending..." : "Send message"}</button>
                <p role="status" className={`min-h-5 text-sm ${status === "error" ? "text-red-400" : status === "success" ? "text-emerald-400" : "text-muted"}`}>
                  {status === "success" && "Thanks! Your message was sent. I'll get back to you soon."}
                  {status === "error" && (<>Couldn't send right now. Please email me directly at <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>.</>)}
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

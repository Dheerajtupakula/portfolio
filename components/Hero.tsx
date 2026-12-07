"use client";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { intro, profile } from "@/lib/data";

const layers = [
  { label: "Web portal", sub: "Next.js · Tailwind CSS" },
  { label: "Mobile app", sub: "React Native · Expo" },
  { label: "API & data", sub: "Node.js · MySQL · next-auth" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-12rem] h-[34rem] w-[52rem] -translate-x-1/2 rounded-full bg-accent/[0.10] blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      </div>

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p {...fade(0)} className="chip gap-2">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/60 motion-safe:animate-ping" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
            <MapPin size={12} aria-hidden /> {profile.location}
          </motion.p>
          <motion.h1 {...fade(0.08)} className="mt-6 text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            {profile.name}
          </motion.h1>
          <motion.p {...fade(0.16)} className="mt-4 bg-gradient-to-r from-accent-strong to-accent bg-clip-text text-xl font-medium text-transparent sm:text-2xl">
            {profile.title}
          </motion.p>
          <motion.p {...fade(0.22)} className="mt-1 text-sm text-subtle">{profile.tagline}</motion.p>
          <motion.p {...fade(0.28)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{intro}</motion.p>

          <motion.div {...fade(0.36)} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">View My Projects <ArrowRight size={16} aria-hidden /></a>
            <a href={profile.resume} download className="btn btn-ghost"><Download size={16} aria-hidden /> Download Resume</a>
          </motion.div>

          <motion.div {...fade(0.44)} className="mt-8 flex items-center gap-2">
            <a href={`mailto:${profile.email}`} aria-label="Email" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition hover:border-white/20 hover:text-ink"><Mail size={17} aria-hidden /></a>
            {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition hover:text-ink"><GithubIcon /></a>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition hover:text-ink"><LinkedinIcon /></a>}
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
          aria-label="Architecture: web portal and mobile app on one shared backend"
        >
          <div className="card p-5 sm:p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-subtle">One product, one backend</p>
            <div className="mt-5 space-y-3">
              {layers.map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={reduce ? false : { opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55 + i * 0.12, duration: 0.5 }}
                  className={`flex items-center justify-between rounded-2xl border px-4 py-4 ${i === 2 ? "border-accent/30 bg-accent-dim" : "border-line bg-elevated"}`}
                >
                  <div>
                    <p className="text-sm font-medium">{l.label}</p>
                    <p className="mt-0.5 text-xs text-muted">{l.sub}</p>
                  </div>
                  <span className={`h-2 w-2 rounded-full ${i === 2 ? "bg-accent" : "bg-white/25"}`} />
                </motion.div>
              ))}
            </div>
            <p className="mt-5 text-xs leading-relaxed text-subtle">Delivered in production for Bhoomi and Sambhavi.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

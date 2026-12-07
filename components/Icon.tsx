import { Layers, Smartphone, ShieldCheck, Sparkles, Monitor, Server, Database, Code2, Wrench, type LucideProps } from "lucide-react";
import type { ComponentType } from "react";

const map: Record<string, ComponentType<LucideProps>> = {
  layers: Layers, smartphone: Smartphone, shield: ShieldCheck, sparkles: Sparkles,
  monitor: Monitor, server: Server, database: Database, code: Code2, wrench: Wrench,
};

export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = map[name] ?? Code2;
  return <C aria-hidden="true" {...props} />;
}

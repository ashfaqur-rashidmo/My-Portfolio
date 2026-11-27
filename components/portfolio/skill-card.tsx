import { Braces, Code2, Server, Wrench } from "lucide-react";
import type { SkillGroup } from "@/data";
import { Card } from "@/components/ui/primitives";

const icons = {
  frontend: Code2,
  backend: Server,
  programming: Braces,
  tools: Wrench,
} as const;

export function SkillCard({ group }: { group: SkillGroup }) {
  const Icon = icons[group.icon];
  return (
    <Card className="glow-card h-full p-6 sm:p-7">
      <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
        <Icon className="size-5" />
      </span>
      <h3 className="mt-5 font-display text-lg font-bold tracking-tight">{group.title}</h3>
      <p className="mt-1 text-xs text-muted-foreground">{group.description}</p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {group.skills.map((skill) => (
          <span key={skill.name} className="tag">{skill.name}</span>
        ))}
      </div>
    </Card>
  );
}

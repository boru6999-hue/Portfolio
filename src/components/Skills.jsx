import React from "react";

const SKILLS = [
  { name: "React", level: 90 },
  { name: "JavaScript", level: 88 },
  { name: "Node.js", level: 82 },
  { name: "Express", level: 80 },
  { name: "Prisma", level: 78 },
  { name: "MySQL", level: 75 },
  { name: "TailwindCSS", level: 92 },
  { name: "Git / GitHub", level: 80 },
];

export default function Skills() {
  return (
    <section id="skills" className="relative w-full bg-black text-white overflow-hidden">
      {/* glow bg */}
      <div className="absolute inset-0">
        <div className="absolute -left-32 top-10 h-[520px] w-[520px] rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-10 h-[520px] w-[520px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-8 py-28">
        <div className="flex items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs text-white/70">
              Skills
            </span>
            <h2 className="mt-6 text-4xl md:text-5xl font-semibold">
              Tools I use to build
            </h2>
            <p className="mt-4 text-white/70 max-w-2xl leading-7">
              Frontend + Backend skills focused on clean UI, performance, and scalable systems.
            </p>
          </div>

          <div className="hidden md:flex rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur text-sm text-white/60">
            Always learning • Always shipping
          </div>
        </div>

        {/* bars */}
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {SKILLS.map((s) => (
            <SkillBar key={s.name} name={s.name} level={s.level} />
          ))}
        </div>

        {/* small note */}
        <div className="mt-10 text-xs text-white/45">
          * Levels represent my current confidence and experience.
        </div>
      </div>
    </section>
  );
}

function SkillBar({ name, level }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold">{name}</div>
        <div className="text-xs text-white/55">{level}%</div>
      </div>

      <div className="mt-4 h-2 w-full rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-white/70"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}

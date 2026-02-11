import React from "react";
import LogoVelocityMarquee from "./LogoVelocityMarquee";
import TextMarquee from "./TextMarquee";



export default function About() {
  return (
    <section id="about" className="relative w-full bg-black text-white overflow-hidden">
      {/* glow background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black" />
        <div className="absolute -left-32 top-10 h-[520px] w-[520px] rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-10 h-[520px] w-[520px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-8 py-28">
        <div className="grid gap-12 md:grid-cols-2 items-start">
          {/* LEFT */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs text-white/70">
              About Me
            </span>

            <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-tight">
              I build clean, modern experiences{" "}
              <span className="text-white/60">for the web.</span>
            </h2>

            <p className="mt-5 text-white/70 leading-7 max-w-xl">
              I’m <span className="text-white font-medium">Buyanbat T.</span>, a Fullstack Developer who enjoys
              crafting modern UIs and scalable backend systems. I care about clean code,
              performance, and a smooth user experience.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Pill>React</Pill>
              <Pill>Node.js</Pill>
              <Pill>Express</Pill>
              <Pill>Prisma</Pill>
              <Pill>MySQL</Pill>
              <Pill>Tailwind</Pill>
            </div>

            <div className="mt-10 flex gap-4">
              <a
                href="#project"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-black hover:bg-white/90 transition"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-white hover:bg-white/5 transition"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="grid gap-4">
            <InfoCard
              title="What I do"
              desc="Fullstack web apps — UI/UX + API + database."
            />
            <InfoCard
              title="What I enjoy"
              desc="Animation, modern design systems, and clean architecture."
            />
            <InfoCard
              title="What I’m looking for"
              desc="Freelance / internship / junior role opportunities."
            />

            <div className="mt-2 grid grid-cols-3 gap-3">
              <Stat value="10+" label="Projects" />
              <Stat value="1+" label="Year learning" />
              <Stat value="100%" label="Consistency" />
            </div>
          </div>
        </div>

        {/* ✅ Logo marquee (About section дотор) */}
        <LogoVelocityMarquee velocity={120} logoSizeClass="h-12" />
      </div>

      <div className="mt-10">
  <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur px-4 py-3">
    <TextMarquee
      text="Product Designer ✦ Graphic Designer ✦ Developer Web ✦"
      speed={22}
      className=""
    />
  </div>
</div>

    </section>
  );
}

function Pill({ children }) {
  return (
    <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/70">
      {children}
    </span>
  );
}

function InfoCard({ title, desc }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <div className="text-sm font-semibold text-white">{title}</div>
      <p className="mt-2 text-sm leading-6 text-white/60">{desc}</p>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur">
      <div className="text-xl font-semibold">{value}</div>
      <div className="mt-1 text-xs text-white/50">{label}</div>
    </div>
  );
}


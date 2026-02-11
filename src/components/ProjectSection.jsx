import React from "react";

export default function ProjectSection() {
  const projects = [
    {
      title: "Manga Website",
      subtitle: "Fullstack Web App",
      desc: "Manga каталог, detail page, search/filter, favorites/watchlist, authentication, and scalable API structure.",
      tech: ["React", "Node.js", "Express", "Prisma", "MySQL", "TailwindCSS"],
      github: "https://github.com/boru6999-hue/Manga-Project",
      live: "https://your-live-link.com",
      image: "/projects/manga.png",
      status: "In Progress",
    },

    // ✅ filler projects (дараа нь өөрийнхөөрөө солино)
    {
      title: "Portfolio Website",
      subtitle: "Frontend",
      desc: "Modern portfolio with video hero, animated navigation, and responsive sections built with TailwindCSS.",
      tech: ["React", "TailwindCSS", "Vite"],
      github: "https://github.com/your-username/portfolio",
      live: "https://your-portfolio-link.com",
      image: "/projects/portfolio.png",
      status: "Live",
    },
    {
      title: "Task Manager",
      subtitle: "Frontend + Local Storage",
      desc: "CRUD tasks, filtering, and smooth UX interactions. Designed for speed and simplicity.",
      tech: ["React", "TailwindCSS"],
      github: "https://github.com/boru6999-hue/cabanaaaaa",
      live: "https://your-task-link.com",
      image: "/projects/tasks.png",
      status: "Completed",
    },
    {
      title: "API Dashboard",
      subtitle: "UI/UX + Components",
      desc: "Clean dashboard layout with cards, charts placeholders, and reusable UI components.",
      tech: ["React", "TailwindCSS"],
      github: "https://github.com/boru6999-hue/hakers",
      live: "https://your-dashboard-link.com",
      image: "/projects/dashboard.png",
      status: "Prototype",
    },
  ];

  return (
    <section id="project" className="relative w-full bg-black text-white overflow-hidden">
      {/* glow bg */}
      <div className="absolute inset-0">
        <div className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-10 h-[520px] w-[520px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-8 py-28">
        <div className="flex items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs text-white/70">
              Projects
            </span>
            <h2 className="mt-6 text-4xl md:text-5xl font-semibold">
              Selected Work
            </h2>
            <p className="mt-4 text-white/70 max-w-2xl leading-7">
              A mix of fullstack builds and UI-focused experiments. (You can replace the filler cards anytime.)
            </p>
          </div>

          <div className="hidden md:flex rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur text-sm text-white/60">
            2026 • Portfolio
          </div>
        </div>

        {/* ✅ Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p }) {
  return (
    <div className="group rounded-3xl border border-white/10 bg-white/5 backdrop-blur overflow-hidden">
      {/* header */}
      <div className="p-6 pb-0">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <div className="mt-2 flex items-center gap-2">
              <span className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[11px] text-white/70">
                {p.subtitle}
              </span>
              <span className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[11px] text-white/70">
                {p.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Image frame (хүрээг жижиг + premium болгосон) */}
      <div className="px-6 pt-5">
        <div className="rounded-2xl border border-white/10 bg-black/30 p-2">
          <div className="relative h-[190px] overflow-hidden rounded-xl bg-black/40">
            {p.image ? (
              <img
                src={p.image}
                alt={p.title}
                className="h-full w-full object-cover opacity-90 group-hover:opacity-100 transition"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          </div>
        </div>
      </div>

      {/* content */}
      <div className="p-6">
        <p className="text-sm leading-6 text-white/65">{p.desc}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/70"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-2 text-sm text-white/80 hover:bg-white/5 transition"
          >
            GitHub
          </a>

          <a
            href={p.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-sm text-black hover:bg-white/90 transition"
          >
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}

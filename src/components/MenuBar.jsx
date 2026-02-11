import React from "react";

const icons = {
  home: (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M3 9.5L12 4l9 5.5v7.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.5z" />
      <path d="M9 22V12h6v10" />
    </svg>
  ),
  about: (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <circle cx="12" cy="8" r="1" />
    </svg>
  ),
  skills: (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M20 7L9 18l-5-5" />
    </svg>
  ),
  project: (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18" />
    </svg>
  ),
};

function Item({ icon, label, active, onClick }) {
  const [showTip, setShowTip] = React.useState(false);
  const tipTimer = React.useRef(null);

  const onMobileTap = (e) => {
    // mobile дээр tooltip түр гаргаад click явуулна
    if (window.innerWidth < 640) {
      setShowTip(true);
      if (tipTimer.current) clearTimeout(tipTimer.current);
      tipTimer.current = setTimeout(() => setShowTip(false), 900);
    }
    onClick?.(e);
  };

  React.useEffect(() => {
    return () => {
      if (tipTimer.current) clearTimeout(tipTimer.current);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={onMobileTap}
      className={[
        "relative flex items-center justify-center rounded-xl text-sm transition",
        "h-10 sm:h-11",
        "px-3 sm:px-4",
        "min-w-10 sm:min-w-[112px]", // mobile дээр icon-only байхад жоохон жижиг
        "gap-0 sm:gap-2", // mobile gap 0
        active
          ? "bg-zinc-900 text-white border border-zinc-700"
          : "text-zinc-500 hover:text-white hover:bg-zinc-900/40 border border-transparent",
      ].join(" ")}
      aria-label={label}
    >
      {/* tooltip (mobile) */}
      <span
        className={[
          "sm:hidden pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2",
          "rounded-md bg-zinc-900 text-white text-xs px-2 py-1 border border-white/10",
          "transition-opacity duration-200",
          showTip ? "opacity-100" : "opacity-0",
        ].join(" ")}
      >
        {label}
      </span>

      <span className="inline-flex items-center justify-center">{icon}</span>

      {/* desktop text */}
      <span className="hidden sm:inline ml-0 sm:ml-2">{label}</span>
    </button>
  );
}

export function MenuBar({ active = "home", onSelect }) {
  return (
    <nav
      className={[
        "flex items-center gap-2",
        "bg-white/5 backdrop-blur border border-white/10",
        "p-2 rounded-2xl",
        "w-fit mx-auto",
        "max-w-[92vw] overflow-x-auto", // жижиг дэлгэц дээр багтахгүй бол swipe
      ].join(" ")}
    >
      <Item icon={icons.home} label="Home" active={active === "home"} onClick={() => onSelect?.("home")} />
      <Item icon={icons.about} label="About" active={active === "about"} onClick={() => onSelect?.("about")} />
      <Item icon={icons.skills} label="Skills" active={active === "skills"} onClick={() => onSelect?.("skills")} />
      <Item icon={icons.project} label="Project" active={active === "project"} onClick={() => onSelect?.("project")} />
    </nav>
  );
}

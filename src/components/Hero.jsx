import { Github, Instagram, Facebook } from "lucide-react";
import React from "react";
import { MenuBar } from "./MenuBar";
import TextType from "./TextType";
import ScrambledText from "./ScrambledText";

export default function Hero() {
  const [active, setActive] = React.useState("home");

  const handleSelect = (section) => {
    setActive(section);
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Fixed menu */}
      <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[9999]">
        <MenuBar active={active} onSelect={handleSelect} />
      </div>

      <section
        id="home"
        className="relative w-full min-h-screen flex items-center justify-center bg-black "
      >
        {/* background video */}
        <video
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          src="/video/intro.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />

        {/* dark overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* content */}
        <div className="absolute inset-0 flex items-center">
          <div className="relative z-10 mx-auto max-w-[1200px] w-full px-10 text-white">
            <div className="flex items-start justify-between gap-8">
              
              {/* LEFT */}
              <div className="-ml-6 max-w-[620px]">
                <span className="border border-white/20 px-3 py-1 text-xs rounded-full bg-white/5">
                  a ui/ux designer
                </span>

                <h1 className="mt-6 text-5xl md:text-4xl font-semibold leading-tight">
                  <TextType
                    texts={["Fullstack Developer", "Web Designer"]}
                    typingSpeed={70}
                    deletingSpeed={45}
                    pauseDuration={1400}
                    showCursor
                    cursorCharacter="_"
                  />
                </h1>

                <p className="mt-5 text-white/50 max-w-md text-base">
                  Crafting intuitive, modern interfaces & scalable web applications.
                </p>

                <div className="mt-7 flex gap-4">
                  <button className="bg-white text-black px-6 py-2 rounded-full hover:bg-white/90 transition">
                    Our Projects
                  </button>
                  <button className="border border-white/20 px-6 py-2 rounded-full hover:bg-white/5 transition">
                    Contact Now
                  </button>
                </div>
              </div>

              {/* RIGHT */}
<div className="hidden md:flex flex-col items-end mt-80 pr-4">
  <div className="px-4 py-2 -mx-2 -my-1 rounded-xl hover:bg-white/5 transition">
    <ScrambledText
      className="inline-block text-white text-4xl font-semibold tracking-wide cursor-pointer"
      duration={600}
      fps={22}
      scrambleChars=".:"
    >
      Buyanbat T.
    </ScrambledText>
  </div>

  <div className="mt-3 h-[1px] w-32 bg-white/30" />

  <div className="mt-3 text-4xl font-semibold text-white/80">
                  <ScrambledText     
                  className="text-white text-4xl font-semibold tracking-wide cursor-pointer"
  duration={1600}
  fps={22}
  scrambleChars=".:">
                    Fullstack Developer
                  </ScrambledText>
  </div>

  {/* Social icons */}
  <div className="mt-5 flex items-center gap-3">
    <a
      href="https://github.com/boru6999-hue"
      target="_blank"
      rel="noreferrer"
      className="p-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/25 transition"
      aria-label="GitHub"
      title="GitHub"
    >
      <Github size={18} />
    </a>

    <a
      href="https://instagram.com/buynbttt"
      target="_blank"
      rel="noreferrer"
      className="p-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/25 transition"
      aria-label="Instagram"
      title="Instagram"
    >
      <Instagram size={18} /> 
    </a>

    <a
      href="https://facebook.com/buynbttt"
      target="_blank"
      rel="noreferrer"
      className="p-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/25 transition"
      aria-label="Facebook"
      title="Facebook"
    >
      <Facebook size={18} />
    </a>
  </div>
</div>



            </div>
          </div>
        </div>
      </section>
    </>
  );
}

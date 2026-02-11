import React from "react";

export default function TextMarquee({
  text = "Product Designer ✦ Graphic Designer ✦ Developer Web ✦",
  speed = 12, // бага байх тусам хурдан
  className = "",
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="flex whitespace-nowrap">
        
        {/* Track */}
        <div
          className="flex animate-marquee whitespace-nowrap"
          style={{ animationDuration: `${speed}s` }}
        >
          <span className="mx-8 text-white/60 text-sm md:text-base tracking-wider">
            {text}
          </span>
          <span className="mx-8 text-white/60 text-sm md:text-base tracking-wider">
            {text}
          </span>
          <span className="mx-8 text-white/60 text-sm md:text-base tracking-wider">
            {text}
          </span>
        </div>

        {/* Duplicate for infinity */}
        <div
          className="flex animate-marquee whitespace-nowrap"
          style={{ animationDuration: `${speed}s` }}
        >
          <span className="mx-8 text-white/60 text-sm md:text-base tracking-wider">
            {text}
          </span>
          <span className="mx-8 text-white/60 text-sm md:text-base tracking-wider">
            {text}
          </span>
          <span className="mx-8 text-white/60 text-sm md:text-base tracking-wider">
            {text}
          </span>
        </div>

      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee linear infinite;
        }
      `}</style>
    </div>
  );
}

import React from "react";

const DEFAULT_CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.:_-";

export default function ScrambledText({
  children,
  className = "",
  style = {},
  duration = 1000, // ✅ богиносгов (ms)
  fps = 22,       // ✅ 20-24 байхад smooth, лаггүй
  scrambleChars = DEFAULT_CHARS,  // ← add
}) {
  const text = typeof children === "string" ? children : String(children ?? "");
  const [out, setOut] = React.useState(text);

  const timerRef = React.useRef(null);
  const runningRef = React.useRef(false);
  const startRef = React.useRef(0);

  const stop = React.useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    runningRef.current = false;
    setOut(text);
  }, [text]);

  const randChar = React.useCallback(() => {
    const i = Math.floor(Math.random() * scrambleChars.length);
    return scrambleChars[i];
  }, [scrambleChars]);

  const run = React.useCallback(() => {
    if (runningRef.current) return; // ✅ давхар эхлүүлэхгүй
    runningRef.current = true;
    startRef.current = Date.now();

    const frameMs = Math.max(16, Math.floor(1000 / fps));

    timerRef.current = setInterval(() => {
      const t = Math.min(1, (Date.now() - startRef.current) / duration);
      const revealCount = Math.floor(t * text.length);

      // ✅ бага тооцоолол
      let next = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === " ") next += " ";
        else if (i < revealCount) next += ch;
        else next += randChar();
      }

      setOut(next);

      if (t >= 1) {
        stop();
      }
    }, frameMs);
  }, [duration, fps, randChar, stop, text]);

  React.useEffect(() => {
    setOut(text);
    return () => stop();
  }, [text, stop]);

  return (
    <span
      className={className}
      style={style}
      onMouseEnter={run}
      onMouseLeave={stop}
    >
      {out}
    </span>
  );
}

import React from "react";

export default function TextType({
  texts = ["Typing effect"],
  typingSpeed = 70,
  deletingSpeed = 45,
  pauseDuration = 1300,
  showCursor = true,
  cursorCharacter = "|",
  cursorBlinkDuration = 0.6,
  variableSpeedEnabled = false,
  variableSpeedMin = 60,
  variableSpeedMax = 120,
}) {
  const [displayText, setDisplayText] = React.useState("");
  const [textIndex, setTextIndex] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const pauseRef = React.useRef(null);

  const getSpeed = () => {
    if (!variableSpeedEnabled) return typingSpeed;
    return Math.floor(Math.random() * (variableSpeedMax - variableSpeedMin) + variableSpeedMin);
  };

  React.useEffect(() => {
    const currentText = texts[textIndex] ?? "";
    const speed = isDeleting ? deletingSpeed : getSpeed();

    const timer = setTimeout(() => {
      if (!isDeleting) {
        const next = currentText.substring(0, displayText.length + 1);
        setDisplayText(next);

        // finished typing -> pause -> start deleting
        if (next === currentText) {
          if (pauseRef.current) clearTimeout(pauseRef.current);
          pauseRef.current = setTimeout(() => setIsDeleting(true), pauseDuration);
        }
      } else {
        const next = currentText.substring(0, displayText.length - 1);
        setDisplayText(next);

        // finished deleting -> next word
        if (next === "") {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, textIndex, texts, typingSpeed, deletingSpeed, pauseDuration, variableSpeedEnabled, variableSpeedMin, variableSpeedMax]);

  React.useEffect(() => {
    return () => {
      if (pauseRef.current) clearTimeout(pauseRef.current);
    };
  }, []);

  return (
    <span className="inline-flex items-center">
      {displayText}
      {showCursor && (
        <span
          className="ml-1 inline-block"
          style={{ animation: `blink ${cursorBlinkDuration}s step-end infinite` }}
        >
          {cursorCharacter}
        </span>
      )}

      <style>{`
        @keyframes blink { 50% { opacity: 0; } }
      `}</style>
    </span>
  );
}

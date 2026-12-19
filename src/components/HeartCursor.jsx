
import { useEffect, useRef, useState } from "react";
import "./HeartCursor.css";

function HeartCursor() {
  const [hearts, setHearts] = useState([]);
  const counter = useRef(0);
  const lastMove = useRef(0);
  const timers = useRef([]);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const heartSymbols = ["💗", "💕", "💖", "💓"];

    const handleMouseMove = (e) => {
      const now = Date.now();

      if (now - lastMove.current < 65) return;

      lastMove.current = now;
      counter.current += 1;

      const heart = {
        id: counter.current,
        x: e.clientX,
        y: e.clientY,
        symbol: heartSymbols[counter.current % heartSymbols.length],
        rotation: Math.random() * 40 - 20,
      };

      setHearts((previous) => [...previous.slice(-12), heart]);

      const timer = setTimeout(() => {
        setHearts((previous) =>
          previous.filter((item) => item.id !== heart.id)
        );
      }, 900);

      timers.current.push(timer);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="heart-cursor-container">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="heart-cursor"
          style={{
            left: heart.x,
            top: heart.y,
            "--rotation": `${heart.rotation}deg`,
          }}
        >
          {heart.symbol}
        </span>
      ))}
    </div>
  );
}

export default HeartCursor;

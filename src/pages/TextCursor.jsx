// ./TextCursor.jsx
import React, { useEffect, useRef, useState } from "react";

const TextCursor = ({
  text = "Hello!",
  delay = 0.01,
  spacing = 50,
  removalInterval = 30,
  maxPoints = 20,
  followMouseDirection = true,
  randomFloat = true,
  exitDuration = 0.3,
  style = {},
}) => {
  const [points, setPoints] = useState([]);
  const requestRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const animate = () => {
      const newPoint = {
        x: mouse.current.x + (randomFloat ? (Math.random() - 0.5) * 10 : 0),
        y: mouse.current.y + (randomFloat ? (Math.random() - 0.5) * 10 : 0),
        text: text.charAt(Math.floor(Math.random() * text.length)),
        id: Math.random().toString(36).substr(2, 9),
        createdAt: Date.now(),
      };

      setPoints((prev) => {
        const updated = [...prev, newPoint].slice(-maxPoints);
        return updated;
      });

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [text, maxPoints, randomFloat]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPoints((prev) => {
        const now = Date.now();
        return prev.filter((p) => now - p.createdAt < removalInterval * 100);
      });
    }, removalInterval * 10);
    return () => clearInterval(interval);
  }, [removalInterval]);

  return (
    <div style={{ ...style, position: "fixed", pointerEvents: "none", zIndex: 9999 }}>
      {points.map((point, index) => (
        <span
          key={point.id}
          style={{
            position: "absolute",
            left: point.x,
            top: point.y,
            transform: "translate(-50%, -50%)",
            fontSize: "16px",
            color: "#00ffff",
            fontWeight: "bold",
            opacity: 1 - index / points.length,
            transition: `opacity ${exitDuration}s ease`,
            whiteSpace: "nowrap",
            userSelect: "none",
          }}
        >
          {point.text}
        </span>
      ))}
    </div>
  );
};

export default TextCursor;

import React, { useEffect, useRef, useState } from "react";

export default function ParticleAnimation({ temperature }) {
  const boxRef = useRef(null);
  const animationRef = useRef(null);
  const [particles, setParticles] = useState([]);
  const [size, setSize] = useState({ w: 300, h: 160 });

  /* Measure container size */
  useEffect(() => {
    if (boxRef.current) {
      setSize({
        w: boxRef.current.clientWidth,
        h: boxRef.current.clientHeight,
      });
    }
  }, []);

  /* Initialize particles */
  useEffect(() => {
    const speedScale = temperature * 0.015;

    const newParticles = Array.from({ length: 40 }, () => ({
      x: Math.random() * size.w,
      y: Math.random() * size.h,
      vx: (Math.random() - 0.5) * speedScale,
      vy: (Math.random() - 0.5) * speedScale,
    }));

    setParticles(newParticles);
  }, [temperature, size]);

  /* Animation loop */
  useEffect(() => {
    const animate = () => {
      setParticles((prev) =>
        prev.map((p) => {
          let x = p.x + p.vx * 0.016;
          let y = p.y + p.vy * 0.016;

          // Bounce at edges
          if (x <= 0 || x >= size.w) p.vx *= -1;
          if (y <= 0 || y >= size.h) p.vy *= -1;

          return {
            ...p,
            x: Math.max(0, Math.min(size.w, x)),
            y: Math.max(0, Math.min(size.h, y)),
          };
        })
      );

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationRef.current);
  }, [size]);

  return (
    <div className="box" ref={boxRef}>
      {particles.map((p, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
          }}
        />
      ))}
    </div>
  );
}

import React, { useEffect, useRef } from "react";

const kB = 1.380649e-23;

function maxwell(v, T, m) {
  const factor = Math.pow(m / (2 * Math.PI * kB * T), 1.5);
  return 4 * Math.PI * factor * v * v * Math.exp((-m * v * v) / (2 * kB * T));
}

export default function DistributionCanvas({
  temperature,
  mass,
  compare,
  comparisonTemp,
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");

    // 📱 Responsive size
    const cssWidth = container.clientWidth;
    const cssHeight = 360;

    const dpr = window.devicePixelRatio || 1;
    canvas.style.width = cssWidth + "px";
    canvas.style.height = cssHeight + "px";
    canvas.width = cssWidth * dpr;
    canvas.height = cssHeight * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, cssWidth, cssHeight);

    const padding = 50;
    const plotW = cssWidth - padding * 2;
    const plotH = cssHeight - padding * 2;

    // Axes
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, cssHeight - padding);
    ctx.lineTo(cssWidth - padding, cssHeight - padding);
    ctx.stroke();

    // Labels
    ctx.fillStyle = "#e5e7eb";
    ctx.font = "14px Arial";
    ctx.fillText("Speed (m/s)", cssWidth / 2 - 40, cssHeight - 15);

    ctx.save();
    ctx.translate(18, cssHeight / 2 + 40);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("Probability Density", 0, 0);
    ctx.restore();

    const m = mass * 1.66054e-27;
    const vmax = Math.sqrt((3 * kB * temperature) / m) * 3;

    const drawCurve = (T, color) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();

      for (let i = 0; i <= 300; i++) {
        const v = (i / 300) * vmax;
        const p = maxwell(v, T, m);

        const x = padding + (i / 300) * plotW;
        const y = padding + plotH - p * 1e6 * plotH * 0.8;

        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    drawCurve(temperature, "#22d3ee");
    if (compare) drawCurve(comparisonTemp, "#fb923c");

    // Legend
    ctx.fillStyle = "#22d3ee";
    ctx.fillRect(cssWidth - 150, padding, 12, 12);
    ctx.fillStyle = "#e5e7eb";
    ctx.fillText(`${temperature} K`, cssWidth - 130, padding + 10);

    if (compare) {
      ctx.fillStyle = "#fb923c";
      ctx.fillRect(cssWidth - 150, padding + 20, 12, 12);
      ctx.fillStyle = "#e5e7eb";
      ctx.fillText(
        `${comparisonTemp} K`,
        cssWidth - 130,
        padding + 30
      );
    }
  }, [temperature, mass, compare, comparisonTemp]);

  return (
    <div className="chart-card" ref={containerRef}>
      <h3>Speed Distribution</h3>
      <canvas ref={canvasRef} />
    </div>
  );
}

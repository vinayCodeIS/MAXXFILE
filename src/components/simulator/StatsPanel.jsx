import React from "react";

const kB = 1.380649e-23;

export default function StatsPanel({ temperature, mass }) {
  const m = mass * 1.66054e-27;

  return (
    <div className="stats">
      <p>Most Probable Speed: {Math.sqrt((2 * kB * temperature) / m).toFixed(1)} m/s</p>
      <p>Mean Speed: {Math.sqrt((8 * kB * temperature) / (Math.PI * m)).toFixed(1)} m/s</p>
      <p>RMS Speed: {Math.sqrt((3 * kB * temperature) / m).toFixed(1)} m/s</p>
    </div>
  );
}

import React, { useState } from "react";

import ParticleAnimation from "../components/simulator/ParticleAnimation";
import DistributionCanvas from "../components/simulator/DistributionCanvas";
import StatsPanel from "../components/simulator/StatsPanel";

import "./simulator.css";

const gases = [
  { name: "Hydrogen (H₂)", mass: 2.016 },
  { name: "Helium (He)", mass: 4.003 },
  { name: "Nitrogen (N₂)", mass: 28.014 },
  { name: "Oxygen (O₂)", mass: 31.998 },
];

export default function Simulator() {
  const [temperature, setTemperature] = useState(300);
  const [mass, setMass] = useState(28.014);

  // 🔁 Comparison mode state
  const [compare, setCompare] = useState(false);
  const [comparisonTemp, setComparisonTemp] = useState(600);

  return (
    <div className="page">


      <div className="header">
  <div className="logo">MB</div>
  <h1>Maxwell–Boltzmann Distribution Simulator</h1>
</div>

      <ParticleAnimation temperature={temperature} mass={mass} />

      <div className="controls">
        <div className="card">
          <label>Temperature: {temperature} K</label>
          <input
            type="range"
            min="100"
            max="1500"
            step="10"
            value={temperature}
            onChange={(e) => setTemperature(+e.target.value)}
          />
        </div>

        <div className="card">
          <label>Gas Type</label>
          <div className="buttons">
            {gases.map((g) => (
              <button key={g.name} onClick={() => setMass(g.mass)}>
                {g.name}
              </button>
            ))}
          </div>
        </div>

        {/* 🔁 Comparison controls */}
        <div className="card">
          <label>
            <input
              type="checkbox"
              checked={compare}
              onChange={(e) => setCompare(e.target.checked)}
            />{" "}
            Compare Temperatures
          </label>

          {compare && (
            <>
              <label>Comparison Temperature: {comparisonTemp} K</label>
              <input
                type="range"
                min="100"
                max="1500"
                step="10"
                value={comparisonTemp}
                onChange={(e) => setComparisonTemp(+e.target.value)}
              />
            </>
          )}
        </div>
      </div>

      <DistributionCanvas
        temperature={temperature}
        mass={mass}
        compare={compare}
        comparisonTemp={comparisonTemp}
      />

      <StatsPanel temperature={temperature} mass={mass} />

      {/* ✅ Copyright footer */}
      <footer className="footer">
        © {new Date().getFullYear()} GV.Greeshma. All rights reserved.
      </footer>
    </div>
  );
}

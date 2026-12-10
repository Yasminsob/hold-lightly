import React from "react";
import { Breathing } from "./Breathing.jsx";
import { APPRECIATE } from "../data/content.js";

// third screen shows 1 affirmation while the circle keeps going
export function Appreciate({ affirmation, onNext }) {
  return (
    <div className="session">
      <h2>{APPRECIATE.title}</h2>

      <p className="affirmation">{affirmation}</p>

      <Breathing />

      <button className="next" onClick={onNext}>
        {APPRECIATE.button}
      </button>
    </div>
  );
}
import React from "react";
import { Breathing } from "./Breathing.jsx";
import { ARRIVE } from "../data/content.js";

// first session screen
// when button is clicked calls it and moves to next screen
export function Arrive({ onNext }) {
  return (
    <div className="session">
      <h2>{ARRIVE.title}</h2>
      <p className="prompt">{ARRIVE.text}</p>

      <Breathing />

      <p className="subtext">{ARRIVE.hint}</p>
      <button className="next" onClick={onNext}>
        {ARRIVE.button}
      </button>
    </div>
  );
}
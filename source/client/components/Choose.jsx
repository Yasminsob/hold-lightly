import React from "react";
import { CHOOSE, CHOICES } from "../data/content.js";

// fourth screen three buttons
// when clicked - onChoose - choice's id
export function Choose({ onChoose }) {
  return (
    <div className="session">
      <h2>{CHOOSE.title}</h2>
      <p className="subtext">{CHOOSE.hint}</p>

      <div className="chips">
        {CHOICES.map((c) => (
          <button key={c.id} className="chip" onClick={() => onChoose(c.id)}>
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}
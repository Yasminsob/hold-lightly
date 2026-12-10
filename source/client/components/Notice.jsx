import React, { useState } from "react";
import { NOTICE, CHIPS } from "../data/content.js";

// second screen 
export function Notice({ lanterns, onNext }) {
  // holds id of the chosen chip 
  const [chip, setChip] = useState(null);
  // text holds whatever is typed 
  const [text, setText] = useState("");
  // if suggestions showing
  const [showWords, setShowWords] = useState(false);

  // true when a chip is picked - box isnt empty
  const ready = chip !== null && text.trim() !== "";

  // three most used lines
  // slice(0, 3) keeps only the first three
  const suggestions = lanterns
    .toSorted((a, b) => b.count - a.count)
    .slice(0, 3);

  return (
    <div className="session">
      <h2>{NOTICE.title}</h2>
      <p className="subtext">{NOTICE.hint}</p>

      <div className="chips">
        {CHIPS.map((c) => (
          <button
            key={c.id}
            className={chip === c.id ? "chip active" : "chip"}
            onClick={() => setChip(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <input
        className="note"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={NOTICE.placeholder}
        maxLength={80}
      />

      <button className="help" onClick={() => setShowWords(!showWords)}>
        {NOTICE.needWords}
      </button>

      {/* clicking one copies into the text box */}
      {showWords && (
        <div className="suggestions">
          <p className="subtext">{NOTICE.suggestionsTitle}</p>
          {suggestions.map((s) => (
            <button
              key={s.id}
              className="suggestion"
              onClick={() => setText(s.text)}
            >
              {s.text}
            </button>
          ))}
        </div>
      )}

      <button
        className="next"
        disabled={!ready}
        onClick={() => onNext(chip, text.trim())}
      >
        {NOTICE.button}
      </button>
    </div>
  );
}
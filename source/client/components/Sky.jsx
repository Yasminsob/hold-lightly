import React, { useState } from "react";
import { Lantern } from "./Lantern.jsx";
import { SKY } from "../data/content.js";

// sky: lanterns (array), myText (line smn writes), status, how many people, sentence, go back
export function Sky({ lanterns, myText, status, visitors, closing, onRestart }) {
  // remember which lantern was clicked 
  const [selectedId, setSelectedId] = useState(null);

  // look through array for the lantern with that id
  let selected = null;
  for (let lantern of lanterns) {
    if (lantern.id === selectedId) {
      selected = lantern;
    }
  }

  // choose the sentence next to the glowing dot
  let statusText = SKY.connecting;
  if (status === "connected") {
    statusText =
      visitors === 1 ? SKY.alone : visitors + SKY.together;
  } else if (status === "lost") {
    statusText = SKY.lost;
  }

  return (
    <div className="session">
      <h2>{SKY.title}</h2>
      <p className="prompt">{closing}</p>
      <p className="subtext">{SKY.hint}</p>

      <p className="status">
        <span className={"dot " + status}></span>
        {statusText}
      </p>

      <div className="sky">
        {lanterns.map((l) => (
          <Lantern
            key={l.id}
            lantern={l}
            isMine={l.text.toLowerCase() === myText.toLowerCase()}
            onSelect={setSelectedId}
          />
        ))}
      </div>

      <p className="readout">
        {selected ? `"${selected.text}"` : SKY.empty}
      </p>

      <button className="next" onClick={onRestart}>
        {SKY.restart}
      </button>
    </div>
  );
}
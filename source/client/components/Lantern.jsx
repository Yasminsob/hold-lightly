import React from "react";

//   lantern (object from array), isMine (ture if its the users lantern), onSelect (function from sky called with lanterns id)
export function Lantern({ lantern, isMine, onSelect }) {
  // the more people wrote the same line the bigger the lantern
  // 20 smallest size, each  person adds 8 pixels
  // Math.min so no lantern goes past 90 pixels
  const size = Math.min(20 + lantern.count * 8, 90);

  // lantern close is gold, lantern lightly is blue, lantern letgo is white
  const classes = "lantern " + lantern.choice + (isMine ? " mine" : "");

  return (
    <button
      className={classes}
      style={{
        width: size,
        height: size,
        left: lantern.x + "%",
        top: lantern.y + "%",
        // each lantern start at a different point
        animationDelay: (lantern.id % 7) * -1.7 + "s",
      }}
      onClick={() => onSelect(lantern.id)}
      aria-label={lantern.text}
    ></button>
  );
}
import React from "react";
import { Breathing } from "./Breathing.jsx";
//out of components, into client, data
import { APP_NAME, LANDING } from "../data/content.js";

export function Landing({ onBegin }) {
  return (
    <div className="landing">
      <h1>{APP_NAME}</h1>
      <p className="tagline">{LANDING.tagline}</p>

      <Breathing />

      <p className="subtext">{LANDING.subtext}</p>
      <button className="begin" onClick={onBegin}>
        {LANDING.button}
      </button>
    </div>
  );
}
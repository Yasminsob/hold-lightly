import React from "react";
import { PRICING } from "../data/content.js";

// the plan cards,buttons dont do anything
export function Pricing() {
  return (
    <section className="pricing">
      <h2>{PRICING.title}</h2>

      <div className="tiers">
        {PRICING.tiers.map((tier) => (
          <div key={tier.name} className="tier">
            <h3>{tier.name}</h3>
            <p className="tier-tagline">{tier.tagline}</p>
            <p className="price">
              {tier.price} <span>{tier.note}</span>
            </p>

            <ul>
              {tier.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <button className="tier-button">{tier.button}</button>
          </div>
        ))}
      </div>
    </section>
  );
}
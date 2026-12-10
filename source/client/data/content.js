export const APP_NAME = "Hold Lightly";

// text for the landing page
export const LANDING = {
  tagline: "Appreciate it. Hold it lightly.",
  subtext: "Take a moment to breathe.",
  button: "Begin",
};

// text for the first session screen, "arrive"
export const ARRIVE = {
  title: "Arrive",
  text: "Take three slow breaths.",
  hint: "In through your nose as the circle grows. Out slowly as it shrinks.",
  button: "I'm ready",
};

// text for the second screen, "notice"
export const NOTICE = {
  title: "What are you holding onto?",
  hint: "Pick one, then share a thought.",
  placeholder: "write one line here...",
  needWords: "Suggest",
  suggestionsTitle: "Need a place to start?",
  button: "Continue",
};

// buttons the user picks from on the notice screen
export const CHIPS = [
  { id: "object", label: "something small" },
  { id: "person", label: "a person" },
  { id: "place", label: "a place" },
  { id: "memory", label: "a memory" },
];

// each id from above has its own list. random pick.
export const AFFIRMATIONS = {
  object: [
    "Thank you for the comfort you gave me.",
    "I allow myself to peacefully detach.",
    "I am inspired to create.",
    "Everything is an opportunity to learn and grow.",
  ],
  person: [
    "I cannot control how others act; only how I choose to react.",
    "I forgive the past and heal for the future.",
    "I allow myself to peacefully detach.",
    "I forgive others for their mistakes and forgive myself for mine.",
  ],
  place: [
    "I am brave enough to create my own path.",
   "I allow myself to peacefully detach.",
    "Difficult paths lead to beautiful destinations.",
    "I am my own safe space.",
  ],
  memory: [
    "Things work out, even when they don't feel like it.",
    "I am strong enough to handle whatever happens next.",
    "I'm proud of myself for maintaining a positive attitude during tough times.",
    "I allow myself to peacefully detach.",
  ],
};

// text for the appreciate screen
export const APPRECIATE = {
  title: "Appreciate",
  button: "Continue",
};

// text for the choose screen
export const CHOOSE = {
  title: "What feels right today?",
  hint: "There is no right answer.",
};

// the three choices
export const CHOICES = [
  { id: "close", label: "Hold it close" },
  { id: "lightly", label: "Hold it lightly" },
  { id: "letgo", label: "Let it go" },
];

// closing lines
export const CLOSINGS = {
  close: "I am grateful for all i have.",
  lightly: "I find joy in moments of stillness.",
  letgo: "I let go of what i cannot change.",
};

// text for the sky screen
export const SKY = {
  title: "The sky",
  hint: "Every glow is someone's line. Yours has a white ring.",
  empty: "Tap a lantern to read it.",
  restart: "Begin again",
  connecting: "Connecting... the server may take a minute to wake up.",
  lost: "Connection lost. Refresh the page.",
  alone: "You're the only one here right now.",
  together: " people here now", 
};

// pricing section on the landing page (buttons for show)
export const PRICING = {
    title: "Choose your practice",
    tiers: [
      {
        name: "Plus",
        tagline: "Go deeper.",
        price: "$6",
        note: "per month",
        features: [
          "Longer meditations",
          "A bigger library of affirmations",
        ],
        button: "Choose Plus",
      },
      {
        name: "Pro",
        tagline: "Keep what matters.",
        price: "$12",
        note: "per month",
        features: [
          "Everything in Plus",
          "A private journal",
        ],
        button: "Choose Pro",
      },
    ],
  };
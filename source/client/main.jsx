import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Landing } from "./components/Landing.jsx";
import { Pricing } from "./components/Pricing.jsx";
import { Arrive } from "./components/Arrive.jsx";
import { Notice } from "./components/Notice.jsx";
import { Appreciate } from "./components/Appreciate.jsx";
import { Choose } from "./components/Choose.jsx";
import { Sky } from "./components/Sky.jsx";
import { AFFIRMATIONS, CLOSINGS } from "./data/content.js";
import "./style.css";


const SERVER_URL =
  location.hostname === "localhost"
    ? "ws://localhost:3000"
    : "wss://YOUR-SERVICE-NAME.onrender.com";

function App() {
  // landing -> arrive -> notice -> appreciate -> choose -> sky
  const [step, setStep] = useState("landing");

  // answers
  const [text, setText] = useState(""); // line smn wrote
  const [affirmation, setAffirmation] = useState(""); // sentence picked
  const [choice, setChoice] = useState(null); // close, lightly, letgo

  const [lanterns, setLanterns] = useState([]);
  // how many people r connected 
  const [visitors, setVisitors] = useState(0);
  const [status, setStatus] = useState("connecting");


  const socket = useRef(null);

  useEffect(() => {
    const ws = new WebSocket(SERVER_URL);
    socket.current = ws;

    ws.onopen = () => setStatus("connected");

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);

      if (msg.type === "hello") {
        setLanterns(msg.lanterns);
      } else if (msg.type === "presence") {
        setVisitors(msg.count);
      } else if (msg.type === "lantern") {
        // lantern added or grew rebuild array
        setLanterns((all) => {
          let found = false;
          const updated = all.map((l) => {
            if (l.id === msg.lantern.id) {
              found = true;
              return msg.lantern;
            }
            return l;
          });
          if (!found) {
            updated.push(msg.lantern);
          }
          return updated;
        });
      }
    };

    ws.onclose = () => setStatus("lost");

    return () => ws.close();
  }, []);

  // when tuser clicks continue on the notice screen
  function handleNotice(chosenChip, writtenText) {
    setText(writtenText);

    // random affirmation from the list 
    const list = AFFIRMATIONS[chosenChip];
    const position = Math.floor(Math.random() * list.length);
    setAffirmation(list[position]);

    setStep("appreciate");
  }

  // runs when user clicks a choice (line goes to the server, becomes lantern)
  function handleChoose(choiceId) {
    setChoice(choiceId);

    if (socket.current?.readyState === 1) {
      socket.current.send(
        JSON.stringify({ type: "release", text: text, choice: choiceId }),
      );
    }

    setStep("sky");
  }

  // clear answer
  function startOver() {
    setText("");
    setAffirmation("");
    setChoice(null);
    setStep("landing");
  }

  return (
    <div className="app">
      {step === "landing" && (
        <div>
          <Landing onBegin={() => setStep("arrive")} />
          <Pricing />
        </div>
      )}
      {step === "arrive" && <Arrive onNext={() => setStep("notice")} />}
      {step === "notice" && (
        <Notice lanterns={lanterns} onNext={handleNotice} />
      )}
      {step === "appreciate" && (
        <Appreciate
          affirmation={affirmation}
          onNext={() => setStep("choose")}
        />
      )}
      {step === "choose" && <Choose onChoose={handleChoose} />}
      {step === "sky" && (
        <Sky
          lanterns={lanterns}
          myText={text}
          status={status}
          visitors={visitors}
          closing={CLOSINGS[choice]}
          onRestart={startOver}
        />
      )}
    </div>
  );
}

let root = createRoot(document.getElementById("app"));
root.render(<App />);
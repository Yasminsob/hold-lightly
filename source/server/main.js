import { createServer } from "http";
import { WebSocketServer } from "ws";

let port = process.env.PORT ?? 3000;

let server = createServer();
let wsServer = new WebSocketServer({ server, maxPayload: 2000 });

const CHOICES = ["close", "lightly", "letgo"]; 
const MAX_LANTERNS = 60; // stops list from growing forever
const MAX_LENGTH = 80; 

// the sky with starting lanterns
let lanterns = [
  { id: 1, text: "securing good grades", choice: "close", count: 4, x: 12, y: 20 },
  { id: 2, text: "my spotify wrapped partner", choice: "lightly", count: 7, x: 45, y: 15 },
  { id: 3, text: "how long i haven't seen my pet", choice: "close", count: 1, x: 70, y: 30 },
  { id: 4, text: "what i could've said", choice: "close", count: 5, x: 25, y: 55 },
  { id: 5, text: "harambe", choice: "lightly", count: 3, x: 60, y: 60 },
  { id: 6, text: "plushies", choice: "close", count: 1, x: 85, y: 15 },
  { id: 7, text: "i keep losing things", choice: "letgo", count: 2, x: 35, y: 80 },
  { id: 8, text: "a positive mindset", choice: "close", count: 1, x: 8, y: 70 },
  { id: 9, text: "financial stability", choice: "lightly", count: 4, x: 78, y: 78 },
  { id: 10, text: "my hometown", choice: "lightly", count: 2, x: 52, y: 40 },
  { id: 11, text: "unhealthy habits", choice: "letgo", count: 1, x: 92, y: 50 },
  { id: 12, text: "warmer weather", choice: "letgo", count: 3, x: 18, y: 38 },
  { id: 13, text: "missing my family", choice: "close", count: 2, x: 65, y: 8 },
  { id: 14, text: "my childhood", choice: "lightly", count: 1, x: 40, y: 68 },
  { id: 15, text: "self doubt", choice: "letgo", count: 1, x: 88, y: 88 },
];

// id the next new lantern will get 
let nextId = 16;

let visitors = 0;

function send(socket, message) {
  socket?.send(JSON.stringify(message));
}

// send a message to everyone connected
function broadcast(message) {
  for (let client of wsServer.clients) {
    if (client.readyState === 1) {
      client.send(JSON.stringify(message));
    }
  }
}

wsServer.addListener("connection", (socket) => {
  visitors++;

  send(socket, { type: "hello", lanterns });
  broadcast({ type: "presence", count: visitors });

  socket.on("message", (data) => {
    let msg;
    try {
      msg = JSON.parse(data.toString());
    } catch (error) {
      return;
    }

    if (msg.type !== "release") return;
    if (typeof msg.text !== "string" || !CHOICES.includes(msg.choice)) return;

    //shorten it if it's too long
    let text = msg.text.trim().slice(0, MAX_LENGTH);
    if (text === "") return;

    // look for a lantern with the same line ignoring capital letters
    let key = text.toLowerCase();
    let lantern = null;
    for (let l of lanterns) {
      if (l.text.toLowerCase() === key) {
        lantern = l;
      }
    }

    if (lantern) {
      // someone already wrote this line, lantern grows
      lantern.count++;
    } else {
      // new line, stop if the sky is full
      if (lanterns.length >= MAX_LANTERNS) return;

      lantern = {
        id: nextId++, // use the number then add 1 for the next lantern
        text: text,
        choice: msg.choice,
        count: 1,
        x: 5 + Math.random() * 85, 
        y: 5 + Math.random() * 85,
      };
      lanterns.push(lantern);
    }

    
    broadcast({ type: "lantern", lantern });
  });

  socket.on("close", () => {
    visitors--;
    broadcast({ type: "presence", count: visitors });
  });
});

server.listen(port);
console.log("hold lightly server is running on port " + port);
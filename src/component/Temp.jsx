// GameComponent.jsx (React Frontend)
import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";

// Connect to your Node.js server
const socket = io("http://localhost:4000");

function Temp() {
  const [wordInput, setWordInput] = useState("");
  const [sharedWord, setSharedWord] = useState("");

  useEffect(() => {
    // Listen for the 'receive_word' event from the server
    socket.on("receive_word", (data) => {
      setSharedWord(data.word);
    });

    // Clean up the listener when the component unmounts
    return () => {
      socket.off("receive_word");
    };
  }, []);

  const handleSendWord = (e) => {
    e.preventDefault();
    if (wordInput.trim() !== "") {
      // Send the word to the server
      socket.emit("send_word", { word: wordInput });

      // Optional: Clear input or show your own word on screen
      setWordInput("");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Word Sharing Game</h2>

      {/* Display the word received from the opponent */}
      <div
        style={{
          margin: "20px 0",
          padding: "15px",
          background: "#f0f0f0",
          borderRadius: "5px",
        }}
      >
        <h3>
          Opponent's Word:{" "}
          <span style={{ color: "blue" }}>{sharedWord || "Waiting..."}</span>
        </h3>
      </div>

      <form onSubmit={handleSendWord}>
        <input
          type="text"
          placeholder="Type a word..."
          value={wordInput}
          onChange={(e) => setWordInput(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <button type="submit" style={{ padding: "8px 15px" }}>
          Send Word
        </button>
      </form>
    </div>
  );
}

export default Temp;


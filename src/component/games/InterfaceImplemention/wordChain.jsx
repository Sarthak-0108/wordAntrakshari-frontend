import {
  Header,
  GameRules,
  GameField,
  WordHistory,
} from "../gameInterface/gameInterfaceComp";

import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";

const API = import.meta.env.VITE_API_URL;
// Connect to your Node.js server
const socket = io(API);

export const WordChian = () => {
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

    useEffect(() => {

    socket.on("receive_word", (data) => {

        console.log(data);

        setSharedWord(data.word);

    });

    return () => {
        socket.off("receive_word");
    };

}, []);

     const handleSendWord = (e) => {
      console.log("run")
    e.preventDefault();
    if (wordInput.trim() !== "") {
      // Send the word to the server
      socket.emit("send_word", { word: wordInput });

      // Optional: Clear input or show your own word on screen
      setWordInput("");
    }
  };

  return (
    <>
      <Header gameTitle="Word Chain" />
      <main>
        <GameRules
          rule1="Each word must start with the last letter of the previous word"
          rule2="No repeated words in the same game"
          rule3="First player unable to continue loses"
        />
        <GameField alert="" submitWord={handleSendWord} wordInput={wordInput} setWordInput={setWordInput} lastWord={sharedWord} />
        {/* <WordHistory lastWord={sharedWord} /> */}
      </main>
    </>
  );
};

export default WordChian;

import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import "./styles/chat.css";
import chats from "./data";

function App() {
  const [messages, setMessages] = useState([
    {
      text: "Hello 👋",
      sender: "other",
    },
    {
      text: "Hi, welcome to React Chat!",
      sender: "me",
    },
  ]);

  const sendMessage = (text) => {
    if (!text.trim()) return;

    setMessages([
      ...messages,
      {
        text,
        sender: "me",
      },
    ]);
  };

  return (
    <div className="app">
      <Sidebar chats={chats} />

      <ChatWindow
        messages={messages}
        sendMessage={sendMessage}
      />
    </div>
  );
}

export default App;
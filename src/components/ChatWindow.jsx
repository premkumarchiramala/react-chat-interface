import React, { useEffect, useRef } from "react";
import Message from "./Message";
import MessageInput from "./MessageInput";

function ChatWindow({ messages, sendMessage }) {
  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h3>Bangaram</h3>
        <span className="online-text">
          Online
        </span>
      </div>

      <div className="messages">
        {messages.map((msg, index) => (
          <Message key={index} message={msg} />
        ))}

        <div ref={bottomRef}></div>
      </div>

      <MessageInput sendMessage={sendMessage} />
    </div>
  );
}

export default ChatWindow;
import React from "react";

function Message({ message }) {
  return (
    <div
      className={
        message.sender === "me"
          ? "message my-message"
          : "message other-message"
      }
    >
      {message.text}
    </div>
  );
}

export default Message;
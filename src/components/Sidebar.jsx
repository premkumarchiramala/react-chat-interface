import React from "react";

function Sidebar({ chats }) {
  return (
    <div className="sidebar">
      <h2 className="logo">ChatApp</h2>

      {chats.map((chat) => (
        <div className="chat-item" key={chat.id}>
          <div className="avatar">
            {chat.name.charAt(0)}
          </div>

          <div className="chat-info">
            <h4>{chat.name}</h4>
            <p>{chat.lastMessage}</p>
          </div>

          <span
            className={
              chat.online
                ? "status online"
                : "status offline"
            }
          ></span>
        </div>
      ))}
    </div>
  );
}

export default Sidebar;
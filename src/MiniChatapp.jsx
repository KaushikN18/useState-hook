import React, { useState } from "react";

function MiniChatApp() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSendMessage = () => {
    if (message.trim() === "") return;

    setMessages([...messages, message]);
    setMessage("");
  };

  return (
    <div>
      <h2>Mini Chat Application</h2>

      <input
        type="text"
        placeholder="Type a message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={handleSendMessage}>
        Send Message
      </button>

      <div>
        <h3>Messages</h3>

        {messages.map((msg, index) => (
          <p key={index}>{msg}</p>
        ))}
      </div>
    </div>
  );
}

export default MiniChatApp;
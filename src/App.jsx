import React, { useState } from "react";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([
    { text: "Hello 👋", sender: "bot" },
    { text: "Hi! How are you?", sender: "user" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim() === "") return;

    const newMessage = { text: input, sender: "user" };

    setMessages([...messages, newMessage]);

    // Fake bot reply (simulate real-time response)
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { text: "how was your day", sender: "bot" }
      ]);
    }, 1000);

    setInput("");
  };

  return (
    <div className="chat-container">
      <div className="chat-header">Real-Time Chat UI</div>

      <div className="chat-body">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${
              msg.sender === "user" ? "user" : "bot"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="chat-footer">
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;
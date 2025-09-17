import { useEffect, useState } from "react";

// ✅ Define API URL safely
const API_URL = "http://localhost:8080";

function App() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  // Fetch messages on load
  useEffect(() => {
    fetch(`${API_URL}/messages`)
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((err) => console.error("❌ Fetch error:", err));
  }, []);

  // Send a new message
  const sendMessage = async () => {
    if (!text.trim()) return; // avoid empty messages

    try {
      const res = await fetch(`${API_URL}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const newMsg = await res.json();
      setMessages((prev) => [...prev, newMsg]); // update without reload
      setText("");
    } catch (err) {
      console.error("❌ Error sending message:", err);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>🚀 Minimal MERN App</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message"
          style={{
            padding: "8px",
            fontSize: "16px",
            marginRight: "8px",
            width: "250px",
          }}
        />
        <button
          onClick={sendMessage}
          style={{
            padding: "8px 16px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </div>

      <h2>📩 Messages</h2>
      {messages.length === 0 ? (
        <p>No messages yet. Add one above 👆</p>
      ) : (
        <ul>
          {messages.map((m, i) => (
            <li key={i}>{m.text}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
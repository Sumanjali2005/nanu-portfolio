
import { useState } from "react";
import "./SumaAI.css";

function SumaAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! 👋 Welcome to my portfolio! I'm Suma AI. Ask me anything about Sumanjali's education, skills, projects, internships, or certifications. 💜",
    },
  ]);

  const sendMessage = async () => {
    const userMessage = message.trim();

    if (!userMessage || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to get a response.");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.reply },
      ]);
    } catch (error) {
      console.error("Suma AI Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Sorry! I'm unable to connect right now. Please try again later. 💜",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="suma-ai-container">
      {isOpen && (
        <div className="suma-chat-window">
          <div className="suma-chat-header">
            <div className="suma-avatar">
              <img src="/SumaAIprofile.png" alt="SumaAI Logo" />
            </div>

            <div className="suma-header-info">
              <h3>Suma AI 🎀</h3>
              <span>
                <span className="suma-online-dot"></span>
                Online · Portfolio Assistant
              </span>
            </div>

            <button
              className="suma-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="suma-chat-body">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`suma-message ${msg.role}`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="suma-message assistant suma-typing">
                Suma AI is typing...
              </div>
            )}
          </div>

          <div className="suma-chat-input">
            <input
              type="text"
              placeholder="Ask me anything..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              disabled={loading}
            />

            <button
              onClick={sendMessage}
              disabled={!message.trim() || loading}
              aria-label="Send message"
            >
              ➤
            </button>
          </div>

          <div className="suma-footer">
            Powered by Suma AI ✨💗
          </div>
        </div>
      )}

      <button
        className="suma-chat-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close Suma AI" : "Open Suma AI"}
      >
        {isOpen ? (
          "×"
        ) : (
          <img src="/SumaAIprofile.png" alt="Open SumaAI" />
        )}
      </button>
    </div>
  );
}

export default SumaAI;

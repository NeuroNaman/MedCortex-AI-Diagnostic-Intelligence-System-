// const Medibot = () => {
//   return (
//     <div className="p-10 text-3xl font-bold">
//       Medibot Page
//     </div>
//   );
// };

// export default Medibot;




import { useState, useRef, useEffect } from "react";

export default function Medibot() {

  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const sessionId = useRef("user_" + Math.floor(Math.random() * 100000));
  const chatEndRef = useRef(null);

  // ----------------------------
  // Auto scroll
  // ----------------------------

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ----------------------------
  // Send Question
  // ----------------------------

  const sendQuestion = async () => {

    if (!question.trim()) return;

    const userMessage = {
      role: "user",
      text: question
    };

    setMessages(prev => [...prev, userMessage]);
    setQuestion("");
    setLoading(true);

    try {

      const res = await fetch(
        "http://127.0.0.1:8000/api/medibot/medibot/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            session_id: sessionId.current,
            question: question
          })
        }
      );

      const data = await res.json();

      const botMessage = {
        role: "bot",
        text: data.answer || data.response || "No response returned"
      };

      setMessages(prev => [...prev, botMessage]);

    } catch (error) {

      console.error(error);

      setMessages(prev => [
        ...prev,
        {
          role: "bot",
          text: "⚠️ Backend connection failed."
        }
      ]);
    }

    setLoading(false);
  };

  // ----------------------------
  // Reset Chat
  // ----------------------------

  const resetChat = async () => {

    try {
      await fetch(
        `http://127.0.0.1:8000/api/medibot/medibot/reset/${sessionId.current}`,
        { method: "POST" }
      );
    } catch (e) {}

    sessionId.current = "user_" + Math.floor(Math.random() * 100000);
    setMessages([]);
  };

  // ----------------------------
  // Enter key send
  // ----------------------------

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      sendQuestion();
    }
  };

  // ----------------------------
  // UI
  // ----------------------------

  return (
    <div className="flex flex-col h-screen bg-[#343541] text-white">

      {/* Header */}

      <div className="flex justify-between items-center px-6 py-4 border-b border-gray-700">

        <h1 className="text-lg font-semibold">
          Medibot AI Assistant
        </h1>

        <button
          onClick={resetChat}
          className="bg-red-600 px-3 py-1 rounded text-sm"
        >
          Reset
        </button>

      </div>


      {/* Chat messages */}

      <div className="flex-1 overflow-y-auto p-6 space-y-6">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={`flex ${
              msg.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >

            <div
              className={`max-w-xl px-4 py-3 rounded-lg text-sm ${
                msg.role === "user"
                  ? "bg-blue-600"
                  : "bg-[#444654]"
              }`}
            >
              {msg.text}
            </div>

          </div>

        ))}

        {loading && (
          <div className="text-gray-400 text-sm">
            Medibot is typing...
          </div>
        )}

        <div ref={chatEndRef} />

      </div>


      {/* Input box */}

      <div className="border-t border-gray-700 p-4 flex gap-3">

        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Medibot about symptoms, diseases, treatments..."
          className="flex-1 bg-[#40414f] border border-gray-600 rounded-lg px-4 py-2 focus:outline-none"
        />

        <button
          onClick={sendQuestion}
          className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg"
        >
          Send
        </button>

      </div>

    </div>
  );
}



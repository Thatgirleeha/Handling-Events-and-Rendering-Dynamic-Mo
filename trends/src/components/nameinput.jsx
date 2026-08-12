import { useState } from "react";
import { useChat } from "./chatcontent.jsx";

export default function NameInput() {
  const [name, setName] = useState("");
  const { dispatch } = useChat();

  const handleSubmit = () => {
    if (!name.trim()) return;

    const cleanName = name.trim();

    dispatch({ type: "SET_NAME", payload: cleanName });
    dispatch({
      type: "ADD_MESSAGE",
      payload: { sender: "user", type: "text", text: cleanName }
    });
    dispatch({
      type: "ADD_MESSAGE",
      payload: {
        sender: "bot",
        type: "text",
        text: `Nice to meet you, ${cleanName}! Which age group are you shopping for?`
      }
    });
    dispatch({
      type: "ADD_MESSAGE",
      payload: { sender: "bot", type: "age_picker" }
    });
    dispatch({ type: "SET_STAGE", payload: "ASK_AGE" });
  };

  return (
    <div className="input-row">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSubmit();
        }}
      />
      <button onClick={handleSubmit}>Send</button>
    </div>
  );
}
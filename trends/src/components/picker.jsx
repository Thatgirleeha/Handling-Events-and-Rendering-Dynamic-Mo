import { useChat } from "./chatcontent.jsx";

export default function Picker({ options, type }) {
  const { dispatch } = useChat();

  const handleSelect = (option) => {
    const actionType = type === "age" ? "SET_AGE" : "SET_MOOD";
    const nextStage = type === "age" ? "ASK_MOOD" : "ASK_TRENDS";
    const nextPrompt =
      type === "age"
        ? "How are you feeling today?"
        : "Which fashion trends are you loving right now?";

    dispatch({ type: actionType, payload: option });
    dispatch({
      type: "ADD_MESSAGE",
      payload: { sender: "user", type: "text", text: option }
    });
    dispatch({
      type: "ADD_MESSAGE",
      payload: { sender: "bot", type: "text", text: nextPrompt }
    });
    dispatch({
      type: "ADD_MESSAGE",
      payload: {
        sender: "bot",
        type: type === "age" ? "mood_picker" : "trend_picker"
      }
    });
    dispatch({ type: "SET_STAGE", payload: nextStage });
  };

  return (
    <div className="picker-row">
      {options.map((option) => (
        <button key={option} onClick={() => handleSelect(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}

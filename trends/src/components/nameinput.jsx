import { useState } from "react";
import { useChat } from "../../context/ChatContext";

export default function NameInput() {
 const [name, setName] = useState("");
 const { dispatch } = useChat();

 const handleSubmit = () => {
  if (!name) return;

  dispatch({ type: "SET_NAME", payload: name });

  dispatch({
   type: "ADD_MESSAGE",
   payload: { sender: "user", type: "text", text: name }
  });

  dispatch({
   type: "ADD_MESSAGE",
   payload: {
    sender: "bot",
    type: "text",
    text: `Nice to meet you, \${name}! What age group are you in?`
   }
  });

  dispatch({
   type: "ADD_MESSAGE",
   payload: { sender: "bot", type: "age_picker" }
  });

  dispatch({ type: "SET_STAGE", payload: "ASK_AGE" });
 };

 return (
  


   <input
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="Enter your name"
   />
   <button onClick={handleSubmit}>Send</button>
   </div>
  

 );
}
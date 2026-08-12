import React, { createContext, useReducer, useContext } from "react";
const ChatContext = createContext();
const initialState = {
  stage: "ASK_NAME",
  messages: [
    { sender: "bot", type: "text", text: "Hi! Welcome to StyleSense ✨" },
    { sender: "bot", type: "name_input" }
  ],
  user: {
    name: "",
    ageGroup: "",
    mood: "",
    trends: []
  }
};
function reducer(state, action) {
  switch (action.type) {
    case "ADD_MESSAGE":
      return { ...state, messages: [...state.messages, action.payload] };

    case "SET_NAME":
      return { ...state, user: { ...state.user, name: action.payload } };

    case "SET_AGE":
      return { ...state, user: { ...state.user, ageGroup: action.payload } };

    case "SET_MOOD":
      return { ...state, user: { ...state.user, mood: action.payload } };

    case "SET_TRENDS":
      return { ...state, user: { ...state.user, trends: action.payload } };

    case "SET_STAGE":
      return { ...state, stage: action.payload };
    default:
      return state;
  }
}
export function ChatProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <ChatContext.Provider value={{ state, dispatch }}>
      {children}
    </ChatContext.Provider>
  );
}
export function useChat() {
  return useContext(ChatContext);
}
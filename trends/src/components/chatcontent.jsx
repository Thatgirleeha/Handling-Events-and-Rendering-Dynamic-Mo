import React,{createContext, useReducer, useContext} from "react";
const ChatContext = creatContext();
const initialState = {
    stage:"ASK NAME",
    messages: [
        { sender:"bot", type: "text", text: "Users at CineVerse are always welcome! What's your name?"}
    ],
    user: {
        name: "",
        agegroup: "",
        genres: []
    }
};
function reducer(State, action) {
    switch (action.type) {
        case "ADD MESSAGE":
            return { ...State, messages: [ ...State.messages, action.payload] };
        case "SET NAME":
            return { ...State, user: [ ...State.user, action.payload] };
        case "SET AGE":
            return { ...State, user: [ ...State.user, action.payload] };  
        case "SET GENRES":
            return { ...State, user: [ ...State.user, action.payload] }; 
        case "SET STAGE":
            return { ...State, stage:  action.payload };
        default: 
          return state;
    }
}
export function ChatProvider({ children })
 {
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
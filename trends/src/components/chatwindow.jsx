import { useChat } from "../components/chatcontent.jsx";
import MessageRenderer from './messagerenderer.jsx';
export default function chatWindow(){
    const {state} = useChat();
    return(
        <div style={{padding: "20px",height: "500px",overflow: "scroll",border:"1px solid blue"}}>
            {state.messages.map((msg,i)=>(
                <MessageRenderer key={i} msg={msg} />
            ))}
        </div>
    );
}

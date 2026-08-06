import NameInput from '../components/nameinput.jsx';
import Picker from '../components/picker.jsx';
import GenrePicker from '../components/genre.jsx';
export default function MessageRenderer({msg}){
    if (msg.type== "text"){
        return (
            <p style={{textAlign:msg.sender==="bot"?"left":"right"}}>
                {msg.text}
            </p>
        );
    }
    if (msg.type==="name_input")return <NameInput />;
    if (msg.type==="age_picker")
        return <Picker options={["Kids","Ieens","Adults"]} type="age"></Picker>;
    if (msg.type==="mood_picker")
        return <Picker options={["Happy","Excited","sad","Frustrated","Stressed"]} type="mood" />;
    if (msg.type==="genre_picker")
        return <GenrePicker />;
    return null
}
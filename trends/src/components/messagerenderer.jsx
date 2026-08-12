import NameInput from './nameinput.jsx';
import Picker from './picker.jsx';
import GenrePicker from './genre.jsx';

export default function MessageRenderer({ msg }) {
  if (msg.type === "text") {
    return (
      <p style={{ textAlign: msg.sender === "bot" ? "left" : "right" }}>
        {msg.text}
      </p>
    );
  }

  if (msg.type === "name_input") return <NameInput />;
  if (msg.type === "age_picker")
    return <Picker options={["Kids", "Teens", "Adults"]} type="age" />;
  if (msg.type === "mood_picker")
    return <Picker options={["Happy", "Sad", "Excited", "Confident"]} type="mood" />;
  if (msg.type === "trend_picker") return <GenrePicker />;

  return null;
}

import { useState } from "react";
import { useChat } from "./chatcontent.jsx";

const TRENDS = ["Streetwear", "Minimalist", "Vintage", "Athleisure", "Luxury", "Boho", "Y2K","ACUBI STYLE", "Artsy"];

const ageStyleMap = {
  Kids: "playful and comfy",
  Teens: "trendy and expressive",
  Adults: "polished and versatile"
};

const moodStyleMap = {
  Happy: "bright and cheerful",
  Sad: "cozy and comforting",
  Excited: "bold and energetic",
  Confident: "statement-making and sleek"
};

const trendStyleMap = {
  Streetwear: "oversized hoodie, cargo pants, and chunky sneakers",
  Minimalist: "a neutral-toned outfit with clean lines and simple layers",
  Vintage: "retro denim, knitwear, and vintage accessories",
  Athleisure: "a matching sporty set with trainers and a sleek crossbody bag",
  Luxury: "tailored pieces, elegant textures, and refined accessories",
  Boho: "flowy silhouettes, earthy tones, and layered jewelry",
  Y2K: "low-rise denim, shiny accessories, and bold colors",
  ACUBISTYLE:"neutral colors, relaxed fits, and layered basics.",
  Artsy: "Creative, colorful combinations, unique prints, and handmade accessories."
};

export default function GenrePicker() {
  const [selectedTrends, setSelectedTrends] = useState([]);
  const { dispatch, state } = useChat();

  const toggleTrend = (trend) => {
    setSelectedTrends((current) =>
      current.includes(trend)
        ? current.filter((item) => item !== trend)
        : [...current, trend]
    );
  };

  const handleSubmit = () => {
    if (selectedTrends.length === 0) return;

    dispatch({ type: "SET_TRENDS", payload: selectedTrends });
    dispatch({
      type: "ADD_MESSAGE",
      payload: {
        sender: "user",
        type: "text",
        text: selectedTrends.join(", ")
      }
    });

    const ageGroup = state.user.ageGroup || "Adults";
    const mood = state.user.mood || "Happy";
    const firstTrend = selectedTrends[0];
    const outfitIdea = trendStyleMap[firstTrend] || "an effortlessly chic outfit with statement pieces";
    const ageStyle = ageStyleMap[ageGroup] || "fresh and stylish";
    const moodStyle = moodStyleMap[mood] || "confident and trendy";

    dispatch({
      type: "ADD_MESSAGE",
      payload: {
        sender: "bot",
        type: "text",
        text: `Thanks, ${state.user.name || "style lover"}! Based on your ${ageGroup.toLowerCase()} age group, ${mood.toLowerCase()} mood, and trend picks, I recommend a ${moodStyle} ${ageStyle} look featuring ${outfitIdea}.`
      }
    });
    dispatch({ type: "SET_STAGE", payload: "DONE" });
  };

  return (
    <div className="genre-picker">
      {TRENDS.map((trend) => (
        <button
          key={trend}
          className={selectedTrends.includes(trend) ? "selected" : ""}
          onClick={() => toggleTrend(trend)}
        >
          {trend}
        </button>
      ))}
      <button onClick={handleSubmit}>Finish</button>
    </div>
  );
}

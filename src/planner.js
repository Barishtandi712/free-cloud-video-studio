
function planScenes(topic, language = "Hindi") {
  if (!topic || !topic.trim()) {
    throw new Error("Video topic is required");
  }

  const sceneTitles = [
    "Powerful Hook",
    "Introduction",
    "Main Story",
    "Deep Explanation",
    "Surprising Fact",
    "Final Conclusion"
  ];

  return sceneTitles.map((title, index) => ({
    id: index + 1,
    title,
    topic,
    duration: 5,
    language,
    visualPrompt: `${title} about ${topic}`,
    narration: "",
    transition: "fade"
  }));
}

module.exports = { planScenes };

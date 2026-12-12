
function createScene({
  id,
  title,
  duration = 5,
  visual,
  narration = "",
  language = "Hindi"
}) {
  return {
    id,
    title,
    duration,
    visual,
    narration,
    language,
    transition: "fade",
    subtitles: true
  };
}

function createProject(topic, scenes) {
  return {
    brand: "BARISH AI VIDEO FACTORY",
    topic,
    format: "9:16",
    resolution: "1080x1920",
    fps: 30,
    scenes
  };
}

module.exports = {
  createScene,
  createProject
};

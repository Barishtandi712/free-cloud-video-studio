
const { createProject, createScene } = require("./scenes");
const { getAudioSettings } = require("./audio");
const { voiceoverConfig } = require("./voiceover");

function buildProject(topic, sceneData) {
  if (!topic || !Array.isArray(sceneData) || sceneData.length === 0) {
    throw new Error("Topic and scenes are required");
  }

  const scenes = sceneData.map((scene, index) =>
    createScene({
      id: index + 1,
      title: scene.title,
      duration: scene.duration || 5,
      visual: scene.visual,
      narration: scene.narration || "",
      language: scene.language || "Hindi"
    })
  );

  return {
    ...createProject(topic, scenes),
    audio: getAudioSettings(),
    voiceover: voiceoverConfig,
    subtitles: true,
    advertisements: false,
    export: {
      format: "mp4",
      resolution: "1080x1920",
      fps: 30
    }
  };
}

module.exports = { buildProject };


const { createProject, createScene } = require("./scenes");
const { getAudioSettings } = require("./audio");
const { voiceoverConfig } = require("./voiceover");

function buildProject(topic, sceneData, options = {}) {
  if (!topic || !Array.isArray(sceneData) || sceneData.length === 0) {
    throw new Error("Topic and scenes are required");
  }

  const scenes = sceneData.map((scene, index) =>
    createScene({
      id: index + 1,
      title: scene.title,
      duration: Number(scene.duration || 5),
      visual: scene.visual ?? scene.visualPrompt,
      narration: scene.narration || "",
      language: scene.language || "Hindi"
    })
  );

  const project = createProject(topic, scenes, options);

  return {
    ...project,
    audio: getAudioSettings(),
    voiceover: voiceoverConfig,
    subtitles: true,
    advertisements: false,
    export: {
      format: "mp4",
      resolution: project.resolution,
      fps: project.fps
    }
  };
}

module.exports = { buildProject };

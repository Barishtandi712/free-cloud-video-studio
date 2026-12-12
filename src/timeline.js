
const timeline = {
  project: "BARISH AI VIDEO FACTORY",
  aspectRatio: "9:16",
  fps: 30,
  width: 1080,
  height: 1920,
  scenes: [],
  audio: {
    hindi: null,
    english: null,
    backgroundMusic: null
  },
  subtitles: true,
  transitions: true,
  exportFormat: "mp4"
};

function addScene(scene) {
  timeline.scenes.push(scene);
}

module.exports = { timeline, addScene };

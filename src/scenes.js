
const DEFAULT_FORMAT = "9:16";
const DEFAULT_FPS = 30;

const FORMATS = {
  "9:16": {
    aspectRatio: "9:16",
    type: "shorts",
    label: "9:16 Shorts",
    width: 1080,
    height: 1920,
    sceneSeconds: 5,
    defaultDuration: 30,
    minDuration: 5,
    maxDuration: 180
  },
  "16:9": {
    aspectRatio: "16:9",
    type: "long",
    label: "16:9 Long Video",
    width: 1920,
    height: 1080,
    sceneSeconds: 15,
    defaultDuration: 300,
    minDuration: 10,
    maxDuration: 3600
  }
};

function getFormat(value = DEFAULT_FORMAT) {
  const text = String(value).trim().toLowerCase();
  let key = null;

  if (text.includes("9:16") || text.startsWith("short")) {
    key = "9:16";
  } else if (text.includes("16:9") || text.startsWith("long") || text.includes("youtube")) {
    key = "16:9";
  }

  if (!key) {
    throw new Error("Unsupported video format: " + value);
  }

  return { ...FORMATS[key] };
}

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

function round3(value) {
  return Math.round(value * 1000) / 1000;
}

function createProject(topic, scenes, options = {}) {
  const format = getFormat(options.format);
  const fps = options.fps === undefined ? DEFAULT_FPS : options.fps;

  if (!Number.isInteger(fps) || fps <= 0) {
    throw new Error("fps must be a positive whole number");
  }

  let cursor = 0;
  const timedScenes = scenes.map(scene => {
    if (typeof scene.duration !== "number" || !Number.isFinite(scene.duration) || scene.duration <= 0) {
      throw new Error("Scene duration must be a positive number of seconds");
    }
    const start = round3(cursor);
    cursor = round3(cursor + scene.duration);
    return { ...scene, start, end: cursor };
  });

  return {
    brand: "BARISH AI VIDEO FACTORY",
    topic,
    format: format.aspectRatio,
    videoType: format.type,
    width: format.width,
    height: format.height,
    resolution: `${format.width}x${format.height}`,
    fps,
    durationSeconds: cursor,
    scenes: timedScenes
  };
}

module.exports = {
  FORMATS,
  getFormat,
  createScene,
  createProject
};

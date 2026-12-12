
const fs = require("fs");
const path = require("path");

const voiceoverConfig = {
  languages: ["Hindi", "English"],
  defaultLanguage: "Hindi",
  supportedFormats: [".mp3", ".wav", ".m4a"],
  voiceStyle: "Documentary"
};

function selectVoiceover(language, audioPath) {
  if (!voiceoverConfig.languages.includes(language)) {
    throw new Error("Unsupported language: " + language);
  }

  const extension = path.extname(audioPath).toLowerCase();

  if (!voiceoverConfig.supportedFormats.includes(extension)) {
    throw new Error("Unsupported audio format");
  }

  if (!fs.existsSync(audioPath)) {
    throw new Error("Voiceover file not found: " + audioPath);
  }

  return {
    language,
    audioPath,
    voiceStyle: voiceoverConfig.voiceStyle,
    status: "ready"
  };
}

module.exports = {
  voiceoverConfig,
  selectVoiceover
};

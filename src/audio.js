
function createAudioConfig() {
  return {
    backgroundMusic: {
      enabled: true,
      volume: 0.15
    },
    soundEffects: {
      enabled: true,
      volume: 0.70
    },
    voiceover: {
      enabled: true,
      volume: 1.0
    },
    outputFormat: "aac",
    sampleRate: 44100,
    advertisements: false
  };
}

function getAudioSettings() {
  return createAudioConfig();
}

module.exports = {
  createAudioConfig,
  getAudioSettings
};

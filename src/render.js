
const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

function renderVideo(input, output) {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(input)) {
      return reject(new Error("Input video not found: " + input));
    }

    const ffmpeg = spawn("ffmpeg", [
      "-y",
      "-i", input,
      "-c:v", "libx264",
      "-preset", "medium",
      "-crf", "23",
      "-pix_fmt", "yuv420p",
      "-c:a", "aac",
      "-movflags", "+faststart",
      output
    ]);

    ffmpeg.on("error", reject);

    ffmpeg.on("close", code => {
      if (code === 0) {
        resolve(output);
      } else {
        reject(new Error("FFmpeg failed: " + code));
      }
    });
  });
}

module.exports = { renderVideo };

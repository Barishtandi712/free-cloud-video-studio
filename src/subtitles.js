
function formatTime(seconds) {
  const ms = Math.round(seconds * 1000);
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const secs = Math.floor((ms % 60000) / 1000);
  const millis = ms % 1000;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")},${String(millis).padStart(3, "0")}`;
}

function createSRT(subtitles) {
  return subtitles.map((item, index) => {
    return `${index + 1}
${formatTime(item.start)} --> ${formatTime(item.end)}
${item.text}
`;
  }).join("\n");
}

module.exports = { createSRT };

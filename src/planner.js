
const { getFormat } = require("./scenes");

const FIRST_TITLE = "Powerful Hook";
const MIDDLE_TITLES = [
  "Introduction",
  "Main Story",
  "Deep Explanation",
  "Surprising Fact"
];
const LAST_TITLE = "Final Conclusion";

function resolveDuration(duration, format) {
  if (duration === undefined || duration === null || duration === "") {
    return format.defaultDuration;
  }

  const seconds = Number(duration);

  if (!Number.isFinite(seconds)) {
    throw new Error("Duration must be a number of seconds");
  }

  if (seconds < format.minDuration || seconds > format.maxDuration) {
    throw new Error(
      `Duration for ${format.label} must be between ${format.minDuration} and ${format.maxDuration} seconds`
    );
  }

  return Math.round(seconds);
}

function buildTitles(count) {
  if (count === 1) {
    return ["Main Story"];
  }

  const titles = [FIRST_TITLE];

  for (let i = 0; i < count - 2; i++) {
    const base = MIDDLE_TITLES[i % MIDDLE_TITLES.length];
    const round = Math.floor(i / MIDDLE_TITLES.length);
    titles.push(round === 0 ? base : `${base} ${round + 1}`);
  }

  titles.push(LAST_TITLE);
  return titles;
}

function splitDuration(total, count) {
  const base = Math.floor(total / count);
  const extra = total % count;
  return Array.from({ length: count }, (_, i) => base + (i < extra ? 1 : 0));
}

function planScenes(topic, language = "Hindi", options = {}) {
  if (!topic || !topic.trim()) {
    throw new Error("Video topic is required");
  }

  const format = getFormat(options.format);
  const totalDuration = resolveDuration(options.duration, format);
  const count = Math.min(
    totalDuration,
    Math.max(1, Math.round(totalDuration / format.sceneSeconds))
  );

  const titles = buildTitles(count);
  const durations = splitDuration(totalDuration, count);

  return titles.map((title, index) => {
    const visualPrompt = `${title} about ${topic}`;

    return {
      id: index + 1,
      title,
      topic,
      duration: durations[index],
      language,
      visualPrompt,
      visual: visualPrompt,
      narration: "",
      transition: "fade"
    };
  });
}

module.exports = { planScenes };

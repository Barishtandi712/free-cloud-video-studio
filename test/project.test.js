const test = require("node:test");
const assert = require("node:assert/strict");
const { planScenes } = require("../src/planner");
const { buildProject } = require("../src/project");

test("planner output flows into buildProject with visuals (old bug)", () => {
  const project = buildProject("Space", planScenes("Space"));
  assert.equal(project.scenes.length, 6);
  assert.ok(project.scenes.every(s => typeof s.visual === "string" && s.visual.length > 0));
  assert.equal(project.scenes[0].visual, "Powerful Hook about Space");
});

test("older scene data that only has visualPrompt still works", () => {
  const project = buildProject("T", [{ title: "A", visualPrompt: "old style" }]);
  assert.equal(project.scenes[0].visual, "old style");
});

test("default project stays 9:16 1080x1920 at 30 fps", () => {
  const p = buildProject("T", planScenes("T"));
  assert.equal(p.format, "9:16");
  assert.equal(p.resolution, "1080x1920");
  assert.equal(p.fps, 30);
  assert.equal(p.durationSeconds, 30);
  assert.deepEqual(p.export, { format: "mp4", resolution: "1080x1920", fps: 30 });
  assert.equal(p.advertisements, false);
  assert.equal(p.subtitles, true);
});

test("Shorts and Long projects get the right size, export and timing", () => {
  const options = { format: "9:16", duration: 45 };
  const shorts = buildProject("T", planScenes("T", "Hindi", options), options);
  assert.equal(shorts.resolution, "1080x1920");
  assert.equal(shorts.export.resolution, "1080x1920");
  assert.equal(shorts.durationSeconds, 45);

  const longOptions = { format: "16:9", duration: 600 };
  const long = buildProject("T", planScenes("T", "English", longOptions), longOptions);
  assert.equal(long.format, "16:9");
  assert.equal(long.resolution, "1920x1080");
  assert.equal(long.export.resolution, "1920x1080");
  assert.equal(long.videoType, "long");
  assert.equal(long.durationSeconds, 600);
  assert.equal(long.scenes.length, 40);
});

test("scene timing is contiguous from 0 to the total duration", () => {
  const options = { format: "9:16", duration: 47 };
  const p = buildProject("T", planScenes("T", "Hindi", options), options);
  assert.equal(p.scenes[0].start, 0);
  p.scenes.forEach((s, i) => {
    assert.equal(s.end - s.start, s.duration);
    if (i > 0) assert.equal(s.start, p.scenes[i - 1].end);
  });
  assert.equal(p.scenes.at(-1).end, 47);
});

test("missing scene duration still defaults to 5 seconds", () => {
  const p = buildProject("T", [{ title: "A", visual: "v" }]);
  assert.equal(p.scenes[0].duration, 5);
  assert.equal(p.durationSeconds, 5);
});

test("buildProject keeps its original validation", () => {
  assert.throws(() => buildProject("", [{ title: "A" }]), /Topic and scenes are required/);
  assert.throws(() => buildProject("T", []), /Topic and scenes are required/);
  assert.throws(() => buildProject("T", "nope"), /Topic and scenes are required/);
  assert.throws(() => buildProject("T", [{ title: "A" }], { format: "4:3" }), /Unsupported video format/);
});

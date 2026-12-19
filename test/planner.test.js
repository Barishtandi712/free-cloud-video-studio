const test = require("node:test");
const assert = require("node:assert/strict");
const { planScenes } = require("../src/planner");

const total = scenes => scenes.reduce((sum, s) => sum + s.duration, 0);

test("default plan is unchanged: 6 scenes x 5s = 30s", () => {
  const scenes = planScenes("Space");
  assert.equal(scenes.length, 6);
  assert.ok(scenes.every(s => s.duration === 5));
  assert.deepEqual(scenes.map(s => s.title), [
    "Powerful Hook", "Introduction", "Main Story",
    "Deep Explanation", "Surprising Fact", "Final Conclusion"
  ]);
});

test("old fields are kept and visual matches visualPrompt", () => {
  const [s] = planScenes("Space", "English");
  assert.equal(s.id, 1);
  assert.equal(s.topic, "Space");
  assert.equal(s.language, "English");
  assert.equal(s.narration, "");
  assert.equal(s.transition, "fade");
  assert.equal(s.visualPrompt, "Powerful Hook about Space");
  assert.equal(s.visual, s.visualPrompt);
});

test("Shorts: scene count follows the duration and always sums exactly", () => {
  assert.equal(planScenes("T", "Hindi", { format: "9:16", duration: 60 }).length, 12);
  for (const d of [5, 7, 29, 30, 47, 59, 61, 180]) {
    const scenes = planScenes("T", "Hindi", { format: "9:16", duration: d });
    assert.equal(total(scenes), d, `duration ${d}`);
    assert.ok(scenes.every(s => Number.isInteger(s.duration) && s.duration >= 1));
  }
});

test("Long video: 16:9 gets longer scenes and exact timing", () => {
  const scenes = planScenes("T", "English", { format: "16:9", duration: 600 });
  assert.equal(scenes.length, 40);
  assert.equal(total(scenes), 600);
  assert.ok(scenes.every(s => s.duration === 15));
  assert.equal(total(planScenes("T", "Hindi", { format: "16:9 YouTube", duration: 605 })), 605);
});

test("format defaults when duration is missing", () => {
  assert.equal(total(planScenes("T", "Hindi", { format: "9:16" })), 30);
  assert.equal(total(planScenes("T", "Hindi", { format: "16:9" })), 300);
});

test("form values arrive as strings and still work", () => {
  const scenes = planScenes("T", "Hindi", { format: "9:16 Shorts", duration: "45" });
  assert.equal(total(scenes), 45);
});

test("Hook is first, Conclusion is last, middle titles stay unique", () => {
  for (const d of [5, 10, 30, 60, 600]) {
    const format = d === 600 ? "16:9" : "9:16";
    const titles = planScenes("T", "Hindi", { format, duration: d }).map(s => s.title);
    if (titles.length > 1) {
      assert.equal(titles[0], "Powerful Hook");
      assert.equal(titles.at(-1), "Final Conclusion");
    }
    assert.equal(new Set(titles).size, titles.length, `duration ${d}`);
  }
});

test("invalid duration is rejected", () => {
  for (const d of [0, -5, "abc", NaN, Infinity]) {
    assert.throws(() => planScenes("T", "Hindi", { duration: d }), /Duration/);
  }
});

test("duration outside the format limits is rejected", () => {
  assert.throws(() => planScenes("T", "Hindi", { format: "9:16", duration: 181 }), /between 5 and 180/);
  assert.throws(() => planScenes("T", "Hindi", { format: "9:16", duration: 4 }), /between 5 and 180/);
  assert.throws(() => planScenes("T", "Hindi", { format: "16:9", duration: 3601 }), /between 10 and 3600/);
});

test("unknown format and empty topic are rejected", () => {
  assert.throws(() => planScenes("T", "Hindi", { format: "4:3" }), /Unsupported video format/);
  assert.throws(() => planScenes(""), /Video topic is required/);
  assert.throws(() => planScenes("   "), /Video topic is required/);
});

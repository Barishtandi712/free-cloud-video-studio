const test = require("node:test");
const assert = require("node:assert/strict");
const { getFormat, createScene, createProject } = require("../src/scenes");

test("getFormat defaults to 9:16 Shorts at 1080x1920", () => {
  const f = getFormat();
  assert.equal(f.aspectRatio, "9:16");
  assert.equal(f.width, 1080);
  assert.equal(f.height, 1920);
});

test("getFormat understands form labels and short names", () => {
  for (const v of ["9:16", "9:16 Shorts", "shorts", " SHORTS "]) {
    assert.equal(getFormat(v).aspectRatio, "9:16", v);
  }
  for (const v of ["16:9", "16:9 YouTube", "long", "Long Video"]) {
    const f = getFormat(v);
    assert.equal(f.aspectRatio, "16:9", v);
    assert.equal(f.width, 1920);
    assert.equal(f.height, 1080);
  }
});

test("getFormat rejects unknown formats", () => {
  for (const v of ["4:3", "", null]) {
    assert.throws(() => getFormat(v), /Unsupported video format/);
  }
});

test("getFormat returns a copy that cannot corrupt the presets", () => {
  getFormat("9:16").width = 1;
  assert.equal(getFormat("9:16").width, 1080);
});

test("createScene keeps its original defaults", () => {
  const s = createScene({ id: 1, title: "A" });
  assert.equal(s.duration, 5);
  assert.equal(s.language, "Hindi");
  assert.equal(s.transition, "fade");
  assert.equal(s.subtitles, true);
});

test("createProject defaults match the old behaviour", () => {
  const p = createProject("T", [{ duration: 5 }]);
  assert.equal(p.format, "9:16");
  assert.equal(p.resolution, "1080x1920");
  assert.equal(p.fps, 30);
});

test("createProject adds contiguous start/end times and total duration", () => {
  const p = createProject("T", [{ duration: 5 }, { duration: 2.5 }, { duration: 10 }], { format: "16:9" });
  assert.deepEqual(p.scenes.map(s => [s.start, s.end]), [[0, 5], [5, 7.5], [7.5, 17.5]]);
  assert.equal(p.durationSeconds, 17.5);
  assert.equal(p.resolution, "1920x1080");
  assert.equal(p.videoType, "long");
});

test("createProject rejects bad fps and bad scene durations", () => {
  assert.throws(() => createProject("T", [{ duration: 5 }], { fps: 0 }), /fps/);
  assert.throws(() => createProject("T", [{ duration: 5 }], { fps: 29.97 }), /fps/);
  assert.throws(() => createProject("T", [{ duration: -1 }]), /duration/i);
  assert.throws(() => createProject("T", [{ duration: NaN }]), /duration/i);
});

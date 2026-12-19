import { getStore } from "@netlify/blobs";
import { randomUUID } from "node:crypto";
const json = (statusCode, data) => ({ statusCode, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }, body: JSON.stringify(data) });
export default async (req) => {
  if (req.httpMethod !== "POST") return json(405, { error: "Method not allowed" });
  try {
    const input = JSON.parse(req.body || "{}");
    const scriptText = typeof input.scriptText === "string" ? input.scriptText.trim() : "";
    const voiceoverBase64 = typeof input.voiceoverBase64 === "string" ? input.voiceoverBase64 : "";
    const filename = String(input.voiceoverFilename || "voiceover.mp3").replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 100);
    const ext = filename.toLowerCase().split(".").pop();
    if (!scriptText) return json(400, { error: "Add your script text first." });
    if (!voiceoverBase64) return json(400, { error: "Add a voiceover file first." });
    if (!["mp3", "wav", "m4a"].includes(ext)) return json(400, { error: "Voiceover must be MP3, WAV, or M4A." });
    if (!["9:16", "16:9"].includes(input.format) || !["Hindi", "English"].includes(input.language)) return json(400, { error: "Choose a valid format and language." });
    const audio = Buffer.from(voiceoverBase64, "base64");
    if (!audio.length || audio.length > 4 * 1024 * 1024) return json(413, { error: "For this first test, keep the voiceover under 4 MB." });
    const id = randomUUID();
    const store = getStore("video-studio-drafts");
    const draft = { projectId: id, format: input.format, language: input.language, status: "draft-awaiting-review", createdAt: new Date().toISOString(), voiceoverFilename: filename, scriptText };
    await store.setJSON(id + "/project.json", draft);
    await store.set(id + "/voiceover." + ext, audio, { metadata: { contentType: ext === "mp3" ? "audio/mpeg" : ext === "wav" ? "audio/wav" : "audio/mp4" } });
    return json(201, { projectId: id, status: draft.status, message: "Draft saved. Video rendering is not connected yet." });
  } catch (error) { return json(400, { error: error?.message || "Could not create draft." }); }
};

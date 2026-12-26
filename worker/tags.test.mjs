import assert from "node:assert/strict";
import worker from "./search.js";

const saved = new Map();
let calls = 0, status = 200, payload = { tags: [{ title: "blue" }, { title: "bird" }, { title: "wildlife" }, { title: "fourth" }] };
let limited = false, offline = false;
const env = {
  UNSPLASH_ACCESS_KEY: "test-only",
  SEARCHES: {
    async get(key, format) { const value = saved.get(key); return value == null ? null : format === "json" ? JSON.parse(value) : value; },
    async put(key, value) { saved.set(key, value); },
  },
  PER_VISITOR: { async limit() { return { success: !limited }; } },
};
const pending = [];
const ctx = { waitUntil(promise) { pending.push(promise); } };
globalThis.fetch = async (url) => {
  calls++;
  assert.equal(url, "https://api.unsplash.com/photos/VCnn8ZT8AX4");
  if (offline) throw new Error("offline");
  return new Response(JSON.stringify(payload), { status, headers: { "x-ratelimit-remaining": "40" } });
};
const request = (id = "VCnn8ZT8AX4", origin = "https://bearhenson.github.io") => worker.fetch(new Request(`https://example.com/tags?${new URLSearchParams({ id })}`, { headers: { origin } }), env, ctx);
let response = await request();
assert.equal(response.status, 200);
assert.deepEqual(await response.json(), { tags: ["blue", "bird", "wildlife"] });
await Promise.all(pending);
assert.equal((await request()).status, 200);
assert.equal(calls, 1);
saved.set("remaining", "0");
assert.equal((await request()).status, 200); // Cached tags spend no allowance.
saved.delete("tags:VCnn8ZT8AX4");
assert.equal((await request()).status, 429);
assert.equal(calls, 1);
assert.equal((await request("../bad")).status, 400);
assert.equal((await request("VCnn8ZT8AX4", "https://other.example")).status, 403);
saved.delete("remaining");
limited = true;
assert.equal((await request()).status, 429);
assert.equal(calls, 1);
limited = false;
offline = true;
assert.equal((await request()).status, 502);
offline = false;
status = 429;
assert.equal((await request()).status, 429);
saved.delete("remaining");
status = 200;
payload = {};
assert.equal((await request()).status, 502);
assert(!saved.has("tags:VCnn8ZT8AX4"));
payload = { tags: [] };
response = await request();
assert.deepEqual(await response.json(), { tags: [] });
const before = calls;
await request();
assert.equal(calls, before);
console.log("Tag endpoint: ordered first three, cached/empty responses, origin/ID validation, budget, throttling and recovery passed");

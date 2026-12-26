import assert from "node:assert/strict";
import { slim, tagTitles } from "./unsplash-photo.mjs";

const photo = {
  id: "VCnn8ZT8AX4", alt_description: "blue bird on brown tree branch",
  description: "A male indigo bunting perched on the feeder.",
  urls: { raw: "https://images.unsplash.com/test" },
  links: { html: "https://unsplash.com/photos/VCnn8ZT8AX4" },
  user: { name: "Photographer", username: "photographer", links: { html: "https://unsplash.com/@photographer" } },
};
assert.equal(slim(photo).about, photo.description);
assert.equal(slim(photo).title, "Blue bird on brown tree branch");
for (const description of [null, "", " \n ", " BLUE BIRD ON BROWN TREE BRANCH "]) {
  assert.equal(slim({ ...photo, description }).about, undefined);
}
assert.equal(slim({ ...photo, alt_description: null }).about, undefined);
assert.equal(slim({ ...photo, plus: true }), null);
assert.equal(slim({ ...photo, description: " <b>Bird</b> " }).about, "<b>Bird</b>");
console.log("Unsplash descriptions: separate, optional, trimmed and deduplicated; premium skipped");
assert.deepEqual(tagTitles([{ title: " blue " }, {}, { title: "bird" }, { title: "wildlife" }, { title: "fourth" }]), ["blue", "bird", "wildlife"]);
assert.deepEqual(tagTitles(null), []);
assert.deepEqual(slim({ ...photo, tags: [{ title: "blue" }] }).tags, ["blue"]);
assert.equal(slim(photo).tags, undefined);

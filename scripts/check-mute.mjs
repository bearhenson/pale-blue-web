import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../site/app.js", import.meta.url), "utf8");
const paths = new Map();
const button = {
  setAttribute(name, value) { this[name] = value; },
  querySelector(name) {
    if (!paths.has(name)) paths.set(name, { toggleAttribute(attribute, value) { this[attribute] = value; } });
    return paths.get(name);
  },
};
const settings = { soundMuted: false, zenSound: "rain", zenVolume: 0.4 };
let gain = 1, saves = 0, starts = 0, controls = 0, wanted = true;
const context = vm.createContext({
  settings, $: () => button,
  saveSettings() { saves++; },
  activateControls() { controls++; },
  startAudio() { starts++; },
  zenSoundWanted: () => wanted,
  audio: { gain: { gain: { setTargetAtTime(value) { gain = value; } } }, ctx: { currentTime: 0 } },
});
// Use the actual handler, icon update and output-gain line without starting a sound engine.
const handler = source.slice(source.indexOf('$("mute").onclick'), source.indexOf('$("fav-export").onclick'));
const gainLine = source.split("\n").find((line) => line.includes("audio.gain.gain.setTargetAtTime"));
vm.runInContext(`function updateZenSound() { ${gainLine} }\n${handler}`, context);
assert.equal(button["aria-label"], "Mute sound");
button.onclick();
assert.equal(settings.soundMuted, true);
assert.equal(gain, 0);
assert.equal(button["aria-label"], "Unmute sound");
assert.equal(paths.get(".sound-on").hidden, true);
assert.equal(paths.get(".sound-off").hidden, false);
button.onclick();
assert.equal(settings.soundMuted, false);
assert.equal(gain, 1);
assert.equal(button["aria-label"], "Mute sound");
assert.equal(paths.get(".sound-on").hidden, false);
assert.equal(paths.get(".sound-off").hidden, true);
assert.equal(settings.zenSound, "rain");
assert.equal(settings.zenVolume, 0.4);
assert.equal(saves, 2);
assert.equal(starts, 1);
assert.equal(controls, 2);
wanted = false;
button.onclick();
button.onclick();
assert.equal(starts, 1); // Unmuting never enables sound during sleep, video or Sound: Off.
console.log("Mute/unmute updates output gain, labels and icons, preserving sound and volume: passed");

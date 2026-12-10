import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createScrollVideo } from './scroll-video.ts';
let nextFrame = 0;
const frames = new Map();
globalThis.requestAnimationFrame = callback => { frames.set(++nextFrame, callback); return nextFrame; };
globalThis.cancelAnimationFrame = id => frames.delete(id);
const render = () => { const pending = [...frames.values()]; frames.clear(); pending.forEach(callback => callback()); };
const target = progress => Math.round(progress * 191) / 24;
class Video extends EventTarget {
  duration = 8; readyState = 4; seeking = false; time = 0; requests = [];
  get currentTime() { return this.time; }
  set currentTime(t) { this.time = t; this.requests.push(t); this.seeking = true; }
  finish() { this.seeking = false; this.dispatchEvent(new Event('seeked')); }
}
test('reverse scroll replaces pending forward seeks with the latest target', () => {
  const video = new Video(); const scrub = createScrollVideo(video, () => true);
  scrub.setProgress(1); render(); scrub.setProgress(.7); scrub.setProgress(.2); render();
  assert.equal(video.requests.length, 1);
  video.finish(); render(); assert.equal(video.requests.length, 2);
  assert.ok(Math.abs(video.currentTime - target(.2)) < .001);
  video.finish(); scrub.setProgress(0); render(); video.finish(); render();
  assert.equal(video.currentTime, 0); scrub.dispose();
});
test('evicted frame with metadata can seek without waiting for loadeddata', () => {
  const video = new Video(); video.time = 7; video.readyState = 1;
  const scrub = createScrollVideo(video, () => true); scrub.setProgress(.1); render();
  assert.equal(video.requests.length, 1); scrub.dispose();
});
test('loading and offscreen requests resume at newest position; disposal stops callbacks', () => {
  const video = new Video(); video.readyState = 0; let active = false;
  const scrub = createScrollVideo(video, () => active);
  scrub.setProgress(1); scrub.setProgress(.3);
  video.readyState = 1; video.dispatchEvent(new Event('loadedmetadata')); render();
  assert.equal(video.requests.length, 0);
  active = true; video.dispatchEvent(new Event('canplay')); render();
  assert.ok(Math.abs(video.currentTime - target(.3)) < .001);
  scrub.setProgress(.9); scrub.dispose(); video.finish();
  assert.equal(video.requests.length, 1);
});

test('coalesces requests and never seeks twice to the same source frame', () => {
  const video = new Video(); const scrub = createScrollVideo(video, () => true);
  scrub.setProgress(.5); scrub.setProgress(.501); render();
  assert.equal(video.requests.length, 1);
  video.finish(); scrub.setProgress(.502); render();
  assert.equal(video.requests.length, 1);
  scrub.setProgress(.8); render();
  scrub.setProgress(.1); video.finish();
  assert.equal(video.requests.length, 2, 'seeked must not synchronously seek again');
  render(); assert.equal(video.requests.length, 3);
  assert.equal(video.currentTime, target(.1)); scrub.dispose();
});
test('reaches exact start and cancels scheduled work on disposal', () => {
  const video = new Video(); video.time = .014;
  const scrub = createScrollVideo(video, () => true);
  scrub.setProgress(0); render(); assert.equal(video.currentTime, 0);
  video.finish(); scrub.setProgress(1); scrub.dispose(); render();
  assert.equal(video.requests.length, 1);
});

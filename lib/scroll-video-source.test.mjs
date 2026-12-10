import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createScrollVideoSource } from './scroll-video-source.ts';

class Video {
  src = ''; preload = 'none'; loads = 0;
  pause() {}
  removeAttribute() { this.src = ''; }
  load() { this.loads++; }
}
const deferred = () => {
  let resolve;
  const promise = new Promise(done => { resolve = done; });
  return { promise, resolve };
};

test('does not expose a partial stream; deduplicates downloads and releases the blob', async t => {
  const body = deferred(); const calls = [];
  t.mock.method(globalThis, 'fetch', async (...args) => { calls.push(args); return { ok: true, blob: () => body.promise }; });
  const create = t.mock.method(URL, 'createObjectURL', () => 'blob:film');
  const revoke = t.mock.method(URL, 'revokeObjectURL', () => {});
  const video = new Video(); const source = createScrollVideoSource(video, () => assert.fail('unexpected failure'));
  const first = source.load('/film.mp4');
  assert.equal(first, source.load('/film.mp4'));
  assert.equal(calls.length, 1);
  assert.equal(video.src, '', 'poster stays visible until all bytes arrive');
  body.resolve(new Blob(['film'], { type: 'video/mp4' }));
  assert.equal(await first, true);
  assert.equal(video.src, 'blob:film'); assert.equal(video.preload, 'auto');
  assert.equal(create.mock.callCount(), 1);
  source.dispose();
  assert.equal(video.src, ''); assert.equal(revoke.mock.callCount(), 1);
  assert.equal(await source.load('/film.mp4'), false);
});

test('reduced motion/reset aborts old downloads, and a late response cannot replace the new source', async t => {
  const oldBody = deferred(); let calls = 0; const signals = [];
  t.mock.method(globalThis, 'fetch', async (_, options) => {
    signals.push(options.signal);
    return { ok: true, blob: () => ++calls === 1 ? oldBody.promise : Promise.resolve(new Blob(['new'])) };
  });
  const create = t.mock.method(URL, 'createObjectURL', () => 'blob:new');
  t.mock.method(URL, 'revokeObjectURL', () => {});
  const video = new Video(); const source = createScrollVideoSource(video, () => assert.fail('abort is not an error'));
  const old = source.load('/film.mp4'); await Promise.resolve();
  source.reset(); assert.equal(signals[0].aborted, true);
  assert.equal(await source.load('/film.mp4'), true);
  oldBody.resolve(new Blob(['old'])); assert.equal(await old, false);
  assert.equal(video.src, 'blob:new'); assert.equal(create.mock.callCount(), 1);
  source.dispose();
});

test('download failure preserves the poster and reports failure once', async t => {
  t.mock.method(globalThis, 'fetch', async () => ({ ok: false, status: 404 }));
  let errors = 0; const video = new Video();
  const source = createScrollVideoSource(video, () => errors++);
  assert.equal(await source.load('/missing.mp4'), false);
  assert.equal(video.src, ''); assert.equal(errors, 1); source.dispose();
});

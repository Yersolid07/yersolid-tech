import assert from 'node:assert/strict';
import { test } from 'node:test';
import { evaluateStudioPose, frameForViewport, STUDIO_SCENE_STOPS } from '../src/data/studioPose.ts';

const hFov = (fov: number, aspect: number) =>
  (2 * Math.atan(Math.tan((fov / 2) * (Math.PI / 180)) * aspect)) / (Math.PI / 180);

test('each stop belongs to its own scene', () => {
  STUDIO_SCENE_STOPS.forEach((stop, i) => assert.equal(evaluateStudioPose(stop).scene, i));
});

test('progress outside the room is clamped', () => {
  assert.equal(evaluateStudioPose(-1).p, 0);
  assert.equal(evaluateStudioPose(4).p, 1);
});

test('phones see the full width of every subject', () => {
  for (const [w, h] of [[360, 640], [390, 844], [768, 1024]]) {
    for (const stop of STUDIO_SCENE_STOPS) {
      const pose = evaluateStudioPose(stop);
      const { fov } = frameForViewport(pose, w, h);
      assert.ok(hFov(fov, w / h) >= pose.portrait.minHFov - 0.01, `${w}x${h} at ${stop}`);
    }
  }
});

test('the picture moves away from the panel', () => {
  const pose = evaluateStudioPose(0);
  const phone = frameForViewport(pose, 390, 844);
  assert.ok(phone.shiftY < 0);
  assert.equal(phone.shiftX, 0);
  const desktop = frameForViewport(pose, 1440, 900);
  assert.ok(desktop.shiftX > 0);
  assert.equal(desktop.shiftY, 0);
  assert.equal(frameForViewport(pose, 1440, 900, 'right').shiftX, -desktop.shiftX);
});

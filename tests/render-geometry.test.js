'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createProceduralLayout, createDrawboxFilters, fitTextSize } = require('../services/render-geometry');

const formats = [[720, 1280], [1280, 720], [720, 720]];

test('procedural drawboxes stay within every supported frame and duration', () => {
  for (const [width, height] of formats) {
    for (const duration of [3, 8, 30]) {
      const layout = createProceduralLayout(width, height, duration);
      for (let frame = 0; frame <= duration * 24; frame++) {
        const time = frame / 24;
        for (const box of layout) {
          const rect = box.at(time);
          assert.ok(rect.x >= 0, `${width}x${height}: x=${rect.x}`);
          assert.ok(rect.y >= 0, `${width}x${height}: y=${rect.y}`);
          assert.ok(rect.w > 0, `${width}x${height}: w=${rect.w}`);
          assert.ok(rect.h > 0, `${width}x${height}: h=${rect.h}`);
          assert.ok(rect.x + rect.w <= width + 1e-9, `${width}x${height}: right=${rect.x + rect.w}`);
          assert.ok(rect.y + rect.h <= height + 1e-9, `${width}x${height}: bottom=${rect.y + rect.h}`);
        }
      }
    }
  }
});

test('FFmpeg progress width is clamped to at least one pixel and at most frame width', () => {
  for (const [width, height] of formats) {
    const progress = createProceduralLayout(width, height, 3)[4];
    for (const time of [0, 1 / 24, 1, 3]) {
      const rect = progress.at(time);
      assert.ok(rect.w >= 1 && rect.w <= width);
    }
    const filters = createDrawboxFilters(width, height, 3, { a: 'a', b: 'b', c: 'c' });
    assert.match(filters[4], /max\(1\\,min\(/);
  }
});

test('text sizing leaves room for the label box inside each video width', () => {
  for (const [width] of formats) {
    for (const text of ['CASA', 'UMA HISTORIA DE AVENTURA', 'A'.repeat(180)]) {
      const size = fitTextSize(text, width, 48);
      assert.ok(size >= 1);
      assert.ok(size * text.length * 1.1 <= width - 48);
    }
  }
});

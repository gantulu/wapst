import test from "node:test";
import assert from "node:assert/strict";
import { isZoomed } from "../../public/src/app/zoom-guard.js";

test("Zoom Guard detects zoom-in from VisualViewport", () => {
  assert.equal(isZoomed({ visualViewportScale: 1.08 }), true);
});

test("Zoom Guard detects zoom-out from VisualViewport", () => {
  assert.equal(isZoomed({ visualViewportScale: 0.92 }), true);
});

test("normal VisualViewport scale is accepted within tolerance", () => {
  assert.equal(isZoomed({ visualViewportScale: 1 }), false);
  assert.equal(isZoomed({ visualViewportScale: 1.01 }), false);
});

test("devicePixelRatio detects browser zoom even when VisualViewport is present", () => {
  assert.equal(isZoomed({ visualViewportScale: 1, baselineDevicePixelRatio: 2, currentDevicePixelRatio: 2.2 }), true);
  assert.equal(isZoomed({ visualViewportScale: 1, baselineDevicePixelRatio: 2, currentDevicePixelRatio: 1.8 }), true);
});

test("devicePixelRatio fallback detects changes when VisualViewport is unavailable", () => {
  assert.equal(isZoomed({ baselineDevicePixelRatio: 2, currentDevicePixelRatio: 2.2 }), true);
  assert.equal(isZoomed({ baselineDevicePixelRatio: 2, currentDevicePixelRatio: 1.8 }), true);
  assert.equal(isZoomed({ baselineDevicePixelRatio: 2, currentDevicePixelRatio: 2.01 }), false);
});

test("missing or invalid zoom measurements fail open", () => {
  assert.equal(isZoomed({}), false);
  assert.equal(isZoomed({ baselineDevicePixelRatio: 0, currentDevicePixelRatio: 2 }), false);
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { canScroll, ownsGesture, shouldBlock } from "../src/scroll-lock.ts";

const box = (o = {}) => ({
  scrollTop: 0, scrollHeight: 100, clientHeight: 100,
  scrollLeft: 0, scrollWidth: 100, clientWidth: 100,
  overflowX: "visible", overflowY: "visible", touchAction: "auto", ...o,
});
const list = (o = {}) => box({ overflowY: "auto", scrollHeight: 500, clientHeight: 200, ...o });
const dialog = box();

test("the backdrop and a popup with nothing to scroll block the gesture", () => {
  assert.equal(shouldBlock([dialog], 0, 40, false), true);
  assert.equal(shouldBlock([box(), box(), dialog], 0, -40, true), true);
});

test("a list that can still scroll that way lets the gesture through", () => {
  assert.equal(shouldBlock([box(), list({ scrollTop: 100 }), dialog], 0, 40, false), false);
  assert.equal(shouldBlock([box(), list({ scrollTop: 100 }), dialog], 0, -40, false), false);
});

test("past the end of a list the gesture is blocked, so it can't move the dashboard", () => {
  assert.equal(shouldBlock([list({ scrollTop: 300 }), dialog], 0, 40, true), true); // at the bottom, going down
  assert.equal(shouldBlock([list({ scrollTop: 0 }), dialog], 0, -40, true), true); // at the top, going up
});

test("a list that doesn't overflow, or hides its overflow, doesn't count", () => {
  assert.equal(canScroll(box({ overflowY: "auto" }), 0, 40), false);
  assert.equal(canScroll(list({ overflowY: "hidden" }), 0, 40), false);
});

test("horizontal gestures follow horizontal scrollers", () => {
  const row = box({ overflowX: "auto", scrollWidth: 400, clientWidth: 200 });
  assert.equal(shouldBlock([row, dialog], 30, 5, true), false);
  assert.equal(shouldBlock([box({ ...row, scrollLeft: 200 }), dialog], 30, 5, true), true);
});

test("on touch, sliders and other elements that handle their own drag are left alone", () => {
  assert.equal(ownsGesture(box({ touchAction: "none" })), true);
  assert.equal(ownsGesture(box({ touchAction: "pan-x" })), true);
  assert.equal(ownsGesture(box({ tag: "input", type: "range" })), true);
  assert.equal(ownsGesture(box({ role: "slider" })), true);
  assert.equal(ownsGesture(box({ touchAction: "manipulation" })), false);
  assert.equal(ownsGesture(box({ touchAction: "pan-y" })), false);
  assert.equal(shouldBlock([box({ touchAction: "none" }), dialog], 0, 40, true), false);
  // a wheel over a slider still can't scroll the page
  assert.equal(shouldBlock([box({ touchAction: "none" }), dialog], 0, 40, false), true);
});

test("no movement, nothing to block", () => {
  assert.equal(shouldBlock([dialog], 0, 0, true), false);
});

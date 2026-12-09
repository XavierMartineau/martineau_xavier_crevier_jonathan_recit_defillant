import test from "node:test";
import assert from "node:assert/strict";
import { initScrollSprites } from "../js/scroll-sprites.js";

function fixture() {
  const previous = { CSS: globalThis.CSS, window: globalThis.window, Image: globalThis.Image };
  const events = {};
  const frames = [];
  const images = [];
  const draws = [];
  const classes = new Set();
  const motion = {
    matches: true,
    addEventListener(name, callback) { events.motion = callback; },
  };
  const section = {
    top: 1000,
    getBoundingClientRect() { return { top: this.top, bottom: this.top + 5000, height: 5000 }; },
  };
  const canvas = {
    width: 10,
    height: 20,
    getContext() {
      return {
        clearRect() {},
        drawImage(...args) { draws.push(args); },
      };
    },
  };
  const container = {
    querySelector() { return canvas; },
    closest() { return section; },
    classList: {
      add(name) { classes.add(name); },
      remove(name) { classes.delete(name); },
    },
  };
  globalThis.CSS = { supports: () => true };
  globalThis.window = {
    innerHeight: 1000,
    matchMedia: () => motion,
    addEventListener(name, callback) { events[name] = callback; },
    requestAnimationFrame(callback) { frames.push(callback); },
  };
  globalThis.Image = class {
    constructor() { images.push(this); }
    set src(value) { this.path = value; }
  };
  const options = {
    timeline: "--test",
    rangeSupport: "test",
    label: "test",
    columns: 2,
    framesPerSheet: 4,
    stages: [
      { start: 0, rotationStart: 0.1, rotationEnd: 0.2 },
      { start: 0.5, rotationStart: 0.5, rotationEnd: 0.6 },
    ],
    sheetPath: (index) => `sheet-${index}`,
  };
  initScrollSprites(container, options);
  return {
    events, frames, images, draws, classes, motion, section,
    flush() { while (frames.length) frames.shift()(); },
    scroll(progress) {
      section.top = -progress * 4000;
      events.scroll();
      this.flush();
    },
    restore() { Object.assign(globalThis, previous); },
  };
}

test("charge la planche visible et dessine la pose correspondant au défilement", () => {
  const f = fixture();
  try {
    f.flush();
    assert.equal(f.images.length, 0);
    f.scroll(0.15);
    assert.equal(f.images[0].path, "sheet-0");
    f.images[0].onload();
    assert.deepEqual(f.draws[0].slice(1, 5), [10, 0, 10, 20]);
    f.scroll(0.2);
    assert.deepEqual(f.draws[1].slice(1, 5), [10, 20, 10, 20]);
    f.scroll(0.5);
    assert.equal(f.images[1].path, "sheet-1");
    f.images[1].onload();
    assert.deepEqual(f.draws[2].slice(1, 5), [0, 0, 10, 20]);
  } finally {
    f.restore();
  }
});

test("ignore les chargements dépassés et rétablit la pose fixe en mouvement réduit", () => {
  const f = fixture();
  try {
    f.flush();
    f.scroll(0.1);
    f.scroll(0.5);
    f.images[0].onload();
    assert.equal(f.draws.length, 0);
    f.images[1].onload();
    assert.equal(f.draws[0][0], f.images[1]);
    assert.equal(f.classes.has("canvas-active"), true);
    f.motion.matches = false;
    f.events.motion();
    f.flush();
    assert.equal(f.classes.has("canvas-active"), false);
    f.motion.matches = true;
    f.events.motion();
    f.flush();
    assert.equal(f.classes.has("canvas-active"), true);
  } finally {
    f.restore();
  }
});

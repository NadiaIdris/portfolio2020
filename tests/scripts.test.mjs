import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { bundleJs } from "../build.mjs";

let cachedBundle = null;
async function getBundle() {
  if (!cachedBundle) cachedBundle = await bundleJs();
  return cachedBundle;
}

class FakeClassList {
  constructor(el) {
    this.el = el;
    this.set = new Set();
  }
  add(...names) {
    for (const n of names) this.set.add(n);
  }
  remove(...names) {
    for (const n of names) this.set.delete(n);
  }
  contains(name) {
    return this.set.has(name);
  }
}

class FakeElement extends EventTarget {
  constructor(tagName = "div", ownerDocument = null) {
    super();
    this.tagName = tagName.toUpperCase();
    this.ownerDocument = ownerDocument;
    this.attributes = new Map();
    this.dataset = {};
    this.classList = new FakeClassList(this);
    this.children = [];
    this.parentElement = null;
    this.textContent = "";
    this.hidden = false;
    this.inert = false;
    this.open = false;
    this.paused = false;
    this.focused = false;
    this.focusVisible = false;
    this.popoverOpen = false;
    this.display = "block";
    this.rect = { top: 200, bottom: 500, width: 300, height: 300 };
    this.scrollCalls = [];
    this.scrollIntoViewCalls = [];
    this.playCount = 0;
    this.pauseCount = 0;
  }

  get firstElementChild() {
    return this.children[0] || null;
  }
  get lastElementChild() {
    return this.children[this.children.length - 1] || null;
  }
  get id() {
    return this.attributes.get("id") || "";
  }
  set id(val) {
    this.attributes.set("id", String(val));
  }

  append(...nodes) {
    for (const node of nodes) {
      node.parentElement = this;
      node.ownerDocument = this.ownerDocument;
      this.children.push(node);
    }
  }
  replaceChildren(...nodes) {
    for (const c of this.children) c.parentElement = null;
    this.children = [];
    this.append(...nodes);
  }
  setAttribute(name, value) {
    this.attributes.set(name, String(value));
    if (name === "class") {
      this.classList = new FakeClassList(this);
      for (const cls of String(value).split(/\s+/).filter(Boolean)) this.classList.add(cls);
    }
  }
  getAttribute(name) {
    return this.attributes.has(name) ? this.attributes.get(name) : null;
  }
  hasAttribute(name) {
    return this.attributes.has(name);
  }
  removeAttribute(name) {
    this.attributes.delete(name);
  }
  toggleAttribute(name, force) {
    const present = force !== undefined ? Boolean(force) : !this.hasAttribute(name);
    if (present) this.setAttribute(name, "");
    else this.removeAttribute(name);
    return present;
  }
  contains(node) {
    let cur = node;
    while (cur) {
      if (cur === this) return true;
      cur = cur.parentElement;
    }
    return false;
  }
  matches(selector) {
    return selector.split(",").some((part) => this._matchesSingle(part.trim()));
  }
  _matchesSingle(sel) {
    if (sel === ":popover-open") return this.popoverOpen;
    if (sel === ":focus-visible") return this.focusVisible;
    if (sel.startsWith(".")) return this.classList.contains(sel.slice(1));
    if (sel.startsWith("[")) {
      const m = sel.match(/^\[([^=\]]+)(?:="([^"]*)")?\]$/);
      if (!m) return false;
      const [, attr, val] = m;
      if (attr.startsWith("data-")) {
        const key = attr.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
        const actual = this.dataset[key] ?? this.getAttribute(attr);
        return val === undefined ? actual !== undefined && actual !== null : actual === val;
      }
      return val === undefined ? this.hasAttribute(attr) : this.getAttribute(attr) === val;
    }
    const tagAttr = sel.match(/^([a-z]+)\[([^\]]+)\]$/i);
    if (tagAttr) {
      return this.tagName === tagAttr[1].toUpperCase() && this._matchesSingle(`[${tagAttr[2]}]`);
    }
    return this.tagName === sel.toUpperCase();
  }
  closest(selector) {
    let cur = this;
    while (cur) {
      if (cur.matches(selector)) return cur;
      cur = cur.parentElement;
    }
    return null;
  }
  querySelectorAll(selector) {
    const out = [];
    const visit = (node) => {
      for (const child of node.children) {
        if (child.matches(selector)) out.push(child);
        visit(child);
      }
    };
    visit(this);
    return out;
  }
  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }
  focus() {
    this.focused = true;
    if (this.ownerDocument) this.ownerDocument.activeElement = this;
  }
  getBoundingClientRect() {
    return this.rect;
  }
  scrollBy(opts) {
    this.scrollCalls.push(opts);
  }
  scrollIntoView(opts) {
    this.scrollIntoViewCalls.push(opts);
  }
  showModal() {
    this.open = true;
  }
  close() {
    if (!this.open) return;
    this.open = false;
    this.dispatchEvent(new Event("close"));
  }
  showPopover() {
    this.popoverOpen = true;
    const ev = new Event("toggle");
    ev.newState = "open";
    this.dispatchEvent(ev);
  }
  hidePopover() {
    this.popoverOpen = false;
    const ev = new Event("toggle");
    ev.newState = "closed";
    this.dispatchEvent(ev);
  }
  play() {
    this.paused = false;
    this.playCount++;
    return Promise.resolve();
  }
  pause() {
    this.paused = true;
    this.pauseCount++;
  }
  dispatchEvent(event) {
    if (!event.target) {
      Object.defineProperty(event, "target", { value: this, configurable: true });
    }
    const res = super.dispatchEvent(event);
    if (!event.bubbles) return res;
    const nextTarget = this.parentElement || (this !== this.ownerDocument ? this.ownerDocument : null);
    nextTarget?.dispatchEvent(event);
    return res;
  }
}

class FakeDocument extends EventTarget {
  constructor() {
    super();
    this.documentElement = new FakeElement("html", this);
    this.body = new FakeElement("body", this);
    this.documentElement.append(this.body);
    this.activeElement = this.body;
  }
  createElement(tag) {
    return new FakeElement(tag, this);
  }
  querySelectorAll(sel) {
    return this.documentElement.querySelectorAll(sel);
  }
  querySelector(sel) {
    return this.documentElement.querySelector(sel);
  }
  getElementById(id) {
    const all = this.querySelectorAll("*");
    return this._findById(this.documentElement, id);
  }
  _findById(node, id) {
    if (node.id === id) return node;
    for (const c of node.children) {
      const hit = this._findById(c, id);
      if (hit) return hit;
    }
    return null;
  }
}

async function createRuntime({ reducedMotion = false, darkMode = false, setupDom } = {}) {
  const doc = new FakeDocument();
  const storage = new Map();
  const registry = new Map();
  const observers = [];
  const rafQueue = [];

  const mediaQueries = {
    "(prefers-reduced-motion: reduce)": Object.assign(new EventTarget(), { matches: reducedMotion }),
    "(prefers-color-scheme: dark)": Object.assign(new EventTarget(), { matches: darkMode }),
  };

  class FakeIntersectionObserver {
    constructor(cb) {
      this.cb = cb;
      this.observed = [];
      observers.push(this);
    }
    observe(el) {
      this.observed.push(el);
    }
    disconnect() {
      this.disconnected = true;
    }
    trigger(entries) {
      this.cb(entries);
    }
  }

  if (setupDom) setupDom(doc);

  const sandbox = {
    document: doc,
    window: null,
    HTMLElement: FakeElement,
    Event,
    CustomEvent,
    AbortController,
    IntersectionObserver: FakeIntersectionObserver,
    CSS: { escape: (s) => s },
    innerHeight: 800,
    matchMedia: (q) => mediaQueries[q] || Object.assign(new EventTarget(), { matches: false }),
    getComputedStyle: (el) => ({ display: el.display || "block", columnGap: "25px" }),
    localStorage: {
      getItem: (k) => storage.get(k) ?? null,
      setItem: (k, v) => storage.set(k, String(v)),
    },
    navigator: { clipboard: { writeText: async () => {} } },
    location: { href: "" },
    requestAnimationFrame: (fn) => rafQueue.push(fn),
    setTimeout,
    clearTimeout,
    customElements: {
      define: (name, Cls) => registry.set(name, Cls),
    },
  };
  sandbox.window = sandbox;

  const code = await getBundle();
  vm.runInNewContext(code, sandbox, { filename: "docs/assets/scripts/main.js" });

  function upgrade(el, tagName) {
    const Cls = registry.get(tagName);
    Object.setPrototypeOf(el, Cls.prototype);
    el.connectedCallback();
    return el;
  }

  return {
    doc,
    storage,
    registry,
    observers,
    mediaQueries,
    upgrade,
    flushRaf: () => {
      while (rafQueue.length) rafQueue.shift()();
    },
  };
}

test("ThemeToggle toggles theme, persists, dispatches themechange, and cleans up on disconnect", async () => {
  const { doc, storage, upgrade } = await createRuntime({
    setupDom: (d) => {
      const logoLink = d.createElement("a");
      logoLink.setAttribute("class", "logo-link");
      const svgDark = d.createElement("svg");
      svgDark.display = "block";
      const dot = d.createElement("circle");
      dot.setAttribute("class", "logo-dot logo-dark-dot");
      svgDark.append(dot);
      logoLink.append(svgDark);
      d.body.append(logoLink);
      d.documentElement.dataset.logoIntro = "1";
    },
  });

  const toggle = doc.createElement("theme-toggle");
  const btn = doc.createElement("button");
  toggle.append(btn);
  doc.body.append(toggle);
  upgrade(toggle, "theme-toggle");

  let receivedCount = 0;
  let received = null;
  doc.addEventListener("themechange", (e) => {
    receivedCount++;
    received = e.detail.theme;
  });

  // Calling connectedCallback twice must abort prior listeners (no duplicate handlers)
  toggle.connectedCallback();
  btn.dispatchEvent(new Event("click"));
  assert.equal(receivedCount, 1);
  assert.equal(doc.documentElement.dataset.theme, "dark");
  assert.equal(storage.get("theme"), "dark");
  assert.equal(btn.getAttribute("aria-checked"), "true");
  assert.equal(received, "dark");
  assert.equal(doc.documentElement.dataset.logoIntro, undefined);
  assert.equal(doc.querySelector(".logo-dot").classList.contains("is-bouncing"), true);

  toggle.disconnectedCallback();
  btn.dispatchEvent(new Event("click"));
  assert.equal(doc.documentElement.dataset.theme, "dark", "Disconnected toggle must not respond to clicks");
});

test("Popover dropdown syncs aria-expanded, closes on Tab-out, and ignores null relatedTarget clicks", async () => {
  const { doc } = await createRuntime({
    setupDom: (d) => {
      const wrapper = d.createElement("div");
      wrapper.setAttribute("class", "nav-dropdown-wrapper");
      const trigger = d.createElement("button");
      trigger.setAttribute("popovertarget", "code-dropdown");
      trigger.setAttribute("aria-expanded", "false");
      const popover = d.createElement("div");
      popover.id = "code-dropdown";
      const insideLink = d.createElement("a");
      popover.append(insideLink);
      wrapper.append(trigger, popover);

      const outsideBtn = d.createElement("button");
      outsideBtn.id = "outside";
      d.body.append(wrapper, outsideBtn);
    },
  });

  const wrapper = doc.querySelector(".nav-dropdown-wrapper");
  const trigger = wrapper.querySelector("[popovertarget]");
  const popover = doc.getElementById("code-dropdown");
  const outside = doc.getElementById("outside");

  popover.showPopover();
  assert.equal(trigger.getAttribute("aria-expanded"), "true");

  // Safari mouse click inside popover produces relatedTarget = null: must NOT prematurely close
  const nullFocusOut = new Event("focusout");
  nullFocusOut.relatedTarget = null;
  wrapper.dispatchEvent(nullFocusOut);
  assert.equal(popover.popoverOpen, true);

  // Keyboard Tab moving focus outside wrapper MUST close popover and update aria-expanded
  const tabOut = new Event("focusout");
  tabOut.relatedTarget = outside;
  wrapper.dispatchEvent(tabOut);
  assert.equal(popover.popoverOpen, false);
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
});

test("ImageLightbox updates aria-live after opening, respects reduced-motion video, and restores focus on close", async () => {
  const { doc, upgrade } = await createRuntime({ reducedMotion: true });

  const lb = doc.createElement("image-lightbox");
  const dialog = doc.createElement("dialog");
  const stage = doc.createElement("div");
  stage.setAttribute("data-lightbox-stage", "");
  const status = doc.createElement("p");
  status.setAttribute("data-lightbox-status", "");
  const prevBtn = doc.createElement("button");
  prevBtn.setAttribute("data-lightbox-prev", "");
  const nextBtn = doc.createElement("button");
  nextBtn.setAttribute("data-lightbox-next", "");
  dialog.append(prevBtn, stage, status, nextBtn);
  lb.append(dialog);

  const btn1 = doc.createElement("button");
  btn1.setAttribute("class", "gallery-slide-btn");
  const img1 = doc.createElement("img");
  img1.setAttribute("alt", "Screen one");
  img1.dataset.lightboxSrc = "/a.webp";
  img1.dataset.lightboxGroup = "g1";
  btn1.append(img1);

  const btn2 = doc.createElement("button");
  btn2.setAttribute("class", "gallery-slide-btn");
  const vid2 = doc.createElement("video");
  vid2.dataset.lightboxSrc = "/b.mp4";
  vid2.dataset.lightboxType = "video";
  vid2.dataset.lightboxAlt = "Demo clip";
  vid2.dataset.lightboxGroup = "g1";
  btn2.append(vid2);

  doc.body.append(btn1, btn2, lb);
  upgrade(lb, "image-lightbox");

  let dialogWasOpenWhenStatusSet = false;
  const origShowModal = dialog.showModal.bind(dialog);
  dialog.showModal = () => {
    origShowModal();
    dialogWasOpenWhenStatusSet = status.textContent === "";
  };

  lb.openFor(img1);
  assert.equal(dialog.open, true);
  assert.equal(dialogWasOpenWhenStatusSet, true, "dialog.showModal() should run before updating aria-live status");
  assert.equal(status.textContent, "Item 1 of 2: Screen one");

  nextBtn.dispatchEvent(new Event("click"));
  assert.equal(status.textContent, "Item 2 of 2: Demo clip");
  assert.equal(stage.firstElementChild.autoplay, false, "lightbox video must not autoplay under prefers-reduced-motion");

  dialog.close();
  assert.equal(status.textContent, "");
  assert.equal(doc.activeElement, btn1, "Closing lightbox must restore focus to opener button");
});

test("ScrollCarousel hands off focus before hiding edge arrow and honors reduced motion", async () => {
  const { doc, observers, upgrade } = await createRuntime({ reducedMotion: true });

  const carousel = doc.createElement("scroll-carousel");
  const prevBtn = doc.createElement("button");
  prevBtn.setAttribute("data-carousel-prev", "");
  const nextBtn = doc.createElement("button");
  nextBtn.setAttribute("data-carousel-next", "");
  const track = doc.createElement("div");
  track.setAttribute("data-carousel-track", "");
  const card1 = doc.createElement("a");
  const card2 = doc.createElement("a");
  track.append(card1, card2);
  carousel.append(prevBtn, track, nextBtn);
  doc.body.append(carousel);
  upgrade(carousel, "scroll-carousel");

  nextBtn.focus();
  observers[0].trigger([{ target: card2, intersectionRatio: 1 }]);
  assert.equal(nextBtn.hidden, true);
  assert.equal(doc.activeElement, prevBtn, "Focus should move from hidden edge arrow to visible opposite arrow");

  carousel.slide(-1);
  assert.equal(track.scrollCalls[0].behavior, "auto");
});

test("Autoplay video Pause/Play toggle uses userPaused state even when video is paused offscreen", async () => {
  const { doc, observers } = await createRuntime({
    setupDom: (d) => {
      const frame = d.createElement("div");
      frame.setAttribute("class", "video-frame");
      const zoomBtn = d.createElement("button");
      zoomBtn.setAttribute("class", "media-zoom-btn");
      const video = d.createElement("video");
      video.setAttribute("autoplay", "");
      video.setAttribute("aria-label", "Planner demo");
      video.paused = true; // e.g. offscreen before intersecting
      zoomBtn.append(video);
      const toggleBtn = d.createElement("button");
      toggleBtn.setAttribute("data-video-toggle", "");
      toggleBtn.setAttribute("aria-pressed", "false");
      toggleBtn.textContent = "Pause";
      frame.append(zoomBtn, toggleBtn);
      d.body.append(frame);
    },
  });

  const video = doc.querySelector("video");
  const toggleBtn = doc.querySelector("[data-video-toggle]");

  // Scrolling an offscreen-paused (non-user-paused) video into view MUST play it
  observers[0].trigger([{ isIntersecting: true, target: video }]);
  assert.equal(video.playCount, 1);

  // Simulate scrolling offscreen again (video.paused becomes true, userPaused stays unset)
  observers[0].trigger([{ isIntersecting: false, target: video }]);
  assert.equal(video.paused, true);

  // Clicking "Pause" when video happens to be offscreen-paused MUST set userPaused, not play it
  toggleBtn.dispatchEvent(new Event("click"));
  assert.equal(video.dataset.userPaused, "1");
  assert.equal(toggleBtn.textContent, "Play");
  assert.equal(toggleBtn.getAttribute("aria-pressed"), "true");

  // Scrolling video into view must NOT auto-resume a user-paused video
  const playsBefore = video.playCount;
  observers[0].trigger([{ isIntersecting: true, target: video }]);
  assert.equal(video.playCount, playsBefore);

  // Clicking "Play" clears userPaused and plays
  toggleBtn.dispatchEvent(new Event("click"));
  assert.equal(video.dataset.userPaused, undefined);
  assert.equal(video.playCount, playsBefore + 1);
  assert.equal(toggleBtn.textContent, "Pause");
  assert.equal(toggleBtn.getAttribute("aria-pressed"), "false");
});

test("Keyboard focusin scrolls clipped video frame into full view, but skips mouse focus", async () => {
  const { doc, flushRaf } = await createRuntime({
    setupDom: (d) => {
      const frame = d.createElement("div");
      frame.setAttribute("class", "video-frame");
      frame.rect = { top: 600, bottom: 950, width: 600, height: 350 };
      const zoomBtn = d.createElement("button");
      zoomBtn.setAttribute("class", "media-zoom-btn");
      frame.append(zoomBtn);
      d.body.append(frame);
    },
  });

  const frame = doc.querySelector(".video-frame");
  const zoomBtn = doc.querySelector(".media-zoom-btn");

  // Mouse focus (focusVisible = false): must NOT scroll
  zoomBtn.focus();
  zoomBtn.focusVisible = false;
  zoomBtn.dispatchEvent(new Event("focusin", { bubbles: true }));
  flushRaf();
  assert.equal(frame.scrollIntoViewCalls.length, 0);

  // Keyboard focus (focusVisible = true): MUST scroll entire frame to center
  zoomBtn.focusVisible = true;
  zoomBtn.dispatchEvent(new Event("focusin", { bubbles: true }));
  flushRaf();
  assert.deepEqual({ ...frame.scrollIntoViewCalls[0] }, { block: "center", behavior: "smooth" });

  // Tall frame exceeding viewport height scrolls to start instead of middle
  frame.rect = { top: 20, bottom: 1400, width: 600, height: 1380 };
  zoomBtn.dispatchEvent(new Event("focusin", { bubbles: true }));
  flushRaf();
  assert.deepEqual({ ...frame.scrollIntoViewCalls[1] }, { block: "start", behavior: "smooth" });
});

test("YoutubeFacade embeds youtube-nocookie iframe and moves focus to it", async () => {
  const { doc, upgrade } = await createRuntime();
  const facade = doc.createElement("youtube-facade");
  facade.dataset.videoId = "abc123";
  facade.dataset.title = "Demo video";
  const link = doc.createElement("a");
  facade.append(link);
  doc.body.append(facade);
  upgrade(facade, "youtube-facade");

  link.dispatchEvent(new Event("click"));
  const iframe = facade.firstElementChild;
  assert.equal(iframe.tagName, "IFRAME");
  assert.match(iframe.src, /^https:\/\/www\.youtube-nocookie\.com\/embed\/abc123/);
  assert.equal(doc.activeElement, iframe);
});

test("ContactPill toggles inert, aria-expanded, and transfers focus between collapse and expand", async () => {
  const { doc, upgrade } = await createRuntime();
  const pill = doc.createElement("contact-pill");
  const content = doc.createElement("div");
  content.setAttribute("data-pill-content", "");
  const collapseBtn = doc.createElement("button");
  collapseBtn.setAttribute("data-pill-collapse", "");
  const expandBtn = doc.createElement("button");
  expandBtn.setAttribute("data-pill-expand", "");
  expandBtn.inert = true;
  content.append(collapseBtn);
  pill.append(content, expandBtn);
  doc.body.append(pill);
  upgrade(pill, "contact-pill");

  collapseBtn.dispatchEvent(new Event("click"));
  assert.equal(content.inert, true);
  assert.equal(expandBtn.inert, false);
  assert.equal(expandBtn.getAttribute("aria-expanded"), "false");
  assert.equal(doc.activeElement, expandBtn);

  expandBtn.dispatchEvent(new Event("click"));
  assert.equal(content.inert, false);
  assert.equal(expandBtn.inert, true);
  assert.equal(expandBtn.getAttribute("aria-expanded"), "true");
  assert.equal(doc.activeElement, collapseBtn);
});

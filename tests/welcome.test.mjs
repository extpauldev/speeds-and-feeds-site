import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../docs/welcome/welcome.js", import.meta.url), "utf8");
const key = "speeds-and-feeds:extension", store = "a".repeat(32), developer = "b".repeat(32);
function page({ hash = `#extension=${store}`, cached, tab, api = true, reply } = {}) {
  let now = 0, serial = 0;
  const timers = new Map(), events = {}, calls = [], writes = [], states = [];
  const document = { hidden: false, documentElement: { dataset: {} },
    addEventListener: (name, fn) => { events[name] = fn; } };
  const location = { hash, pathname: "/welcome/", search: "?hello=1" };
  const history = { state: tab ? { [key]: tab } : {}, replaceState(state, title, url) {
    this.state = state; states.push({ state, url });
    if (url !== undefined) location.hash = "";
  } };
  const runtime = { sendMessage(id, message, callback) {
    calls.push({ id, message, callback }); if (reply) reply(callback, now);
  } };
  runInNewContext(source, { document, location, history,
    localStorage: { getItem: () => cached, setItem: (k, v) => writes.push([k, v]) },
    window: { addEventListener: (name, fn) => { events[name] = fn; } },
    chrome: api ? { runtime } : undefined, Date: { now: () => now },
    setTimeout: (fn, delay) => { timers.set(++serial, { fn, at: now + delay }); return serial; },
    clearTimeout: id => timers.delete(id) });
  return { calls, writes, states, location, document, events,
    get pin() { return document.documentElement.dataset.pin; },
    tick(ms) { const end = now + ms;
      for (;;) {
        const next = [...timers].filter(([, t]) => t.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
        if (!next) break;
        now = next[1].at; timers.delete(next[0]); next[1].fn();
      }
      now = end;
    } };
}

test("late automatic pinning never displays unpinned instructions", () => {
  const p = page({ reply: (cb, time) => cb({ isOnToolbar: time >= 1000 }) });
  assert.equal(p.pin, undefined); p.tick(999); assert.equal(p.pin, undefined);
  p.tick(1); assert.equal(p.pin, "pinned");
});
test("missing messaging API immediately resolves to unknown", () => {
  const p = page({ api: false }); assert.equal(p.pin, "unknown");
  p.tick(10000); assert.equal(p.calls.length, 0);
});
test("opening edition wins over other installed pairing; only success is cached", () => {
  const p = page({ hash: `#extension=${developer}`, cached: store, tab: store });
  assert.equal(p.location.hash, ""); assert.equal(p.states[0].url, "/welcome/?hello=1");
  assert.equal(p.calls[0].id, developer);
  assert.equal(p.calls[0].message, "speeds-and-feeds:toolbar:v1");
  assert.equal(p.writes.length, 0); p.calls[0].callback({ isOnToolbar: true });
  assert.deepEqual(p.writes, [[key, developer]]);
  assert.equal(p.states.at(-1).state[key], developer);
  assert.equal(p.pin, "pinned");
});
test("failed and stale replies cannot pair or change toolbar state", () => {
  const p = page(); p.tick(1500); assert.equal(p.pin, "unknown");
  p.calls[0].callback({ isOnToolbar: true });
  assert.equal(p.pin, "unknown"); assert.deepEqual(p.writes, []);
  const invalid = page({ hash: "#extension=invalid" });
  assert.equal(invalid.location.hash, ""); assert.equal(invalid.calls.length, 0);
});
test("visibility and focus refresh live state without persisting pin state", () => {
  let pinned = true;
  const p = page({ reply: cb => cb({ isOnToolbar: pinned }) });
  p.document.hidden = true; p.events.visibilitychange(); p.tick(4000);
  assert.equal(p.calls.length, 1);
  pinned = false; p.document.hidden = false; p.events.visibilitychange();
  assert.equal(p.pin, "unpinned");
  pinned = true; p.events.focus(); assert.equal(p.pin, "pinned");
  assert.deepEqual(p.writes, [[key, store]]);
  assert.ok(p.states.every(({ state }) => Object.keys(state).every(k => k === key)));
});

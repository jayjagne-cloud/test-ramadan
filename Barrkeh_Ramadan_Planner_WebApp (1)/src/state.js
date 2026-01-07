import { idbGet, idbSet } from "./storage/idb.js";
import { defaultState, STORAGE_KEY } from "./storage/model.js";

let _state = null;
let _listeners = new Set();
let _saveTimer = null;

export async function loadState() {
  const saved = await idbGet(STORAGE_KEY);
  _state = saved && typeof saved === "object" ? migrate(saved) : defaultState();
  notify();
  return _state;
}

function migrate(s) {
  // placeholder for future migrations
  return s;
}

export function getState() {
  return _state;
}

export function subscribe(fn) {
  _listeners.add(fn);
  return () => _listeners.delete(fn);
}

function notify() {
  for (const fn of _listeners) {
    try { fn(_state); } catch(e) {}
  }
}

export function patch(mutator, opts={silent:false}) {
  if (!_state) _state = defaultState();
  mutator(_state);
  if (!opts.silent) notify();
  scheduleSave();
}

export async function saveNow() {
  if (!_state) return;
  await idbSet(STORAGE_KEY, _state);
}

function scheduleSave() {
  clearTimeout(_saveTimer);
  _saveTimer = setTimeout(() => idbSet(STORAGE_KEY, _state), 450);
}

/**
 * @everystate/solid
 *
 * Solid adapter for EveryState. Bridges the reactive store to Solid's
 * fine-grained signal-based reactivity system. ~30 lines, zero dependencies
 * beyond Solid and @everystate/core.
 *
 * Copyright (c) 2026 Ajdin Imsirovic. MIT License.
 */

import { createSignal, onCleanup } from 'solid-js';

/**
 * usePath: subscribe to a dot-path in the store.
 * Returns a read-only Solid accessor that updates when the store value changes.
 * Only computations reading this accessor re-run - fine-grained by default.
 *
 * @param {object} store - An EveryState store instance
 * @param {string} path - Dot-separated state path (e.g. 'state.tasks')
 * @returns {() => T} A read-only Solid accessor with the current value
 */
export function usePath(store, path) {
  const [value, setValue] = createSignal(store.get(path));
  const unsub = store.subscribe(path, (val) => setValue(() => val));
  onCleanup(unsub);
  return value;
}

/**
 * useIntent: returns a stable function that publishes a value to a path.
 * Components call this to express intent without knowing who's listening.
 *
 * @param {object} store - An EveryState store instance
 * @param {string} path - Dot-separated intent path (e.g. 'intent.addTask')
 * @returns {(value: any) => any} A setter function
 */
export function useIntent(store, path) {
  return (value) => store.set(path, value);
}

/**
 * useWildcard: subscribe to a wildcard path (e.g. 'state.tasks.*').
 * Returns a read-only accessor that updates when any child of that path changes.
 *
 * @param {object} store - An EveryState store instance
 * @param {string} wildcardPath - e.g. 'state.tasks.*' or 'state.*'
 * @returns {() => T} A read-only Solid accessor with the parent object
 */
export function useWildcard(store, wildcardPath) {
  const parentPath = wildcardPath.endsWith('.*')
    ? wildcardPath.slice(0, -2)
    : wildcardPath;

  const [value, setValue] = createSignal(store.get(parentPath));
  const unsub = store.subscribe(wildcardPath, () => setValue(() => store.get(parentPath)));
  onCleanup(unsub);
  return value;
}

/**
 * useAsync: subscribe to an async operation's lifecycle at a path.
 * Returns accessors for data, status, error, plus execute and cancel functions.
 *
 * @param {object} store - An EveryState store instance
 * @param {string} path - Base path for the async operation
 * @returns {{ data: () => T, status: () => string, error: () => any, execute: Function, cancel: Function }}
 */
export function useAsync(store, path) {
  const data = usePath(store, `${path}.data`);
  const status = usePath(store, `${path}.status`);
  const error = usePath(store, `${path}.error`);

  const execute = (fetcher) => store.setAsync(path, fetcher);
  const cancel = () => store.cancel(path);

  return { data, status, error, execute, cancel };
}

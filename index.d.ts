/**
 * @everystate/solid
 *
 * Solid adapter for EveryState. Bridges the reactive store to Solid's
 * fine-grained signal-based reactivity system.
 */

import { Accessor } from 'solid-js';
import { EveryStateStore } from '@everystate/core';

/**
 * Subscribe to a dot-path in the store.
 * Returns a read-only Solid accessor that updates when the store value changes.
 * Only computations reading this accessor re-run - fine-grained by default.
 *
 * @param store - An EveryState store instance
 * @param path - Dot-separated state path (e.g. 'state.tasks')
 * @returns A read-only Solid accessor with the current value
 */
export function usePath<T = any>(store: EveryStateStore, path: string): Accessor<T>;

/**
 * Returns a stable function that publishes a value to a path.
 * Components call this to express intent without knowing who's listening.
 *
 * @param store - An EveryState store instance
 * @param path - Dot-separated intent path (e.g. 'intent.addTask')
 * @returns A setter function
 */
export function useIntent(store: EveryStateStore, path: string): (value: any) => any;

/**
 * Subscribe to a wildcard path (e.g. 'state.tasks.*').
 * Returns a read-only accessor that updates when any child of that path changes.
 *
 * @param store - An EveryState store instance
 * @param wildcardPath - e.g. 'state.tasks.*' or 'state.*'
 * @returns A read-only Solid accessor with the parent object
 */
export function useWildcard<T = any>(store: EveryStateStore, wildcardPath: string): Accessor<T>;

/**
 * Subscribe to an async operation's lifecycle at a path.
 * Returns accessors for data, status, error, plus execute and cancel functions.
 *
 * @param store - An EveryState store instance
 * @param path - Base path for the async operation
 */
export function useAsync<T = any>(store: EveryStateStore, path: string): {
  data: Accessor<T>;
  status: Accessor<string>;
  error: Accessor<any>;
  execute: (fetcher: (signal: AbortSignal) => Promise<T>) => Promise<T>;
  cancel: () => void;
};

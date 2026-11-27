"use client";

import { useSyncExternalStore } from "react";

/**
 * localStorage'a yazılan küçük, SSR uyumlu bir durum deposu.
 * Sunucuda ve ilk hydration'da `initial` döner; ardından tarayıcıdaki
 * kayıtlı değer okunur (hydration uyuşmazlığı oluşmaz).
 */
export function createPersistentStore<T>(key: string, initial: T, sanitize: (raw: unknown) => T) {
  let state: T = initial;
  let loaded = false;
  const listeners = new Set<() => void>();

  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) state = sanitize(JSON.parse(raw));
    } catch {
      state = initial;
    }
  };

  const emit = () => listeners.forEach((l) => l());

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key !== key) return;
      loaded = false;
      load();
      emit();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  };

  const getSnapshot = () => {
    load();
    return state;
  };
  const getServerSnapshot = () => initial;

  const set = (updater: T | ((prev: T) => T)) => {
    load();
    state = typeof updater === "function" ? (updater as (p: T) => T)(state) : updater;
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      /* gizli sekme / kota dolu: sadece bellekte tut */
    }
    emit();
  };

  const useValue = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return { useValue, set, get: getSnapshot };
}

const noopSubscribe = () => () => {};
/** Bileşen tarayıcıda hydrate olduysa true */
export function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}

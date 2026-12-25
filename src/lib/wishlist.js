import { useSyncExternalStore } from "react";

const KEY = "grihum-wishlist";
const listeners = new Set();
let ids = JSON.parse(localStorage.getItem(KEY) || "[]");

const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

export const toggleSaved = (id) => {
  ids = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  localStorage.setItem(KEY, JSON.stringify(ids));
  listeners.forEach((fn) => fn());
};

export const useSavedIds = () => useSyncExternalStore(subscribe, () => ids);

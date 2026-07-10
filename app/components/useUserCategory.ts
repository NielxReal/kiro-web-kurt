"use client";

import { useState, useEffect, useCallback, useSyncExternalStore } from "react";

export type UserCategory = "student" | "professional" | null;

const STORAGE_KEY = "userCategory";

function loadCategory(): UserCategory {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "student" || stored === "professional") return stored;
  } catch {
    // localStorage unavailable
  }
  return null;
}

function saveCategory(category: UserCategory) {
  if (typeof window === "undefined") return;
  if (category === null) {
    localStorage.removeItem(STORAGE_KEY);
  } else {
    localStorage.setItem(STORAGE_KEY, category);
  }
}

// useSyncExternalStore helpers to detect client mount without setState in effects
function subscribeToNothing() {
  return () => {};
}
function getIsClientSnapshot() {
  return true;
}
function getIsClientServerSnapshot() {
  return false;
}

export function useUserCategory() {
  // isLoaded is true only on the client after hydration, false during SSR
  const isLoaded = useSyncExternalStore(
    subscribeToNothing,
    getIsClientSnapshot,
    getIsClientServerSnapshot
  );

  const [category, setCategory] = useState<UserCategory>(() => {
    if (typeof window === "undefined") return null;
    return loadCategory();
  });

  // Persist changes to localStorage
  useEffect(() => {
    saveCategory(category);
  }, [category]);

  const updateCategory = useCallback((newCategory: UserCategory) => {
    setCategory(newCategory);
  }, []);

  return { category, setCategory: updateCategory, isLoaded };
}

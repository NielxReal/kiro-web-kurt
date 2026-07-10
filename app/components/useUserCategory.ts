"use client";

import { useState, useEffect, useCallback } from "react";

export type UserCategory = "student" | "professional" | null;

const STORAGE_KEY = "userCategory";

export function useUserCategory() {
  const [category, setCategory] = useState<UserCategory>(() => {
    if (typeof window === "undefined") return null;
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "student" || stored === "professional") return stored;
    return null;
  });

  useEffect(() => {
    if (category === null) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, category);
    }
  }, [category]);

  const updateCategory = useCallback((newCategory: UserCategory) => {
    setCategory(newCategory);
  }, []);

  return { category, setCategory: updateCategory };
}

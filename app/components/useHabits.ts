"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { format } from "date-fns";
import { Habit } from "./types";

const STORAGE_KEY = "habits";

function loadHabits(): Habit[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    // If parse fails, return empty
  }
  return [];
}

function saveHabits(habits: Habit[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(() => loadHabits());
  const isFirstRender = useRef(true);

  // Save to localStorage on every change (skip the first render to avoid overwriting)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    saveHabits(habits);
  }, [habits]);

  const addHabit = useCallback((name: string, emoji: string) => {
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      name,
      emoji,
      createdAt: format(new Date(), "yyyy-MM-dd"),
      completedDates: [],
    };
    setHabits((prev) => [...prev, newHabit]);
  }, []);

  const editHabit = useCallback((id: string, name: string, emoji: string) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, name, emoji } : h))
    );
  }, []);

  const deleteHabit = useCallback((id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }, []);

  const toggleHabitCompletion = useCallback((id: string, date?: string) => {
    const targetDate = date || format(new Date(), "yyyy-MM-dd");
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const completed = h.completedDates.includes(targetDate);
        return {
          ...h,
          completedDates: completed
            ? h.completedDates.filter((d) => d !== targetDate)
            : [...h.completedDates, targetDate],
        };
      })
    );
  }, []);

  return {
    habits,
    isLoaded: true,
    addHabit,
    editHabit,
    deleteHabit,
    toggleHabitCompletion,
  };
}

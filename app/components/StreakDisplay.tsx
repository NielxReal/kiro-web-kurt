"use client";

import { format, subDays, parseISO } from "date-fns";
import { Habit } from "./types";

function calculateCurrentStreak(habit: Habit): number {
  const today = format(new Date(), "yyyy-MM-dd");
  const yesterday = format(subDays(new Date(), 1), "yyyy-MM-dd");
  const completedSet = new Set(habit.completedDates);

  // Start checking from today, or yesterday if today is not completed yet
  let checkDate: Date;
  if (completedSet.has(today)) {
    checkDate = new Date();
  } else if (completedSet.has(yesterday)) {
    checkDate = subDays(new Date(), 1);
  } else {
    return 0;
  }

  let streak = 0;
  while (completedSet.has(format(checkDate, "yyyy-MM-dd"))) {
    streak++;
    checkDate = subDays(checkDate, 1);
  }

  return streak;
}

function calculateLongestStreak(habit: Habit): number {
  if (habit.completedDates.length === 0) return 0;

  const sorted = [...habit.completedDates].sort();
  let longest = 1;
  let current = 1;

  for (let i = 1; i < sorted.length; i++) {
    const prev = parseISO(sorted[i - 1]);
    const curr = parseISO(sorted[i]);
    const diffDays = Math.round(
      (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (diffDays === 1) {
      current++;
      longest = Math.max(longest, current);
    } else if (diffDays > 1) {
      current = 1;
    }
  }

  return longest;
}

interface StreakDisplayProps {
  habit: Habit;
  compact?: boolean;
}

export default function StreakDisplay({
  habit,
  compact = false,
}: StreakDisplayProps) {
  const currentStreak = calculateCurrentStreak(habit);
  const longestStreak = calculateLongestStreak(habit);

  if (compact) {
    return (
      <span className="text-sm text-streak font-medium">
        🔥 {currentStreak}d
      </span>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="text-streak font-medium" title="Current streak">
        🔥 {currentStreak} day{currentStreak !== 1 ? "s" : ""}
      </span>
      <span className="text-muted" title="Longest streak">
        🏆 {longestStreak} day{longestStreak !== 1 ? "s" : ""}
      </span>
    </div>
  );
}

export { calculateCurrentStreak, calculateLongestStreak };

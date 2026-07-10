"use client";

import { format, startOfWeek, startOfMonth } from "date-fns";
import { Habit } from "./types";
import { calculateCurrentStreak, calculateLongestStreak } from "./StreakDisplay";

interface StatsPanelProps {
  habits: Habit[];
}

export default function StatsPanel({ habits }: StatsPanelProps) {
  const today = format(new Date(), "yyyy-MM-dd");
  const todayCompletions = habits.filter((h) =>
    h.completedDates.includes(today)
  ).length;
  const todayRate =
    habits.length > 0
      ? Math.round((todayCompletions / habits.length) * 100)
      : 0;

  // Best overall streak (highest current streak among all habits)
  const bestCurrentStreak = habits.reduce(
    (max, h) => Math.max(max, calculateCurrentStreak(h)),
    0
  );
  const bestLongestStreak = habits.reduce(
    (max, h) => Math.max(max, calculateLongestStreak(h)),
    0
  );

  // This week completions
  const weekStart = format(
    startOfWeek(new Date(), { weekStartsOn: 1 }),
    "yyyy-MM-dd"
  );
  const weekCompletions = habits.reduce(
    (sum, h) =>
      sum + h.completedDates.filter((d) => d >= weekStart && d <= today).length,
    0
  );

  // This month completions
  const monthStart = format(startOfMonth(new Date()), "yyyy-MM-dd");
  const monthCompletions = habits.reduce(
    (sum, h) =>
      sum +
      h.completedDates.filter((d) => d >= monthStart && d <= today).length,
    0
  );

  const stats = [
    { label: "Total Habits", value: habits.length.toString(), icon: "📋" },
    { label: "Today", value: `${todayRate}%`, icon: "📊" },
    {
      label: "Best Streak",
      value: `${bestLongestStreak}d`,
      icon: "🏆",
    },
    {
      label: "This Week",
      value: weekCompletions.toString(),
      icon: "📅",
    },
    {
      label: "This Month",
      value: monthCompletions.toString(),
      icon: "🗓️",
    },
    {
      label: "Active Streak",
      value: `${bestCurrentStreak}d`,
      icon: "🔥",
    },
  ];

  return (
    <div className="p-4 rounded-xl border border-border bg-background">
      <h3 className="text-lg font-semibold text-foreground mb-4">Statistics</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-3 rounded-lg bg-muted-light text-center"
          >
            <div className="text-xl mb-1">{stat.icon}</div>
            <div className="text-lg font-bold text-foreground">
              {stat.value}
            </div>
            <div className="text-xs text-muted">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

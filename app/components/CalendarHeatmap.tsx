"use client";

import { useState, useMemo } from "react";
import { format, subDays } from "date-fns";
import { Habit } from "./types";

interface CalendarHeatmapProps {
  habits: Habit[];
}

function getIntensityClass(completionRate: number): string {
  if (completionRate === 0) return "bg-muted-light";
  if (completionRate < 0.25) return "bg-success/20";
  if (completionRate < 0.5) return "bg-success/40";
  if (completionRate < 0.75) return "bg-success/60";
  if (completionRate < 1) return "bg-success/80";
  return "bg-success";
}

export default function CalendarHeatmap({ habits }: CalendarHeatmapProps) {
  const [tooltip, setTooltip] = useState<{
    date: string;
    completed: string[];
    x: number;
    y: number;
  } | null>(null);

  const today = new Date();
  const days = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => {
        const date = subDays(today, 29 - i);
        return format(date, "yyyy-MM-dd");
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [format(today, "yyyy-MM-dd")]
  );

  // Precompute completions per date using a Set-based lookup for O(1) checks
  const completionsByDate = useMemo(() => {
    const map: Record<string, Habit[]> = {};
    for (const date of days) {
      map[date] = habits.filter((h) => h.completedDates.includes(date));
    }
    return map;
  }, [habits, days]);

  const totalPossible = days.length * habits.length;
  const totalCompleted = useMemo(
    () =>
      days.reduce(
        (sum, date) => sum + (completionsByDate[date]?.length ?? 0),
        0
      ),
    [days, completionsByDate]
  );
  const overallCompletion =
    totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0;

  const handleMouseEnter = (
    e: React.MouseEvent<HTMLButtonElement>,
    date: string
  ) => {
    const completed = (completionsByDate[date] ?? []).map(
      (h) => `${h.emoji} ${h.name}`
    );
    const rect = e.currentTarget.getBoundingClientRect();
    const rawX = rect.left + rect.width / 2;
    const rawY = rect.top;

    // Clamp tooltip position to stay within viewport
    const tooltipWidth = 200; // approximate max tooltip width
    const tooltipHeight = 80; // approximate tooltip height
    const padding = 8;

    const clampedX = Math.max(
      tooltipWidth / 2 + padding,
      Math.min(rawX, window.innerWidth - tooltipWidth / 2 - padding)
    );
    const clampedY =
      rawY - tooltipHeight - padding < 0
        ? rect.bottom + padding + tooltipHeight
        : rawY;

    setTooltip({
      date,
      completed,
      x: clampedX,
      y: clampedY,
    });
  };

  return (
    <div className="p-4 rounded-xl border border-border bg-background">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">
          30-Day Overview
        </h3>
        <span className="text-sm text-muted">
          {overallCompletion}% completion
        </span>
      </div>

      <div className="grid grid-cols-10 sm:grid-cols-15 gap-1.5">
        {days.map((date) => {
          const completedHabits = completionsByDate[date] ?? [];
          const rate =
            habits.length > 0 ? completedHabits.length / habits.length : 0;
          const dayLabel = format(new Date(date + "T12:00:00"), "MMM d");

          return (
            <button
              key={date}
              className={`aspect-square rounded-sm transition-all hover:ring-2 hover:ring-primary/50 ${getIntensityClass(rate)}`}
              title={`${dayLabel}: ${completedHabits.length}/${habits.length} completed`}
              onMouseEnter={(e) => handleMouseEnter(e, date)}
              onMouseLeave={() => setTooltip(null)}
              onFocus={(e) =>
                handleMouseEnter(
                  e as unknown as React.MouseEvent<HTMLButtonElement>,
                  date
                )
              }
              onBlur={() => setTooltip(null)}
            />
          );
        })}
      </div>

      {/* Date labels */}
      <div className="flex justify-between mt-2 text-xs text-muted">
        <span>{format(subDays(today, 29), "MMM d")}</span>
        <span>Today</span>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="fixed z-50 bg-foreground text-background text-xs rounded-lg py-2 px-3 shadow-lg pointer-events-none -translate-x-1/2 -translate-y-full"
          style={{ left: tooltip.x, top: tooltip.y - 8 }}
        >
          <div className="font-medium mb-1">
            {format(new Date(tooltip.date + "T12:00:00"), "MMM d, yyyy")}
          </div>
          {tooltip.completed.length > 0 ? (
            <ul>
              {tooltip.completed.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          ) : (
            <span className="opacity-70">No completions</span>
          )}
        </div>
      )}
    </div>
  );
}

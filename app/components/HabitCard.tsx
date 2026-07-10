"use client";

import { motion } from "framer-motion";
import { Edit3, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { Habit } from "./types";
import StreakDisplay from "./StreakDisplay";

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (habit: Habit) => void;
}

export default function HabitCard({
  habit,
  onToggle,
  onEdit,
  onDelete,
}: HabitCardProps) {
  const today = format(new Date(), "yyyy-MM-dd");
  const isCompletedToday = habit.completedDates.includes(today);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`group relative flex items-center gap-4 p-4 rounded-xl border transition-all ${
        isCompletedToday
          ? "bg-success-light border-success/30"
          : "bg-background border-border hover:border-primary/30"
      }`}
    >
      {/* Toggle button */}
      <motion.button
        whileTap={{ scale: 0.8 }}
        onClick={() => onToggle(habit.id)}
        className={`flex-shrink-0 w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${
          isCompletedToday
            ? "border-success bg-success text-white"
            : "border-border hover:border-primary"
        }`}
      >
        <motion.span
          initial={false}
          animate={{
            scale: isCompletedToday ? 1 : 0,
            opacity: isCompletedToday ? 1 : 0,
          }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        >
          ✓
        </motion.span>
      </motion.button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-xl">{habit.emoji}</span>
          <span
            className={`font-medium truncate ${
              isCompletedToday
                ? "text-success line-through opacity-70"
                : "text-foreground"
            }`}
          >
            {habit.name}
          </span>
        </div>
        <div className="mt-1">
          <StreakDisplay habit={habit} />
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(habit)}
          className="p-2 rounded-lg hover:bg-muted-light transition-colors"
          title="Edit habit"
        >
          <Edit3 className="w-4 h-4 text-muted" />
        </button>
        <button
          onClick={() => onDelete(habit)}
          className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          title="Delete habit"
        >
          <Trash2 className="w-4 h-4 text-muted hover:text-red-500" />
        </button>
      </div>
    </motion.div>
  );
}

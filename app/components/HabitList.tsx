"use client";

import { AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Habit } from "./types";
import HabitCard from "./HabitCard";

interface HabitListProps {
  habits: Habit[];
  onToggle: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (habit: Habit) => void;
  onAdd: () => void;
}

export default function HabitList({
  habits,
  onToggle,
  onEdit,
  onDelete,
  onAdd,
}: HabitListProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">
          Today&apos;s Habits
        </h2>
        <button
          onClick={onAdd}
          className="hidden sm:flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Habit
        </button>
      </div>

      {habits.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-5xl mb-4">🌱</div>
          <h3 className="text-lg font-medium text-foreground mb-2">
            No habits yet
          </h3>
          <p className="text-muted mb-6">
            Start building better routines by adding your first habit.
          </p>
          <button
            onClick={onAdd}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors font-medium"
          >
            <Plus className="w-4 h-4" />
            Add Your First Habit
          </button>
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </AnimatePresence>
      )}

      {/* FAB for mobile */}
      {habits.length > 0 && (
        <button
          onClick={onAdd}
          className="sm:hidden fixed bottom-6 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg hover:bg-primary-hover transition-colors flex items-center justify-center z-40"
          aria-label="Add habit"
        >
          <Plus className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}

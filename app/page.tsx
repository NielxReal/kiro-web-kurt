"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Settings } from "lucide-react";
import { useHabits } from "./components/useHabits";
import { useTheme } from "./components/useTheme";
import { useUserCategory } from "./components/useUserCategory";
import { Habit } from "./components/types";
import HabitList from "./components/HabitList";
import CalendarHeatmap from "./components/CalendarHeatmap";
import StatsPanel from "./components/StatsPanel";
import AddHabitModal from "./components/AddHabitModal";
import DeleteConfirmModal from "./components/DeleteConfirmModal";
import SettingsModal from "./components/SettingsModal";
import ThemeToggle from "./components/ThemeToggle";

export default function Home() {
  const { habits, isLoaded, addHabit, editHabit, deleteHabit, toggleHabitCompletion } =
    useHabits();
  const { theme, toggleTheme } = useTheme();
  const { category, setCategory } = useUserCategory();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [deletingHabit, setDeletingHabit] = useState<Habit | null>(null);

  const today = format(new Date(), "yyyy-MM-dd");
  const todayCompletions = habits.filter((h) =>
    h.completedDates.includes(today)
  ).length;
  const overallCompletion =
    habits.length > 0
      ? Math.round((todayCompletions / habits.length) * 100)
      : 0;

  const handleSaveHabit = (name: string, emoji: string) => {
    if (editingHabit) {
      editHabit(editingHabit.id, name, emoji);
      setEditingHabit(null);
    } else {
      addHabit(name, emoji);
    }
  };

  const handleEdit = (habit: Habit) => {
    setEditingHabit(habit);
    setIsAddModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (deletingHabit) {
      deleteHabit(deletingHabit.id);
      setDeletingHabit(null);
    }
  };

  // Don't render until hydrated to prevent mismatch
  if (!isLoaded) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-muted text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Habit Tracker
            </h1>
            <p className="text-sm text-muted">
              {format(new Date(), "EEEE, MMMM d, yyyy")}
            </p>
            {category && (
              <span className="inline-block mt-1 text-xs font-medium px-2 py-0.5 rounded-full bg-success-light text-success border border-success/30">
                {category === "student" ? "🎓 Student" : "💼 Professional"}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            {habits.length > 0 && (
              <div className="hidden sm:block text-right">
                <div className="text-lg font-bold text-primary">
                  {overallCompletion}%
                </div>
                <div className="text-xs text-muted">completed today</div>
              </div>
            )}
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 rounded-lg bg-muted-light border border-border hover:bg-border transition-colors"
              aria-label="Open settings"
            >
              <Settings className="w-5 h-5 text-muted" />
            </button>
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Habit list - takes 2 columns on desktop */}
          <div className="lg:col-span-2">
            <HabitList
              habits={habits}
              onToggle={toggleHabitCompletion}
              onEdit={handleEdit}
              onDelete={setDeletingHabit}
              onAdd={() => {
                setEditingHabit(null);
                setIsAddModalOpen(true);
              }}
            />
          </div>

          {/* Stats sidebar - 1 column on desktop */}
          {habits.length > 0 && (
            <div className="space-y-6">
              <CalendarHeatmap habits={habits} />
              <StatsPanel habits={habits} />
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      <AddHabitModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingHabit(null);
        }}
        onSave={handleSaveHabit}
        editHabit={editingHabit}
        userCategory={category}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        category={category}
        setCategory={setCategory}
      />

      <DeleteConfirmModal
        isOpen={!!deletingHabit}
        habit={deletingHabit}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingHabit(null)}
      />
    </div>
  );
}

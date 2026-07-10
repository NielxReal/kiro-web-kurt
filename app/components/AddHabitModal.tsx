"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Habit } from "./types";
import { UserCategory } from "./useUserCategory";

const EMOJI_OPTIONS = [
  "\u{1F4A7}", "\u{1F3C3}", "\u{1F4D6}", "\u{1F9D8}", "\u{1F4AA}", "\u{1F34E}", "\u{1F634}", "\u270D\uFE0F",
  "\u{1F3AF}", "\u{1F9F9}", "\u{1F48A}", "\u{1F305}", "\u{1F6B6}", "\u{1F3A8}", "\u{1F3B5}", "\u{1F4DD}",
  "\u{1F957}", "\u{1F9E0}", "\u{1F4BB}", "\u{1F33F}", "\u2615", "\u{1F64F}", "\u{1F4F1}", "\u{1F3CB}\uFE0F",
  "\u{1F6B4}", "\u{1F9D1}\u200D\u{1F373}", "\u{1F4DA}", "\u{1F3B8}", "\u{1F30A}", "\u{1F415}", "\u{1F4A4}", "\u{1F964}",
];

const STUDENT_SUGGESTIONS = [
  "Study session",
  "Attend class",
  "Review notes",
  "Exercise",
  "Read textbook",
];

const PROFESSIONAL_SUGGESTIONS = [
  "Morning routine",
  "Exercise",
  "Lunch break walk",
  "Read",
  "Plan tomorrow",
];

interface AddHabitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, emoji: string) => void;
  editHabit?: Habit | null;
  userCategory?: UserCategory;
}

interface HabitFormProps {
  editHabit?: Habit | null;
  onClose: () => void;
  onSave: (name: string, emoji: string) => void;
  userCategory?: UserCategory;
}

/**
 * Inner form component that gets remounted via key when editHabit changes,
 * ensuring fresh state without needing setState in effects.
 */
function HabitForm({ editHabit, onClose, onSave, userCategory }: HabitFormProps) {
  const [name, setName] = useState(editHabit?.name ?? "");
  const [emoji, setEmoji] = useState(editHabit?.emoji ?? "\u{1F3AF}");

  const suggestions =
    userCategory === "student"
      ? STUDENT_SUGGESTIONS
      : userCategory === "professional"
        ? PROFESSIONAL_SUGGESTIONS
        : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSave(name.trim(), emoji);
      onClose();
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label
          htmlFor="habit-name"
          className="block text-sm font-medium text-foreground mb-2"
        >
          Habit Name
        </label>
        <input
          id="habit-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value.slice(0, 50))}
          placeholder="e.g., Drink 8 glasses of water"
          maxLength={50}
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          autoFocus
        />
        <p className="text-xs text-muted mt-1">
          {name.length}/50 characters
        </p>
      </div>

      {suggestions && !editHabit && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-foreground mb-2">
            Suggestions
          </label>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => { if (!name.trim()) setName(suggestion); }}
                className="px-3 py-1 text-sm rounded-full border border-success/40 bg-success-light text-success hover:border-success transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mb-6">
        <label className="block text-sm font-medium text-foreground mb-2">
          Choose an Emoji
        </label>
        <div className="grid grid-cols-8 gap-2">
          {EMOJI_OPTIONS.map((e) => (
            <button
              key={e}
              type="button"
              onClick={() => setEmoji(e)}
              className={`text-2xl p-2 rounded-lg transition-all ${
                emoji === e
                  ? "bg-primary-light ring-2 ring-primary scale-110"
                  : "hover:bg-muted-light"
              }`}
              aria-label={`Select emoji ${e}`}
              aria-pressed={emoji === e}
            >
              {e}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 px-4 py-2 rounded-lg border border-border text-foreground hover:bg-muted-light transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!name.trim()}
          className="flex-1 px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary-hover transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {editHabit ? "Save Changes" : "Add Habit"}
        </button>
      </div>
    </form>
  );
}

export default function AddHabitModal({
  isOpen,
  onClose,
  onSave,
  editHabit,
  userCategory,
}: AddHabitModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Focus management: save previous focus and restore on close
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      const timer = setTimeout(() => {
        const firstInput = dialogRef.current?.querySelector<HTMLElement>(
          'input, button, [tabindex]:not([tabindex="-1"])'
        );
        firstInput?.focus();
      }, 50);
      return () => clearTimeout(timer);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }

      // Focus trap: cycle through focusable elements
      if (e.key === "Tab" && dialogRef.current) {
        const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, input, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement?.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement?.focus();
          }
        }
      }
    },
    [onClose]
  );

  // Generate a key that changes when editHabit changes, forcing form remount
  const formKey = editHabit?.id ?? "new";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={onClose}
          onKeyDown={handleKeyDown}
        >
          <motion.div
            ref={dialogRef}
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="bg-background border border-border rounded-xl p-6 w-full max-w-md shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-habit-title"
          >
            <div className="flex items-center justify-between mb-6">
              <h2
                id="add-habit-title"
                className="text-xl font-semibold text-foreground"
              >
                {editHabit ? "Edit Habit" : "New Habit"}
              </h2>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-muted-light transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-muted" />
              </button>
            </div>

            <HabitForm
              key={formKey}
              editHabit={editHabit}
              onClose={onClose}
              onSave={onSave}
              userCategory={userCategory}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

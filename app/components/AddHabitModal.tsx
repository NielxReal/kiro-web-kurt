"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Habit } from "./types";

const EMOJI_OPTIONS = [
  "\u{1F4A7}", "\u{1F3C3}", "\u{1F4D6}", "\u{1F9D8}", "\u{1F4AA}", "\u{1F34E}", "\u{1F634}", "\u270D\uFE0F",
  "\u{1F3AF}", "\u{1F9F9}", "\u{1F48A}", "\u{1F305}", "\u{1F6B6}", "\u{1F3A8}", "\u{1F3B5}", "\u{1F4DD}",
  "\u{1F957}", "\u{1F9E0}", "\u{1F4BB}", "\u{1F33F}", "\u2615", "\u{1F64F}", "\u{1F4F1}", "\u{1F3CB}\uFE0F",
  "\u{1F6B4}", "\u{1F9D1}\u200D\u{1F373}", "\u{1F4DA}", "\u{1F3B8}", "\u{1F30A}", "\u{1F415}", "\u{1F4A4}", "\u{1F964}",
];

interface AddHabitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, emoji: string) => void;
  editHabit?: Habit | null;
}

export default function AddHabitModal({
  isOpen,
  onClose,
  onSave,
  editHabit,
}: AddHabitModalProps) {
  const [name, setName] = useState(editHabit?.name ?? "");
  const [emoji, setEmoji] = useState(editHabit?.emoji ?? "\u{1F3AF}");

  // Reset form when modal opens with different state
  const handleOpen = () => {
    if (editHabit) {
      setName(editHabit.name);
      setEmoji(editHabit.emoji);
    } else {
      setName("");
      setEmoji("\u{1F3AF}");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSave(name.trim(), emoji);
      setName("");
      setEmoji("\u{1F3AF}");
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onAnimationStart={handleOpen}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="bg-background border border-border rounded-xl p-6 w-full max-w-md shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                {editHabit ? "Edit Habit" : "New Habit"}
              </h2>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-muted-light transition-colors"
              >
                <X className="w-5 h-5 text-muted" />
              </button>
            </div>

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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

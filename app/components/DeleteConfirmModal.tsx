"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Habit } from "./types";

interface DeleteConfirmModalProps {
  isOpen: boolean;
  habit: Habit | null;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteConfirmModal({
  isOpen,
  habit,
  onConfirm,
  onCancel,
}: DeleteConfirmModalProps) {
  if (!habit) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={onCancel}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", duration: 0.3 }}
            className="bg-background border border-border rounded-xl p-6 w-full max-w-sm shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">
                Delete Habit
              </h2>
              <button
                onClick={onCancel}
                className="p-1 rounded-lg hover:bg-muted-light transition-colors"
              >
                <X className="w-5 h-5 text-muted" />
              </button>
            </div>

            <p className="text-foreground mb-2">
              Are you sure you want to delete{" "}
              <span className="font-medium">
                {habit.emoji} {habit.name}
              </span>
              ?
            </p>
            <p className="text-sm text-muted mb-6">
              This action cannot be undone. All completion history will be lost.
            </p>

            <div className="flex gap-3">
              <button
                onClick={onCancel}
                className="flex-1 px-4 py-2 rounded-lg border border-border text-foreground hover:bg-muted-light transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors font-medium"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { UserCategory } from "./useUserCategory";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: UserCategory;
  setCategory: (category: UserCategory) => void;
}

export default function SettingsModal({
  isOpen,
  onClose,
  category,
  setCategory,
}: SettingsModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      const timer = setTimeout(() => {
        const firstButton = dialogRef.current?.querySelector<HTMLElement>(
          'button, [tabindex]:not([tabindex="-1"])'
        );
        firstButton?.focus();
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

      if (e.key === "Tab" && dialogRef.current) {
        const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [tabindex]:not([tabindex="-1"])'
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

  const handleSelect = (value: UserCategory) => {
    if (category === value) {
      setCategory(null);
    } else {
      setCategory(value);
    }
  };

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
            className="bg-background border border-border rounded-xl p-6 w-full max-w-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="settings-title"
          >
            <div className="flex items-center justify-between mb-6">
              <h2
                id="settings-title"
                className="text-xl font-semibold text-foreground"
              >
                Settings
              </h2>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-muted-light transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-muted" />
              </button>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-foreground mb-3">
                I am a...
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleSelect("student")}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                    category === "student"
                      ? "border-success bg-success-light shadow-[0_0_12px_rgba(34,197,94,0.3)]"
                      : "border-border hover:border-muted"
                  }`}
                  aria-pressed={category === "student"}
                >
                  <span className="text-3xl" role="img" aria-label="Student">
                    🎓
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    Student
                  </span>
                  <span className="text-xs text-muted text-center">
                    Academic schedules &amp; study habits
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelect("professional")}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                    category === "professional"
                      ? "border-success bg-success-light shadow-[0_0_12px_rgba(34,197,94,0.3)]"
                      : "border-border hover:border-muted"
                  }`}
                  aria-pressed={category === "professional"}
                >
                  <span className="text-3xl" role="img" aria-label="Working Professional">
                    💼
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    Working Professional
                  </span>
                  <span className="text-xs text-muted text-center">
                    Work-life balance &amp; productivity
                  </span>
                </button>
              </div>
            </div>

            {category && (
              <p className="text-xs text-muted text-center">
                Click the selected card again to clear your choice.
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

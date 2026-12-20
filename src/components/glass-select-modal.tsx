"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export interface GlassSelectOption<T extends string | number> {
  value: T;
  label: string;
}

interface GlassSelectModalProps<T extends string | number> {
  open: boolean;
  onClose: () => void;
  title: string;
  headerIcon: ReactNode;
  options: GlassSelectOption<T>[];
  selectedValue: T | null;
  onSelect: (value: T) => void;
}

export function GlassSelectModal<T extends string | number>({
  open,
  onClose,
  title,
  headerIcon,
  options,
  selectedValue,
  onSelect,
}: GlassSelectModalProps<T>) {
  const titleId = useId();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open || !mounted) return null;

  return createPortal(
    <div
      className="glass-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="glass-modal-panel flex max-h-[90vh] w-full max-w-[390px] flex-col p-4 sm:p-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top glossy header */}
        <div className="mb-3.5 flex items-center gap-3 pb-2.5 border-b border-white/30">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-white drop-shadow-sm">
            {headerIcon}
          </span>
          <span className="glass-pill-divider h-6" aria-hidden="true" />
          <h2
            id={titleId}
            className="flex-1 truncate text-[21px] font-bold text-white drop-shadow-sm"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-white/90 bg-white/15 text-white shadow-[0_4px_12px_rgba(8,28,96,0.35),inset_0_1px_2px_rgba(255,255,255,0.6)] transition-transform duration-150 hover:bg-white/25 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="h-5 w-5" strokeWidth={2.8} />
          </button>
        </div>

        {/* Option list */}
        <div
          role="radiogroup"
          aria-labelledby={titleId}
          className="flex flex-col gap-2.5 overflow-y-auto pr-0.5"
        >
          {options.map((opt) => {
            const isSelected = selectedValue === opt.value;
            return (
              <button
                key={String(opt.value)}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => {
                  onSelect(opt.value);
                  onClose();
                }}
                className={`glass-modal-option ${isSelected ? "selected" : ""}`}
              >
                <span className="tabular-nums">{opt.label}</span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full border-[2.5px] border-white ${
                    isSelected ? "shadow-[0_0_10px_rgba(255,255,255,0.9)]" : ""
                  }`}
                >
                  {isSelected && (
                    <span className="h-[10px] w-[10px] rounded-full bg-white shadow-sm" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>,
    document.body
  );
}

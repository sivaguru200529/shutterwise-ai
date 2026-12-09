"use client";

import { useRef } from "react";
import type { ExploreCategoryKey } from "@/types/explore";
import { EXPLORE_CATEGORY_LIST } from "@/lib/explore-state";

interface ExploreCategoryNavigationProps {
  activeCategory: ExploreCategoryKey;
  onSelectCategory: (category: ExploreCategoryKey) => void;
}

export function ExploreCategoryNavigation({
  activeCategory,
  onSelectCategory,
}: ExploreCategoryNavigationProps) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const count = EXPLORE_CATEGORY_LIST.length;
    let nextIdx: number | null = null;

    if (e.key === "ArrowRight") {
      nextIdx = (currentIndex + 1) % count;
    } else if (e.key === "ArrowLeft") {
      nextIdx = (currentIndex - 1 + count) % count;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = count - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      const target = EXPLORE_CATEGORY_LIST[nextIdx];
      onSelectCategory(target.key);
      buttonRefs.current[nextIdx]?.focus();
    }
  };

  const activeMeta =
    EXPLORE_CATEGORY_LIST.find((cat) => cat.key === activeCategory) ??
    EXPLORE_CATEGORY_LIST[0];

  return (
    <div className="space-y-3">
      <div
        role="tablist"
        aria-label="Photography exploration categories"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
      >
        {EXPLORE_CATEGORY_LIST.map((cat, idx) => {
          const isSelected = cat.key === activeCategory;
          return (
            <button
              key={cat.key}
              ref={(el) => {
                buttonRefs.current[idx] = el;
              }}
              id={`explore-tab-${cat.key}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`explore-panel-${cat.key}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onSelectCategory(cat.key)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`min-h-[48px] rounded-xl border px-3 py-2 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                isSelected
                  ? "border-amber-500 bg-amber-500/15 text-amber-200 shadow-sm"
                  : "border-neutral-800 bg-[#161619] text-neutral-300 hover:border-neutral-600 hover:bg-[#1b1b20]"
              }`}
            >
              <span className="block text-[10px] font-mono text-neutral-400">
                0{cat.number}
              </span>
              <span className="mt-0.5 block text-xs font-bold leading-snug sm:hidden">
                {cat.shortLabel}
              </span>
              <span className="mt-0.5 hidden text-xs font-bold leading-snug sm:block">
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-xs text-neutral-400">
        <span className="font-semibold text-neutral-200">{activeMeta.label}:</span>{" "}
        {activeMeta.subtitle}
      </p>
    </div>
  );
}

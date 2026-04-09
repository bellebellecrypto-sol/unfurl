import React from "react";
import { type PlantCategory, categoryConfig } from "./plantData";

export function CategoryPill({ category }: { category: PlantCategory }) {
  const config = categoryConfig[category];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1"
      style={{ backgroundColor: config.bg }}
    >
      <span
        className="rounded-full shrink-0"
        style={{
          width: "6px",
          height: "6px",
          backgroundColor: config.dot,
        }}
      />
      <span
        style={{
          fontFamily: "var(--unfurl-font-mono)",
          fontSize: "10px",
          fontWeight: 500,
          letterSpacing: "2px",
          textTransform: "uppercase" as const,
          color: config.text,
        }}
      >
        {config.label}
      </span>
    </span>
  );
}

export function CategoryPills({ categories }: { categories: PlantCategory[] }) {
  if (!categories || categories.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {categories.map((cat) => (
        <CategoryPill key={cat} category={cat} />
      ))}
    </div>
  );
}
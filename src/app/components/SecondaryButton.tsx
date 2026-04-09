import React from "react";

interface SecondaryButtonProps {
  /** Button text content */
  children: React.ReactNode;
  /** Click handler */
  onClick?: () => void;
  /** Disabled state */
  disabled?: boolean;
  /** Optional additional className */
  className?: string;
  /** Optional full width */
  fullWidth?: boolean;
}

/**
 * SecondaryButton - A subordinate text button for task flows
 * 
 * Design specs:
 * - Small uppercase mono lettering
 * - Disabled: 15% opacity, no border
 * - Enabled: Faint pill border (deep plum 40% opacity), full opacity text
 * - Visually subordinate to primary CTAs
 * 
 * Usage:
 * ```tsx
 * <SecondaryButton onClick={handleSkip}>Skip remaining</SecondaryButton>
 * <SecondaryButton disabled>Skip remaining</SecondaryButton>
 * ```
 */
export function SecondaryButton({
  children,
  onClick,
  disabled = false,
  className = "",
  fullWidth = false,
}: SecondaryButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`transition-all duration-200 active:scale-95 hover:opacity-80 ${fullWidth ? "w-full" : ""} ${className}`}
      style={{
        fontFamily: "var(--unfurl-font-mono)",
        fontSize: "10px",
        fontWeight: 500,
        letterSpacing: "2px",
        textTransform: "uppercase",
        color: disabled ? "rgba(42,8,24,0.30)" : "#2A0818",
        border: disabled ? "1px solid rgba(79,12,40,0.10)" : "1px solid rgba(79,12,40,0.40)",
        backgroundColor: "transparent",
        borderRadius: "999px",
        padding: "12px 24px",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      {children}
    </button>
  );
}
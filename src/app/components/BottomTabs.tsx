import React from "react";
import { useNavigate, useLocation } from "react-router";
import { Home, Sprout, Warehouse, User } from "lucide-react";

const tabs = [
  { label: "HOME", path: "/home", Icon: Home },
  { label: "PLANTS", path: "/plants", Icon: Sprout },
  { label: "GREENHOUSE", path: "/greenhouse", Icon: Warehouse },
  { label: "ME", path: "/me", Icon: User },
];

export function BottomTabs() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 max-w-[440px] mx-auto"
      style={{
        backgroundColor: "rgba(242,238,232,0.85)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderTop: "1px solid rgba(42,8,24,0.06)",
      }}
    >
      <div className="flex items-center justify-around" style={{ height: "64px", paddingTop: "8px", paddingBottom: "4px" }}>
        {tabs.map((tab) => {
          const isActive =
            tab.path === "/home"
              ? location.pathname === "/" || location.pathname === "/home"
              : location.pathname === tab.path ||
                (tab.path === "/greenhouse" && location.pathname === "/journal");
          
          const { Icon } = tab;
          
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className="flex flex-col items-center justify-center gap-1 transition-all duration-200 active:scale-90"
              style={{
                opacity: isActive ? 1 : 0.35,
                padding: "6px 12px",
                borderRadius: "16px",
                backgroundColor: isActive ? "#4F0C28" : "transparent",
              }}
            >
              <Icon
                className="w-5 h-5"
                strokeWidth={2}
                style={{ color: isActive ? "#F2EEE8" : "#2A0818" }}
              />
              <span
                style={{
                  fontFamily: "var(--unfurl-font-mono)",
                  fontSize: "10px",
                  fontWeight: 500,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase" as const,
                  color: isActive ? "#F2EEE8" : "#2A0818",
                }}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
      {/* Safe area for iOS home indicator */}
      <div style={{ height: "env(safe-area-inset-bottom, 34px)", backgroundColor: "rgba(242,238,232,0.85)" }} />
    </nav>
  );
}
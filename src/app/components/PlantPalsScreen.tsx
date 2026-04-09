import React, { useState } from "react";
  import { useNavigate } from "react-router";
  import { motion } from "motion/react";
  import { ArrowLeft, Leaf } from "lucide-react";
  import { BottomTabs } from "./BottomTabs";

  interface PalEvent {
    id: string;
    name: string;
    avatar: string;
    type: "achievement" | "milestone" | "new_plant" | "streak" | "quote";
    text: string;
    accent: string;
    timestamp: string;
    reacted: boolean;
  }

  const mockFeed: PalEvent[] = [
    {
      id: "f1",
      name: "Luna",
      avatar: "L",
      type: "achievement",
      text: "earned 'Recovery Specialist' — saved a wilting Peace Lily",
      accent: "#4F0C28",
      timestamp: "2h ago",
      reacted: false,
    },
    {
      id: "f2",
      name: "Jake",
      avatar: "J",
      type: "milestone",
      text: "Monstera hit Glowing for 14 days straight",
      accent: "#BAD797",
      timestamp: "5h ago",
      reacted: false,
    },
    {
      id: "f3",
      name: "Maya",
      avatar: "M",
      type: "new_plant",
      text: "added a Fiddle Leaf Fig to their collection",
      accent: "#5C3A2E",
      timestamp: "1d ago",
      reacted: false,
    },
    {
      id: "f4",
      name: "Tom",
      avatar: "T",
      type: "streak",
      text: "is on a 50-day streak",
      accent: "#A3B4D4",
      timestamp: "1d ago",
      reacted: false,
    },
    {
      id: "f5",
      name: "Luna",
      avatar: "L",
      type: "quote",
      text: "Snake Plant says: \"Three new shoots. I barely tried.\"",
      accent: "#B91C3A",
      timestamp: "2d ago",
      reacted: false,
    },
  ];

  export function PlantPalsScreen() {
    const navigate = useNavigate();
    const [feed, setFeed] = useState(mockFeed);

    const handleReact = (id: string) => {
      setFeed((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, reacted: !item.reacted } : item
        )
      );
    };

    return (
      <div
        className="min-h-screen max-w-[440px] mx-auto"
        style={{
          backgroundColor: "#F2EEE8",
          paddingTop: "54px",
          paddingBottom: "120px",
        }}
      >
        {/* Header */}
        <div className="px-5 flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
            style={{ backgroundColor: "rgba(42,8,24,0.06)" }}
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={1.5} style={{ color: "#2A0818" }}
  />
          </button>
          <div>
            <h1
              style={{
                fontFamily: "var(--unfurl-font-display)",
                fontSize: "24px",
                fontWeight: 600,
                color: "#2A0818",
                lineHeight: 1.1,
              }}
            >
              Plant Pals
            </h1>
            <p
              className="mt-0.5"
              style={{
                fontFamily: "var(--unfurl-font-body)",
                fontStyle: "italic",
                fontSize: "13px",
                fontWeight: 400,
                color: "rgba(42,8,24,0.4)",
              }}
            >
              Postcards from friends' gardens
            </p>
          </div>
        </div>

        {/* Feed */}
        <div className="px-5 space-y-3">
          {feed.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + i * 0.06 }}
              className="p-4"
              style={{
                borderRadius: "16px",
                backgroundColor: "#F2EEE8",
                border: "1px solid rgba(0,0,0,0.06)",
              }}
            >
              <div className="flex items-start gap-3">
                {/* Avatar */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: `${item.accent}15`,
                    fontFamily: "var(--unfurl-font-display)",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: item.accent,
                  }}
                >
                  {item.avatar}
                </div>

                <div className="flex-1 min-w-0">
                  <p style={{
                    fontFamily: "var(--unfurl-font-body)",
                    fontSize: "14px",
                    fontWeight: 400,
                    color: "#2A0818",
                    lineHeight: 1.5,
                  }}>
                    <span style={{ fontWeight: 600 }}>{item.name}</span>{" "}
                    {item.text}
                  </p>

                  <p
                    className="mt-1"
                    style={{
                      fontFamily: "var(--unfurl-font-mono)",
                      fontSize: "10px",
                      fontWeight: 500,
                      letterSpacing: "2px",
                      textTransform: "uppercase" as const,
                      color: "rgba(42,8,24,0.6)",
                    }}
                  >
                    {item.timestamp}
                  </p>

                  <div className="flex items-center gap-3 mt-2.5">
                    <button
                      onClick={() => handleReact(item.id)}
                      className="flex items-center gap-1.5 transition-transform active:scale-[0.95]"
                      style={{
                        borderRadius: "50px",
                        padding: "5px 12px",
                        backgroundColor: item.reacted ? "rgba(186,215,151,0.15)" : "rgba(42,8,24,0.04)",
                        border: item.reacted ? "1px solid rgba(186,215,151,0.3)" : "1px solid rgba(0,0,0,0.06)",
                      }}
                    >
                      <Leaf className="w-3 h-3" strokeWidth={1.5} style={{ color: 
  item.reacted ? "#5C3A2E" : "rgba(42,8,24,0.3)" }} />
                      <span
                        style={{
                          fontFamily: "var(--unfurl-font-mono)",
                          fontSize: "10px",
                          fontWeight: 500,
                          letterSpacing: "1px",
                          textTransform: "uppercase" as const,
                          color: item.reacted ? "#5C3A2E" : "rgba(42,8,24,0.6)",
                        }}
                      >
                        Nice!
                      </span>
                    </button>

                    <button
                      onClick={() => navigate("/greenhouse")}
                      style={{
                        fontFamily: "var(--unfurl-font-mono)",
                        fontSize: "10px",
                        fontWeight: 500,
                        letterSpacing: "1.5px",
                        textTransform: "uppercase" as const,
                        color: "#4F0C28",
                      }}
                    >
                      Visit
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="px-5 mt-8 text-center">
          <p style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "2px",
            textTransform: "uppercase" as const,
            color: "rgba(42,8,24,0.2)",
          }}>
            4 of 20 connections
          </p>
        </div>

        <BottomTabs />
      </div>
    );
  }
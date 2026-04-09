import React, { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";

const screens = [
  {
    title: "unfurl",
    subtitle: "Tend daily. Watch it unfurl.",
    bg: "#2A0818",
    textColor: "#F2EEE8",
    ctaLabel: "Let's go",
    ctaBg: "#BAD797",
    ctaColor: "#2A0818",
  },
  {
    title: "Add your\nfirst plant",
    subtitle: "Search or browse to pick a plant. You can always add more later.",
    bg: "#4F0C28",
    textColor: "#F2EEE8",
    ctaLabel: "Next",
    ctaBg: "#BAD797",
    ctaColor: "#2A0818",
  },
  {
    title: "Set your\nrhythm",
    subtitle: "We'll remind you when it's time to tend. Daily, every other day, or weekly.",
    bg: "#5C3A2E",
    textColor: "#F2EEE8",
    ctaLabel: "Start tending",
    ctaBg: "#BAD797",
    ctaColor: "#2A0818",
  },
];

function LeafDecoration({ light }: { light: boolean }) {
  const c = light ? "#FFFFFF" : "#F2EEE8";
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 390 844"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M320 200 Q280 300 200 380 Q150 320 180 220 Q220 140 320 200Z"
        fill={c}
        opacity="0.06"
      />
      <path
        d="M70 500 Q120 420 200 440 Q180 520 100 560 Q60 570 70 500Z"
        fill={c}
        opacity="0.04"
      />
      <path
        d="M300 600 Q340 550 350 480 Q380 530 360 600 Q330 650 300 600Z"
        fill={c}
        opacity="0.035"
      />
    </svg>
  );
}

export function OnboardingScreen() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(0);
  const navigate = useNavigate();

  const screen = screens[index];
  const isLast = index === screens.length - 1;
  const isFirst = index === 0;

  const goNext = () => {
    if (isLast) {
      navigate("/auth");
    } else {
      setDir(1);
      setIndex((i) => i + 1);
    }
  };

  const handleDragEnd = (
    _: any,
    info: { offset: { x: number }; velocity: { x: number } }
  ) => {
    if (
      (info.offset.x < -50 || info.velocity.x < -500) &&
      index < screens.length - 1
    ) {
      setDir(1);
      setIndex((i) => i + 1);
    } else if ((info.offset.x > 50 || info.velocity.x > 500) && index > 0) {
      setDir(-1);
      setIndex((i) => i - 1);
    }
  };

  return (
    <AnimatePresence mode="wait" custom={dir}>
      <motion.div
        key={index}
        custom={dir}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        onDragEnd={handleDragEnd}
        className="min-h-screen max-w-md mx-auto flex flex-col items-center justify-between px-5 relative overflow-hidden select-none"
        style={{
          backgroundColor: screen.bg,
          paddingTop: "54px",
          paddingBottom: "48px",
        }}
      >
        <LeafDecoration light={true} />

        {/* Skip */}
        <div className="w-full flex justify-end relative z-10">
          {!isLast && (
            <button
              onClick={() => navigate("/auth")}
              style={{
                fontFamily: "var(--unfurl-font-mono)",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "2px",
                textTransform: "uppercase" as const,
                color: "rgba(242,238,232,0.35)",
              }}
            >
              Skip
            </button>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center text-center relative z-10">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <p
              className="whitespace-pre-line"
              style={{
                fontFamily: "var(--unfurl-font-display)",
                fontSize: isFirst ? "48px" : "36px",
                fontWeight: isFirst ? 500 : 600,
                color: screen.textColor,
                lineHeight: 1.05,
              }}
            >
              {screen.title}
            </p>
          </motion.div>

          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.4 }}
            className="mt-4 max-w-xs"
            style={{
              fontFamily: "var(--unfurl-font-body)",
              fontStyle: "italic",
              fontSize: "14px",
              fontWeight: 400,
              color: "rgba(242,238,232,0.55)",
              lineHeight: 1.6,
            }}
          >
            {screen.subtitle}
          </motion.p>
        </div>

        {/* Bottom */}
        <div className="w-full flex flex-col items-center gap-5 relative z-10">
          {/* Progress dots */}
          <div className="flex gap-2">
            {screens.map((_, i) => (
              <div
                key={i}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === index ? "24px" : "6px",
                  height: "6px",
                  backgroundColor:
                    i === index
                      ? screen.textColor
                      : "rgba(242,238,232,0.25)",
                }}
              />
            ))}
          </div>

          {/* CTA */}
          <motion.button
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35 }}
            onClick={goNext}
            className="w-full transition-transform active:scale-[0.97]"
            style={{
              borderRadius: "50px",
              padding: "14px 24px",
              backgroundColor: screen.ctaBg,
              color: screen.ctaColor,
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            {screen.ctaLabel}
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
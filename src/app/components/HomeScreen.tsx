import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, Check, X, Flame, Leaf } from "lucide-react";
import { MoodPill } from "./MoodPill";
import { PlantIcon } from "./PlantIcon";
import { BottomTabs } from "./BottomTabs";
import { MoodHistoryBar } from "./MoodHistoryBar";
import { usePlants } from "./PlantStore";
import { LevelUpCelebration, UnfurlMomentCelebration } from "./GamificationWidgets";
import { getStoredUser } from "./authStore";
import { moodConfig, getWorstMood, type Mood, type PlantEntry } from "./plantData";

function getGreeting(): string {
  const h = new Date().getHours();
  if (h >= 5 && h < 8) return "Early morning";
  if (h >= 8 && h < 12) return "Good morning";
  if (h >= 12 && h < 17) return "Good afternoon";
  if (h >= 17 && h < 21) return "Good evening";
  return "Late night";
}

function getSeason(): { name: string; tip: string } {
  const m = new Date().getMonth();
  if (m >= 2 && m <= 4) return { name: "SPRING", tip: "Growth season \u2014 watch for new leaves" };
  if (m >= 5 && m <= 7) return { name: "SUMMER", tip: "Peak growth \u2014 increase watering frequency" };
  if (m >= 8 && m <= 10) return { name: "AUTUMN", tip: "Prepare for dormancy \u2014 reduce feeding" };
  return { name: "WINTER", tip: "Rest period \u2014 reduce watering, increase humidity" };
}

const moodHistoryMock: Record<string, Mood[]> = {
  "1": ["settled","settled","glowing","glowing","glowing","glowing","glowing"],
  "2": ["settled","parched","parched","wilting","wilting","wilting","wilting"],
  "3": ["settled","settled","settled","settled","settled","settled","settled"],
  "4": ["settled","settled","parched","parched","parched","parched","parched"],
  "5": ["settled","settled","settled","settled","settled","settled","settled"],
  "6": ["settled","dormant","dormant","dormant","dormant","dormant","dormant"],
};

const dailyFacts = [
  "Bright indirect light means about 10,000\u201320,000 lux. Your reading nook is probably perfect.",
  "Bottom-watering ensures the entire root ball gets evenly moist. Top-watering can create dry pockets.",
  "Yellow leaves near the bottom = overwatering. Yellow at the top = underwatering. Location matters.",
  "Monstera leaves develop holes \u2014 called fenestrations \u2014 to let wind pass through without snapping the leaf.",
  "Snake plants perform CAM photosynthesis \u2014 they open their pores at night instead of during the day.",
  "Touch the soil 2 inches down. Still moist? Wait another day.",
  "Most houseplants want less water in winter, more humidity. A pebble tray helps.",
];

function getDailyFact(): string {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  return dailyFacts[dayOfYear % dailyFacts.length];
}

function getMoodHistory(plantId: string): Mood[] {
  return moodHistoryMock[plantId] || ["settled","settled","settled","settled","settled","settled","settled"];
}

function getHeroCard(plants: PlantEntry[], streak: number, latestMoment: any) {
  const wilting = plants.find((p) => p.mood === "wilting");
  if (wilting) return {
    type: "wilting" as const, bg: "#B91C3A", textColor: "#FFFFFF",
    labelColor: "rgba(255,255,255,0.6)", title: `${wilting.nickname} needs you`,
    quote: wilting.personalityQuotes.wilting, cta: "Tend Now \u2192",
    ctaBg: "rgba(255,255,255,0.2)", ctaColor: "#FFFFFF", plantId: wilting.id,
  };

  const parched = plants.find((p) => p.mood === "parched");
  if (parched) return {
    type: "parched" as const, bg: "#5C3A2E", textColor: "#F2EEE8",
    labelColor: "rgba(242,238,232,0.6)", title: `${parched.nickname} is thirsty`,
    quote: parched.personalityQuotes.parched, cta: "Water \u2192",
    ctaBg: "rgba(242,238,232,0.15)", ctaColor: "#F2EEE8", plantId: parched.id,
  };

  if (latestMoment) return {
    type: "moment" as const, bg: "#4F0C28", textColor: "#FFFFFF",
    labelColor: "rgba(255,255,255,0.6)", title: latestMoment.title,
    quote: latestMoment.content.length > 90 ? latestMoment.content.slice(0, 87) + "\u2026" : latestMoment.content,
    cta: "See Moment \u2192", ctaBg: "rgba(255,255,255,0.2)", ctaColor: "#FFFFFF", plantId: null,
  };

  if (streak > 0 && [7,14,30,50,100].includes(streak)) return {
    type: "streak" as const, bg: "#BAD797", textColor: "#2A0818",
    labelColor: "rgba(42,8,24,0.5)", title: `${streak}-day streak`,
    quote: `You've shown up for your plants ${streak} days in a row. That's not luck \u2014 that's who you are now.`,
    cta: null, ctaBg: null, ctaColor: null, plantId: null,
  };

  const glowing = plants.find((p) => p.mood === "glowing");
  if (glowing) return {
    type: "glowing" as const, bg: "#4F0C28", textColor: "#FFFFFF",
    labelColor: "rgba(255,255,255,0.6)", title: `${glowing.nickname} is glowing`,
    quote: glowing.personalityQuotes.glowing, cta: null, ctaBg: null, ctaColor: null,
    plantId: glowing.id,
  };

  return {
    type: "fact" as const, bg: "rgba(42,8,24,0.04)", textColor: "#2A0818",
    labelColor: "rgba(42,8,24,0.4)", title: "Reading the Leaves",
    quote: getDailyFact(), cta: null, ctaBg: null, ctaColor: null, plantId: null,
  };
}

export function HomeScreen() {
  const navigate = useNavigate();
  const { plants, moments, gamification, pendingUnfurlMoment, dispatch } = usePlants();
  const user = getStoredUser();
  const [showStreakSheet, setShowStreakSheet] = useState(false);

  const season = getSeason();
  const latestMoment = moments.length > 0 ? moments[0] : null;
  const hero = useMemo(() => getHeroCard(plants, gamification.streak, latestMoment), [plants, gamification.streak, latestMoment]);
  const allTended = plants.every((p) => p.daysSinceWatered === 0);

  const atmosphereGradient = useMemo(() => {
    if (plants.length === 0) return `linear-gradient(180deg, rgba(186,215,151,0.06) 0%, #F2EEE8 35%)`;
    const worst = getWorstMood(plants);
    const c = moodConfig[worst].bgFull;
    const r = parseInt(c.slice(1, 3), 16);
    const g = parseInt(c.slice(3, 5), 16);
    const b = parseInt(c.slice(5, 7), 16);
    return `linear-gradient(180deg, rgba(${r},${g},${b},0.08) 0%, #F2EEE8 40%)`;
  }, [plants]);

  const streakDays = useMemo(() => {
    const days: { label: string; tended: boolean }[] = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
      days.push({
        label: d.toLocaleDateString("en-US",{weekday:"short"}).slice(0,2).toUpperCase(),
        tended: gamification.activeDays.includes(key),
      });
    }
    return days;
  }, [gamification.activeDays]);

  return (
    <div className="min-h-screen max-w-[440px] mx-auto" style={{ background: atmosphereGradient, paddingTop: "54px", paddingBottom: "120px", WebkitOverflowScrolling: "touch" }}>

      {/* 1. Header */}
      <div className="px-5 flex items-center justify-between">
        <motion.p initial={{ opacity:0,x:-8 }} animate={{ opacity:1,x:0 }} transition={{ duration:0.35 }}
          style={{ fontFamily:"var(--unfurl-font-display)", fontSize:"28px", fontWeight:600, color:"#4F0C28", lineHeight:1 }}>
          unfurl
        </motion.p>
        <motion.button initial={{ opacity:0,x:8 }} animate={{ opacity:1,x:0 }} transition={{ duration:0.35 }}
          onClick={() => setShowStreakSheet(true)}
          className="flex items-center gap-1.5 transition-transform active:scale-[0.95]"
          style={{ borderRadius:"50px", padding:"6px 14px", backgroundColor:"#2A0818" }}>
          <Flame className="w-3 h-3" style={{ color:"#BAD797" }} />
          <span style={{ fontFamily:"var(--unfurl-font-mono)", fontSize:"10px", fontWeight:500, color:"#F2EEE8", letterSpacing:"1px" }}>
            {gamification.streak}
          </span>
        </motion.button>
      </div>

      {/* 2. Greeting */}
      <div className="px-5 mt-2">
        <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.08, duration:0.4 }}
          style={{ fontFamily:"var(--unfurl-font-body)", fontStyle:"italic", fontSize:"15px", fontWeight:400, color:"rgba(42,8,24,0.4)", lineHeight:1.4 }}>
            {getGreeting()}{user ? `, ${user.name}` : ""}
          </motion.p>
      </div>

      {/* 3. Season Bar */}
      <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.12 }}
        className="mx-5 mt-4 flex items-center justify-center"
        style={{ height:"32px", borderRadius:"8px", backgroundColor:"rgba(42,8,24,0.04)" }}>
        <p style={{ fontFamily:"var(--unfurl-font-mono)", fontSize:"8px", fontWeight:500, letterSpacing:"2px", textTransform:"uppercase" as const, color:"rgba(42,8,24,0.3)", textAlign:"center" }}>
          {season.name} • {season.tip}
        </p>
      </motion.div>

      {/* 4. Hero Card */}
      <div className="px-5 mt-5">
        <motion.div initial={{ opacity:0,y:12 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.18, duration:0.4 }}
          className="overflow-hidden" style={{ borderRadius:"16px", backgroundColor:hero.bg, padding:"18px" }}>
          <p style={{ fontFamily:"var(--unfurl-font-mono)", fontSize:"8px", fontWeight:500, letterSpacing:"2px", textTransform:"uppercase" as const, color:hero.labelColor, marginBottom:"6px" }}>
            {hero.type==="fact"?"DAILY DROP":hero.type==="streak"?"STREAK MILESTONE":hero.type==="moment"?"UNFURL MOMENT":hero.type.toUpperCase()}
          </p>
          <h3 style={{ fontFamily:"var(--unfurl-font-display)", fontSize:"18px", fontWeight:600, color:hero.textColor, lineHeight:1.2 }}>
            {hero.title}
          </h3>
          <p className="mt-2" style={{ fontFamily:"var(--unfurl-font-body)", fontStyle:hero.type==="fact"?"normal":"italic", fontSize:"14px", fontWeight:400, color:hero.type==="fact"?"rgba(42,8,24,0.55)":`${hero.textColor}99`, lineHeight:1.6 }}>
            {hero.type!=="fact"&&"\u201C"}{hero.quote}{hero.type!=="fact"&&"\u201D"}
          </p>
          {hero.cta && (
            <button onClick={() => { if(hero.plantId) navigate(`/plant/${hero.plantId}/tend`); else if(hero.type==="moment") navigate("/greenhouse"); }}
              className="mt-3 transition-transform active:scale-[0.97]"
              style={{ borderRadius:"50px", padding:"10px 24px", backgroundColor:hero.ctaBg!, color:hero.ctaColor!, fontFamily:"var(--unfurl-font-body)", fontSize:"14px", fontWeight:600 }}>
              {hero.cta}
            </button>
          )}
        </motion.div>
      </div>

      {/* 5. Quick Tend Row */}
      <div className="px-5 mt-6">
        <motion.div initial={{ opacity:0,y:8 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.25 }}>
          <p className="mb-3" style={{ fontFamily:"var(--unfurl-font-mono)", fontSize:"8px", fontWeight:500, letterSpacing:"2px", textTransform:"uppercase" as const, color:"rgba(42,8,24,0.35)" }}>
            Quick Tend
          </p>
          {allTended ? (
            <div className="flex items-center justify-center gap-2" style={{ height:"56px" }}>
              <Check className="w-4 h-4" strokeWidth={2} style={{ color:"#BAD797" }} />
              <span style={{ fontFamily:"var(--unfurl-font-mono)", fontSize:"10px", fontWeight:500, letterSpacing:"1.5px", textTransform:"uppercase" as const, color:"rgba(42,8,24,0.35)" }}>
                All tended today
              </span>
            </div>
          ) : (
            <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-1" style={{ height:"56px" }}>
              {plants.map((plant, i) => {
                const isTended = plant.daysSinceWatered === 0;
                const mood = moodConfig[plant.mood];
                return (
                  <motion.button key={plant.id} initial={{ opacity:0,scale:0.85 }} animate={{ opacity:1,scale:1 }} transition={{ delay:0.28+i*0.04 }}
                    onClick={() => navigate(`/plant/${plant.id}/tend`)}
                    className="flex flex-col items-center shrink-0 relative" style={{ opacity:isTended?0.4:1 }}>
                    <div className="relative flex items-center justify-center"
                      style={{ width:"44px", height:"44px", borderRadius:"50%", border:isTended?`2px solid rgba(42,8,24,0.08)`:`2px solid ${mood.color}`, backgroundColor:"#F2EEE8" }}>
                      {!isTended && (
                        <motion.div animate={{ scale:[1,1.15,1], opacity:[0.8,0,0.8] }} transition={{ duration:2, repeat:Infinity, ease:"easeInOut" }}
                            className="absolute inset-0 rounded-full" style={{ border:`2px solid ${mood.color}` }} />
                      )}
                      <PlantIcon className="w-6 h-6" />
                      {isTended && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full flex items-center justify-center" style={{ backgroundColor:"#BAD797" }}>
                          <Check className="w-2 h-2" strokeWidth={3} style={{ color:"#2A0818" }} />
                        </div>
                      )}
                    </div>
                    <span className="mt-1" style={{ fontFamily:"var(--unfurl-font-mono)", fontSize:"8px", fontWeight:500, letterSpacing:"1px", textTransform:"uppercase" as const, color:"rgba(42,8,24,0.4)", maxWidth:"52px", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                      {plant.nickname}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>

      {/* 6. Plant Cards */}
      <div className="px-5 mt-6">
        <motion.div initial={{ opacity:0,y:8 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.32 }}>
          <div className="flex items-center justify-between mb-3">
            <p style={{ fontFamily:"var(--unfurl-font-mono)", fontSize:"8px", fontWeight:500, letterSpacing:"2px", textTransform:"uppercase" as const, color:"rgba(42,8,24,0.35)" }}>
              Your Plants
            </p>
            <button onClick={() => navigate("/plants")} className="flex items-center gap-1 min-h-[44px] transition-transform active:scale-[0.97]">
              <span style={{ fontFamily:"var(--unfurl-font-mono)", fontSize:"8px", fontWeight:500, letterSpacing:"2px", textTransform:"uppercase" as const, color:"#4F0C28" }}>View all</span>
              <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.5} style={{ color:"rgba(79,12,40,0.55)" }} />
            </button>
          </div>
          <div className="space-y-3">
            {plants.slice(0,5).map((plant, i) => (
              <motion.button key={plant.id} initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.36+i*0.05 }}
                onClick={() => navigate(`/plant/${plant.id}`)}
                className="w-full text-left transition-transform active:scale-[0.97]"
                style={{ borderRadius:"16px", backgroundColor:"#F2EEE8", border:"1px solid rgba(0,0,0,0.06)", padding:"14px" }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor:moodConfig[plant.mood].bg }}>
                    <PlantIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p style={{ fontFamily:"var(--unfurl-font-display)", fontSize:"16px", fontWeight:600, color:"#2A0818", lineHeight:1.2 }}>{plant.nickname}</p>
                    <p className="mt-0.5" style={{ fontFamily:"var(--unfurl-font-body)", fontSize:"11px", fontWeight:400, color:"rgba(42,8,24,0.35)" }}>{plant.latinName}</p>
                  </div>
                  <div className="shrink-0"><MoodPill mood={plant.mood} /></div>
                </div>
                <MoodHistoryBar moodHistory={getMoodHistory(plant.id)} className="mt-2.5" />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* 7. Plant Pals Card */}
      <div className="px-5 mt-6">
        <motion.button initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.5 }}
          onClick={() => navigate("/plant-pals")}
          className="w-full p-4 text-left transition-transform active:scale-[0.97]"
          style={{ borderRadius:"16px", backgroundColor:"rgba(79,12,40,0.06)", border:"1px solid rgba(0,0,0,0.06)" }}>
          <div className="flex items-center gap-3">
            <Leaf className="w-5 h-5" style={{ color:"#BAD797" }} />
            <div>
              <p style={{ fontFamily:"var(--unfurl-font-body)", fontSize:"14px", fontWeight:600, color:"#2A0818" }}>
                2 friends had plant moments today
              </p>
              <p className="mt-0.5" style={{ fontFamily:"var(--unfurl-font-mono)", fontSize:"8px", fontWeight:500, letterSpacing:"2px", textTransform:"uppercase" as const, color:"#4F0C28" }}>
                View Plant Pals &rarr;
              </p>
            </div>
          </div>
        </motion.button>
      </div>

      <BottomTabs />
      <LevelUpCelebration />

      {/* Unfurl Moment Celebration */}
      {pendingUnfurlMoment && (
        <UnfurlMomentCelebration
          title={pendingUnfurlMoment.title}
          description={pendingUnfurlMoment.trigger}
          quote={pendingUnfurlMoment.content.length > 120 ? pendingUnfurlMoment.content.slice(0, 117) + "\u2026" : pendingUnfurlMoment.content}
          onSave={() => { dispatch({ type: "DISMISS_UNFURL_MOMENT" }); navigate("/greenhouse"); }}
          onDismiss={() => dispatch({ type: "DISMISS_UNFURL_MOMENT" })}
        />
      )}

      {/* Streak Sheet */}
      <AnimatePresence>
        {showStreakSheet && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 z-50 flex items-end justify-center"
            style={{ backgroundColor:"rgba(42,8,24,0.3)" }}
            onClick={() => setShowStreakSheet(false)}>
            <motion.div initial={{ y:300,opacity:0 }} animate={{ y:0,opacity:1 }} exit={{ y:300,opacity:0 }}
              transition={{ type:"spring", damping:25, stiffness:300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[440px] relative"
              style={{ borderRadius:"16px 16px 0 0", backgroundColor:"#F2EEE8", padding:"24px 24px 48px" }}>
              <div className="w-9 h-1.5 rounded-full mx-auto mb-6" style={{ backgroundColor:"rgba(42,8,24,0.12)" }} />
              <button onClick={() => setShowStreakSheet(false)}
                className="absolute top-6 right-6 w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor:"rgba(42,8,24,0.06)" }}>
                <X className="w-4 h-4" strokeWidth={1.5} style={{ color:"#2A0818" }} />
              </button>
              <div className="text-center mb-6">
                <Flame className="w-8 h-8 mx-auto" style={{ color:"#4F0C28" }} />
                <p className="mt-2" style={{ fontFamily:"var(--unfurl-font-display)", fontSize:"48px", fontWeight:600, color:"#2A0818", lineHeight:1 }}>
                  {gamification.streak}
                </p>
                <p className="mt-1" style={{ fontFamily:"var(--unfurl-font-mono)", fontSize:"8px", fontWeight:500, letterSpacing:"2px", textTransform:"uppercase" as const, color:"rgba(42,8,24,0.35)" }}>
                  Day streak
                </p>
              </div>
              <div className="flex gap-3 mb-6">
                {[{val:gamification.longestStreak,label:"Longest"},{val:1,label:"Freezes left"}].map(({val,label}) => (
                  <div key={label} className="flex-1 p-3 text-center" style={{ borderRadius:"12px", backgroundColor:"rgba(42,8,24,0.04)" }}>
                    <p style={{ fontFamily:"var(--unfurl-font-display)", fontSize:"24px", fontWeight:600, color:"#2A0818", lineHeight:1 }}>{val}</p>
                    <p className="mt-1" style={{ fontFamily:"var(--unfurl-font-mono)", fontSize:"8px", fontWeight:500, letterSpacing:"2px", textTransform:"uppercase" as const, color:"rgba(42,8,24,0.35)" }}>{label}</p>
                  </div>
                ))}
              </div>
              <p className="mb-3" style={{ fontFamily:"var(--unfurl-font-mono)", fontSize:"8px", fontWeight:500, letterSpacing:"2px", textTransform:"uppercase" as const, color:"rgba(42,8,24,0.35)" }}>
                This week
              </p>
              <div className="flex gap-2">
                {streakDays.map((day, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5 p-2"
                    style={{ borderRadius:"12px", backgroundColor:day.tended?"rgba(186,215,151,0.12)":"rgba(42,8,24,0.04)" }}>
                    <span style={{ fontFamily:"var(--unfurl-font-mono)", fontSize:"8px", fontWeight:500, letterSpacing:"1px", color:"rgba(42,8,24,0.3)" }}>
                      {day.label}
                    </span>
                    {day.tended ? (
                      <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor:"#BAD797" }}>
                        <Check className="w-3 h-3" strokeWidth={3} style={{ color:"#2A0818" }} />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full" style={{ backgroundColor:"rgba(42,8,24,0.06)" }} />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
import { motion, useAnimationFrame, useMotionValue, useTransform } from "framer-motion";
import { useState } from "react";

interface CreditItem {
  role: string;
  name: string;
}

const CREDITS: CreditItem[] = [
  { role: "Directed by", name: "Rudra Prasad Sahu" },
  { role: "Produced by", name: "Rudra Prasad Sahu" },
  { role: "Code written by", name: "Rudra Prasad Sahu" },
  { role: "Designed by", name: "Rudra Prasad Sahu" },
  { role: "Stickman choreography", name: "Rudra Prasad Sahu" },
  { role: "Bugs introduced by", name: "Rudra Prasad Sahu" },
  { role: "Bugs fixed by", name: "Also Rudra Prasad Sahu" },
  { role: "UI / UX consultation", name: "Rudra Prasad Sahu" },
  { role: "QA & testing", name: "Rudra (on localhost)" },
  { role: "Executive producer", name: "Rudra Prasad Sahu" },
  { role: "Coffee & morale", name: "Rudra Prasad Sahu" },
  { role: "No stickmen were harmed", name: "During the making of this site" },
];

const CYCLE_DURATION_MS = 24000;

/** Theater-style scrolling credits footer with seamless loop and hover pause. */
export default function CreditsFooter() {
  const [isPaused, setIsPaused] = useState(false);
  const progress = useMotionValue(0);
  const y = useTransform(progress, (value) => `${value}%`);

  useAnimationFrame((_, delta) => {
    if (isPaused) return;
    const step = (50 / CYCLE_DURATION_MS) * delta;
    let next = progress.get() - step;
    if (next <= -50) {
      next += 50;
    }
    progress.set(next);
  });

  const renderTrack = (keyPrefix: string) => (
    <div className="flex flex-col items-center gap-10 pb-10">
      {CREDITS.map((item, idx) => (
        <div key={`${keyPrefix}-${idx}`} className="text-center font-display font-normal px-6">
          <p className="text-sm text-[#FAF8F5]/75">{item.role}</p>
          <p className="text-lg text-[#FAF8F5]">{item.name}</p>
        </div>
      ))}
    </div>
  );

  return (
    <footer
      className="relative w-full h-48 mb-[60px] overflow-hidden bg-[#262626] text-[#FAF8F5] select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Top & bottom edge fade masks */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-12 z-10 bg-gradient-to-b from-[#262626] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 z-10 bg-gradient-to-t from-[#262626] to-transparent" />

      {/* Seamless scrolling credits track */}
      <motion.div style={{ y }} className="flex flex-col items-center will-change-transform">
        {renderTrack("a")}
        {renderTrack("b")}
      </motion.div>
    </footer>
  );
}

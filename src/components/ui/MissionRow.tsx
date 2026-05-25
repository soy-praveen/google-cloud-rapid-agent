import { Check, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";
import type { Mission } from "@/types/dashboard";
import { cn } from "@/lib/cn";

type MissionRowProps = {
  mission: Mission;
  isFeatured?: boolean;
  onToggle: (missionId: string) => void;
};

export function MissionRow({ mission, isFeatured = false, onToggle }: MissionRowProps) {
  return (
    <div className="relative">
      {isFeatured ? (
        <span className="absolute -left-5 top-1/2 z-10 h-8 w-8 -translate-y-1/2 rounded-full border-[3px] border-ink bg-neon" />
      ) : null}
      <motion.div
        layout
        whileHover={{ rotate: isFeatured ? -0.35 : 0, x: 2, y: 2 }}
        className={cn(
          "grid min-h-[74px] grid-cols-[auto_1fr_auto] items-center gap-4 rounded-doodle-sm border-[3px] border-ink bg-panel-white px-4 py-3 transition-colors",
          isFeatured ? "shadow-hard" : "",
          mission.completed ? "border-outline-olive bg-paper/80 text-muted-ink" : "",
        )}
      >
        <button
          type="button"
          aria-label={`${mission.completed ? "Mark incomplete" : "Mark complete"}: ${mission.title}`}
          aria-pressed={mission.completed}
          onClick={() => onToggle(mission.id)}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-[0.55rem] border-[3px] border-ink bg-panel-white transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-neon/40",
            mission.completed ? "bg-neon text-neon-dark" : "hover:bg-neon",
          )}
        >
          {mission.completed ? <Check aria-hidden size={22} strokeWidth={3} /> : null}
        </button>
        <div className="min-w-0">
          <p
            className={cn(
              "font-body text-base font-extrabold leading-snug text-ink",
              mission.completed ? "text-muted-ink line-through decoration-2" : "",
            )}
          >
            {mission.title}
          </p>
        </div>
        <span className="whitespace-nowrap font-body text-sm font-extrabold text-neon-dark">
          +{mission.xp} XP
        </span>
      </motion.div>
      {mission.coachNote ? (
        <div className="ml-8 mt-3 flex items-center gap-2 text-xs font-bold text-neon-dark sm:ml-14">
          <ChevronUp aria-hidden size={18} strokeWidth={3} />
          <span className="rounded-doodle-sm border border-line-soft bg-neon/20 px-3 py-1">
            {mission.coachNote}
          </span>
        </div>
      ) : null}
    </div>
  );
}

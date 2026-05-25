import { motion } from "framer-motion";
import type { SkillTreeNode as SkillTreeNodeType } from "@/types/skillTree";
import { cn } from "@/lib/cn";

type SkillTreeNodeProps = {
  node: SkillTreeNodeType;
  selected: boolean;
  size?: "sm" | "lg";
  onSelect: (nodeId: string) => void;
};

export function SkillTreeNode({
  node,
  selected,
  size = "lg",
  onSelect,
}: SkillTreeNodeProps) {
  const Icon = node.icon;
  const isLocked = node.status === "locked";
  const progress = node.progress ?? 0;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(node.id)}
      whileHover={{ y: isLocked ? 0 : -3, rotate: isLocked ? 0 : -1 }}
      whileTap={{ scale: isLocked ? 1 : 0.96 }}
      className="group flex flex-col items-center gap-3 outline-none"
      aria-pressed={selected}
    >
      <span
        className={cn(
          "relative flex items-center justify-center rounded-full border-[4px] border-ink shadow-hard transition-transform",
          size === "lg" ? "h-28 w-28" : "h-24 w-24",
          node.status === "completed" ? "bg-neon" : "bg-panel-cream",
          node.status === "locked" ? "bg-paper-muted opacity-80" : "",
          selected ? "ring-4 ring-neon/40" : "",
        )}
      >
        {node.status === "active" ? (
          <span
            className="absolute inset-[-7px] rounded-full border-[8px] border-transparent"
            style={{
              background:
                `conic-gradient(#ccff00 0 ${progress * 3.6}deg, transparent ${progress * 3.6}deg 360deg) border-box`,
              WebkitMask:
                "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
          />
        ) : null}
        <Icon
          aria-hidden
          className={cn(
            "relative z-10 text-ink",
            isLocked ? "text-outline-olive" : "",
          )}
          size={size === "lg" ? 38 : 30}
          strokeWidth={3}
        />
      </span>
      <span
        className={cn(
          "rounded-doodle-sm border-[3px] border-ink bg-panel-cream px-4 py-2 font-body text-base font-extrabold text-ink shadow-hard",
          isLocked ? "text-outline-olive shadow-none" : "",
          selected ? "bg-neon" : "",
        )}
      >
        {node.label}
      </span>
    </motion.button>
  );
}

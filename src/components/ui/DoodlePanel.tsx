import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type DoodlePanelProps = {
  children: ReactNode;
  className?: string;
  tone?: "white" | "cream" | "neon";
  shadow?: "md" | "lg" | "none";
  as?: "article" | "section" | "div";
};

const toneClass = {
  white: "bg-panel-white",
  cream: "bg-panel-cream",
  neon: "bg-neon",
};

const shadowClass = {
  md: "shadow-hard",
  lg: "shadow-hard-lg",
  none: "",
};

export function DoodlePanel({
  children,
  className,
  tone = "white",
  shadow = "lg",
  as = "section",
}: DoodlePanelProps) {
  const Component = motion[as];

  return (
    <Component
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: "easeOut" }}
      className={cn(
        "rounded-doodle border-[3px] border-ink text-ink",
        toneClass[tone],
        shadowClass[shadow],
        className,
      )}
    >
      {children}
    </Component>
  );
}

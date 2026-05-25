import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/cn";

type DoodleButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  children: ReactNode;
  variant?: "primary" | "neutral" | "ghost" | "icon";
  size?: "sm" | "md" | "lg";
};

const variantClass = {
  primary:
    "border-ink bg-neon text-ink shadow-hard hover:bg-neon-dim focus-visible:bg-neon-dim",
  neutral:
    "border-ink bg-paper-muted text-ink shadow-hard hover:bg-neon focus-visible:bg-neon",
  ghost:
    "border-transparent bg-transparent text-ink hover:bg-paper-muted focus-visible:bg-paper-muted",
  icon: "border-ink bg-panel-cream text-ink shadow-hard hover:bg-neon focus-visible:bg-neon",
};

const sizeClass = {
  sm: "min-h-9 px-3 text-sm",
  md: "min-h-12 px-5 text-base",
  lg: "min-h-14 px-6 text-lg",
};

export function DoodleButton({
  children,
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: DoodleButtonProps) {
  return (
    <motion.button
      type={type}
      whileHover={{ x: 2, y: 2 }}
      whileTap={{ x: 5, y: 5 }}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-doodle-sm border-2 font-body font-extrabold outline-none transition-colors focus-visible:ring-4 focus-visible:ring-neon/40 disabled:pointer-events-none disabled:opacity-60",
        "hover:shadow-[2px_2px_0_0_#1b1c12] active:shadow-none",
        variantClass[variant],
        sizeClass[size],
        variant === "icon" ? "aspect-square px-0" : "",
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

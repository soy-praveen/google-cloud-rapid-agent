import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type StatusPillProps = {
  children: ReactNode;
  icon?: ReactNode;
  active?: boolean;
  className?: string;
};

export function StatusPill({
  children,
  icon,
  active = false,
  className,
}: StatusPillProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-10 items-center gap-2 rounded-full border-[3px] border-ink px-4 font-body text-sm font-extrabold text-ink shadow-hard",
        active ? "bg-neon" : "bg-panel-cream",
        className,
      )}
    >
      {icon ? <span className="text-neon-dark">{icon}</span> : null}
      {children}
    </span>
  );
}

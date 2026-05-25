import { cn } from "@/lib/cn";

type CoachAvatarProps = {
  variant?: "coach" | "student";
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeClass = {
  sm: "h-10 w-10",
  md: "h-14 w-14",
  lg: "h-20 w-20",
};

export function CoachAvatar({
  variant = "coach",
  size = "md",
  className,
}: CoachAvatarProps) {
  if (variant === "student") {
    return (
      <div
        aria-label="Student avatar"
        className={cn(
          "relative overflow-hidden rounded-full border-[3px] border-ink bg-[#ffd8b3]",
          sizeClass[size],
          className,
        )}
        role="img"
      >
        <span className="absolute inset-x-2 top-1 h-5 rounded-full bg-ink" />
        <span className="absolute left-1/2 top-4 h-7 w-7 -translate-x-1/2 rounded-full bg-[#9a5b32]" />
        <span className="absolute bottom-0 left-1/2 h-7 w-10 -translate-x-1/2 rounded-t-full bg-[#3a5f67]" />
        <span className="absolute left-4 top-[1.35rem] h-1.5 w-1.5 rounded-full bg-ink" />
        <span className="absolute right-4 top-[1.35rem] h-1.5 w-1.5 rounded-full bg-ink" />
      </div>
    );
  }

  return (
    <div
      aria-label="Coach Spark avatar"
      className={cn(
        "relative overflow-hidden rounded-full border-[3px] border-ink bg-paper-muted shadow-[2px_2px_0_0_#1b1c12]",
        sizeClass[size],
        className,
      )}
      role="img"
    >
      <span className="absolute inset-2 rounded-full border-2 border-ink bg-[#2f3b34]" />
      <span className="absolute left-1/2 top-1/2 h-9 w-10 -translate-x-1/2 -translate-y-1/2 rounded-[0.95rem] border-2 border-ink bg-[#bfc9ba]" />
      <span className="absolute left-[32%] top-[43%] h-2.5 w-2.5 rounded-full border border-ink bg-neon" />
      <span className="absolute right-[32%] top-[43%] h-2.5 w-2.5 rounded-full border border-ink bg-neon" />
      <span className="absolute left-1/2 top-[59%] h-1 w-4 -translate-x-1/2 rounded-full bg-ink" />
      <span className="absolute left-1/2 top-2 h-4 w-[3px] -translate-x-1/2 rounded-full bg-ink" />
      <span className="absolute left-1/2 top-1 h-2 w-2 -translate-x-1/2 rounded-full bg-neon" />
    </div>
  );
}

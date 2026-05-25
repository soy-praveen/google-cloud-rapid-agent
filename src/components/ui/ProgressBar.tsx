import { cn } from "@/lib/cn";

type ProgressBarProps = {
  value: number;
  max: number;
  label?: string;
  className?: string;
  fillTone?: "neon" | "ink";
  showPercentage?: boolean;
};

export function ProgressBar({
  value,
  max,
  label,
  className,
  fillTone = "neon",
  showPercentage = false,
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  return (
    <div className={cn("space-y-2", className)}>
      {label ? (
        <div className="flex items-center justify-between font-body text-sm font-extrabold text-ink">
          <span>{label}</span>
          <span>{percentage}%</span>
        </div>
      ) : null}
      <div
        className="h-8 overflow-hidden rounded-full border-[3px] border-ink bg-panel-cream"
        aria-label={label ?? "Progress"}
        aria-valuemax={max}
        aria-valuemin={0}
        aria-valuenow={value}
        role="progressbar"
      >
        <div
          className={`flex h-full items-center justify-end border-r-[3px] border-ink pr-3 text-sm font-extrabold transition-[width] duration-500 ${
            fillTone === "ink" ? "bg-ink text-paper" : "bg-neon text-ink"
          }`}
          style={{
            width: `${percentage}%`,
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(27,28,18,0.1) 10px, rgba(27,28,18,0.1) 20px)",
          }}
        >
          {showPercentage ? `${percentage}%` : null}
        </div>
      </div>
    </div>
  );
}

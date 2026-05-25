import { cn } from "@/lib/cn";

type SkillChipProps = {
  label: string;
  className?: string;
};

export function SkillChip({ label, className }: SkillChipProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-9 items-center rounded-[0.95rem_0.75rem_1rem_0.65rem] border-[3px] border-ink bg-panel-cream px-4 font-body text-sm font-bold text-ink shadow-[4px_4px_0_0_#1b1c12]",
        className,
      )}
    >
      {label}
    </span>
  );
}

import { Badge, Bot, GitFork, LayoutDashboard, MicVocal } from "lucide-react";
import type { AppSection } from "@/types/navigation";
import { cn } from "@/lib/cn";

const mobileItems = [
  { id: "dashboard", label: "Home", icon: LayoutDashboard },
  { id: "skill-tree", label: "Skills", icon: GitFork },
  { id: "mentor", label: "Coach", icon: Bot },
  { id: "interviews", label: "Prep", icon: MicVocal },
  { id: "badges", label: "Awards", icon: Badge },
] satisfies Array<{ id: AppSection; label: string; icon: typeof LayoutDashboard }>;

type MobileNavProps = {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
};

export function MobileNav({ activeSection, onNavigate }: MobileNavProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex h-[82px] items-center justify-around border-t-[4px] border-ink bg-paper px-2 shadow-hard-top lg:hidden">
      {mobileItems.map((item) => {
        const Icon = item.icon;
        const isActive = item.id === activeSection;

        return (
          <button
            key={item.label}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={cn(
              "flex min-w-14 flex-col items-center justify-center gap-1 rounded-doodle-sm px-2 py-2 font-body text-xs font-extrabold text-ink",
              isActive ? "border-2 border-ink bg-neon -translate-y-2" : "",
            )}
          >
            <Icon aria-hidden size={24} strokeWidth={2.8} />
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

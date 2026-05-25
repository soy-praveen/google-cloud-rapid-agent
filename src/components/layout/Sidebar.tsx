import {
  Badge,
  Bot,
  GitFork,
  LayoutDashboard,
  MicVocal,
  Play,
} from "lucide-react";
import type { UserProfile } from "@/types/dashboard";
import type { AppSection } from "@/types/navigation";
import { DoodleButton } from "@/components/ui/DoodleButton";
import { CoachAvatar } from "@/components/ui/CoachAvatar";
import { cn } from "@/lib/cn";

type SidebarProps = {
  user: UserProfile;
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
};

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "skill-tree", label: "Skill Tree", icon: GitFork },
  { id: "mentor", label: "AI Mentor", icon: Bot },
  { id: "interviews", label: "Interviews", icon: MicVocal },
  { id: "badges", label: "Badges", icon: Badge },
] satisfies Array<{ id: AppSection; label: string; icon: typeof LayoutDashboard }>;

export function Sidebar({ user, activeSection, onNavigate }: SidebarProps) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-80 flex-col border-r-[5px] border-ink bg-paper px-6 py-7 lg:flex">
      <div className="mb-10 flex items-center gap-4">
        <CoachAvatar size="lg" />
        <div>
          <p className="font-display text-2xl font-extrabold leading-none text-neon-dark">
            {user.coachName}
          </p>
          <p className="mt-2 font-body text-sm font-bold text-ink">
            Level {user.level} {user.title}
          </p>
        </div>
      </div>

      <nav aria-label="Primary" className="flex flex-1 flex-col gap-5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activeSection;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={cn(
                "group flex min-h-16 items-center gap-5 rounded-doodle-sm border-[3px] px-5 text-left font-body text-lg font-extrabold text-ink transition-all",
                isActive
                  ? "border-ink bg-neon shadow-hard"
                  : "border-transparent bg-transparent hover:border-ink hover:bg-paper-muted hover:shadow-hard",
              )}
            >
              <Icon
                aria-hidden
                className="shrink-0"
                size={28}
                strokeWidth={isActive ? 3 : 2.7}
              />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="pointer-events-none absolute bottom-36 left-40 hidden opacity-25 xl:block">
        <svg width="94" height="100" viewBox="0 0 94 100" fill="none" aria-hidden>
          <path
            d="M33 6L47 35L80 30L58 54L68 88L38 70L10 88L19 55L2 31L31 36L33 6Z"
            stroke="#1b1c12"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M78 82L88 86M72 94L78 99" stroke="#1b1c12" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>

      <DoodleButton className="w-full justify-center" size="lg">
        <Play aria-hidden size={24} fill="currentColor" strokeWidth={3} />
        Start Daily Mission
      </DoodleButton>
    </aside>
  );
}

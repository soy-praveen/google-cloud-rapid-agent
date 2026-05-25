import { Flame, Star, Trophy } from "lucide-react";
import type { UserProfile } from "@/types/dashboard";
import { CoachAvatar } from "@/components/ui/CoachAvatar";
import { DoodleButton } from "@/components/ui/DoodleButton";

type TopBarProps = {
  user: UserProfile;
};

const numberFormatter = new Intl.NumberFormat("en-US");

export function TopBar({ user }: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 border-b-[5px] border-ink bg-paper/95 backdrop-blur-none lg:fixed lg:left-80 lg:right-0 lg:top-0">
      <div className="flex min-h-[86px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <h1 className="font-display text-3xl font-extrabold text-neon-dark sm:text-4xl">
          SkillSync
        </h1>

        <div className="flex items-center gap-3">
          <div className="hidden items-center overflow-hidden rounded-full border-[3px] border-ink bg-panel-cream shadow-hard sm:flex">
            <span className="flex min-h-12 items-center gap-2 px-5 font-body text-base font-extrabold text-ink">
              <Star aria-hidden className="text-neon-dark" size={24} strokeWidth={3} />
              {numberFormatter.format(user.xp)} XP
            </span>
            <span className="h-8 w-[3px] bg-ink" />
            <span className="flex min-h-12 items-center gap-2 px-5 font-body text-base font-extrabold text-ink">
              <Flame aria-hidden className="text-ember" size={24} strokeWidth={3} />
              {user.streakDays} Day Streak
            </span>
          </div>
          <DoodleButton aria-label="Trophy room" className="hidden h-14 w-14 rounded-full md:inline-flex" variant="icon">
            <Trophy aria-hidden size={25} strokeWidth={3} />
          </DoodleButton>
          <CoachAvatar variant="student" size="md" />
        </div>
      </div>
    </header>
  );
}

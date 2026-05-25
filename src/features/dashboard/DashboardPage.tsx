import { useMemo, useState } from "react";
import { Bot, ChevronUp, MessageSquare, Rocket, Sparkles, Star } from "lucide-react";
import { motion } from "framer-motion";
import { AppShell } from "@/components/layout/AppShell";
import { ActivityTimeline } from "@/components/ui/ActivityTimeline";
import { DoodleButton } from "@/components/ui/DoodleButton";
import { DoodlePanel } from "@/components/ui/DoodlePanel";
import { MissionRow } from "@/components/ui/MissionRow";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { SkillChip } from "@/components/ui/SkillChip";
import { StatusPill } from "@/components/ui/StatusPill";
import { getDashboardSnapshot } from "@/data/dashboardData";
import type { Mission } from "@/types/dashboard";
import type { AppSection } from "@/types/navigation";

const numberFormatter = new Intl.NumberFormat("en-US");

type DashboardPageProps = {
  onNavigate: (section: AppSection) => void;
};

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const dashboard = getDashboardSnapshot();
  const [missions, setMissions] = useState<Mission[]>(() => dashboard.missions);

  const completedMissions = useMemo(
    () => missions.filter((mission) => mission.completed).length,
    [missions],
  );

  const currentXp = useMemo(() => {
    const originalCompletedXp = dashboard.missions
      .filter((mission) => mission.completed)
      .reduce((sum, mission) => sum + mission.xp, 0);
    const activeCompletedXp = missions
      .filter((mission) => mission.completed)
      .reduce((sum, mission) => sum + mission.xp, 0);

    return dashboard.user.xp + activeCompletedXp - originalCompletedXp;
  }, [dashboard.missions, dashboard.user.xp, missions]);

  const toggleMission = (missionId: string) => {
    setMissions((currentMissions) =>
      currentMissions.map((mission) =>
        mission.id === missionId
          ? { ...mission, completed: !mission.completed }
          : mission,
      ),
    );
  };

  return (
    <AppShell
      user={{
        ...dashboard.user,
        xp: currentXp,
      }}
      activeSection="dashboard"
      onNavigate={onNavigate}
    >
      <div className="mx-auto flex w-full max-w-[1540px] flex-col gap-7 px-5 sm:px-8 lg:px-10">
        <section className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <p className="font-body text-lg font-extrabold text-ink">
              Welcome back, {dashboard.user.name}!
            </p>
            <p className="mt-2 max-w-xl font-body text-base leading-7 text-muted-ink sm:text-lg">
              Let's keep building your future, one skill at a time.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, rotate: 1, y: -6 }}
            animate={{ opacity: 1, rotate: -1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="relative w-fit"
          >
            <StatusPill className="min-h-12 bg-panel-white px-5" icon={<Rocket size={22} strokeWidth={3} />}>
              Ready to level up?
            </StatusPill>
            <ChevronUp
              aria-hidden
              className="absolute -right-7 top-8 rotate-[135deg] text-ink"
              size={30}
              strokeWidth={2.7}
            />
          </motion.div>
        </section>

        <div className="grid grid-cols-1 gap-7 xl:grid-cols-12">
          <DoodlePanel className="p-5 sm:p-7 xl:col-span-7 2xl:col-span-8">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
                  Daily Missions
                </h2>
                <p className="mt-2 font-body text-base leading-7 text-muted-ink sm:text-lg">
                  Complete tasks to earn XP and maintain your streak.
                </p>
              </div>
              <StatusPill active className="self-start">
                {completedMissions} / {missions.length} Done
              </StatusPill>
            </div>

            <div className="space-y-5">
              {missions.map((mission, index) => (
                <MissionRow
                  key={mission.id}
                  isFeatured={index === 1}
                  mission={mission}
                  onToggle={toggleMission}
                />
              ))}
            </div>
          </DoodlePanel>

          <DoodlePanel tone="neon" className="relative overflow-hidden p-7 xl:col-span-5 2xl:col-span-4">
            <div className="absolute right-7 top-7 flex gap-1 text-ink">
              <span className="h-5 w-[3px] rotate-12 rounded-full bg-ink" />
              <span className="h-4 w-[3px] -rotate-12 rounded-full bg-ink" />
              <span className="mt-3 h-3 w-[3px] rotate-45 rounded-full bg-ink" />
            </div>
            <h2 className="font-display text-5xl font-extrabold leading-none text-ink">
              Level {dashboard.progress.level}
            </h2>
            <p className="mt-4 font-body text-xl font-extrabold text-ink">
              {dashboard.progress.title}
            </p>

            <div className="mt-8">
              <ProgressBar
                value={currentXp}
                max={dashboard.progress.nextLevelXp}
                fillTone="ink"
                className="[&>div:last-child]:bg-paper"
              />
              <div className="mt-3 flex items-center justify-between font-body text-sm font-extrabold text-ink sm:text-base">
                <span>{numberFormatter.format(currentXp)} XP</span>
                <span>{numberFormatter.format(dashboard.progress.nextLevelXp)} XP</span>
              </div>
            </div>

            <div className="mt-14 h-[3px] w-36 rotate-[-1deg] rounded-full bg-ink" />
            <h3 className="mt-10 font-body text-lg font-extrabold text-ink">
              Top Skills
            </h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {dashboard.progress.topSkills.map((skill) => (
                <SkillChip key={skill.id} label={skill.label} />
              ))}
            </div>
          </DoodlePanel>

          <DoodlePanel className="p-5 sm:p-7 xl:col-span-7 2xl:col-span-8">
            <h2 className="mb-7 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Recent Activity
            </h2>
            <ActivityTimeline items={dashboard.activities} />
          </DoodlePanel>

          <DoodlePanel tone="cream" className="relative overflow-hidden p-7 xl:col-span-5 2xl:col-span-4">
            <div className="absolute right-6 top-5 flex gap-1 opacity-50">
              <span className="h-5 w-[3px] rotate-12 rounded-full bg-outline-olive" />
              <span className="h-4 w-[3px] -rotate-12 rounded-full bg-outline-olive" />
              <span className="mt-3 h-3 w-[3px] rotate-45 rounded-full bg-outline-olive" />
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-doodle-sm border-[3px] border-ink bg-neon">
                <Bot aria-hidden size={24} strokeWidth={3} />
              </span>
              <h2 className="font-display text-3xl font-extrabold text-ink">
                {dashboard.mentorInsight.title}
              </h2>
            </div>
            <p className="mt-5 font-body text-lg leading-8 text-muted-ink">
              {dashboard.mentorInsight.body}
            </p>
            <DoodleButton className="mt-6 w-full sm:w-auto" size="md">
              <MessageSquare aria-hidden size={22} strokeWidth={3} />
              {dashboard.mentorInsight.ctaLabel}
            </DoodleButton>
          </DoodlePanel>
        </div>

        <div className="grid grid-cols-1 gap-5 pb-2 sm:grid-cols-3 xl:hidden">
          <StatusPill icon={<Star aria-hidden size={20} strokeWidth={3} />}>
            {numberFormatter.format(currentXp)} XP
          </StatusPill>
          <StatusPill active icon={<Sparkles aria-hidden size={20} strokeWidth={3} />}>
            Level {dashboard.progress.level}
          </StatusPill>
          <StatusPill>
            {dashboard.user.streakDays} Day Streak
          </StatusPill>
        </div>
      </div>
    </AppShell>
  );
}

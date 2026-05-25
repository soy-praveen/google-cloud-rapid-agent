import type { LucideIcon } from "lucide-react";

export type SkillChip = {
  id: string;
  label: string;
};

export type UserProfile = {
  id: string;
  name: string;
  coachName: string;
  level: number;
  title: string;
  xp: number;
  nextLevelXp: number;
  streakDays: number;
};

export type Mission = {
  id: string;
  title: string;
  xp: number;
  completed: boolean;
  coachNote?: string;
};

export type ActivityItem = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  icon: LucideIcon;
};

export type ProgressStats = {
  level: number;
  title: string;
  currentXp: number;
  nextLevelXp: number;
  topSkills: SkillChip[];
};

export type MentorInsight = {
  title: string;
  body: string;
  ctaLabel: string;
};

export type DashboardSnapshot = {
  user: UserProfile;
  missions: Mission[];
  activities: ActivityItem[];
  progress: ProgressStats;
  mentorInsight: MentorInsight;
};

import type { LucideIcon } from "lucide-react";

export type SkillStatus = "completed" | "active" | "locked";

export type SkillTreeNode = {
  id: string;
  label: string;
  status: SkillStatus;
  progress?: number;
  icon: LucideIcon;
};

export type SkillTreeSnapshot = {
  title: string;
  subtitle: string;
  completedSkills: number;
  totalSkills: number;
  root: SkillTreeNode;
  active: SkillTreeNode;
  locked: SkillTreeNode[];
  coachNote: string;
};

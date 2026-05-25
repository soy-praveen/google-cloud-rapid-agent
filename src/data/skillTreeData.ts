import { Check, Code2, Cpu, Lock, Network } from "lucide-react";
import type { SkillTreeSnapshot } from "@/types/skillTree";

export const skillTreeSnapshot: SkillTreeSnapshot = {
  title: "Software Engineering",
  subtitle: "Level up your stack. Unlock new paths.",
  completedSkills: 12,
  totalSkills: 45,
  coachNote: "You're 50% there!",
  root: {
    id: "cs-basics",
    label: "CS Basics",
    status: "completed",
    progress: 100,
    icon: Check,
  },
  active: {
    id: "web-dev",
    label: "Web Dev",
    status: "active",
    progress: 50,
    icon: Code2,
  },
  locked: [
    {
      id: "react-basics",
      label: "React Basics",
      status: "locked",
      progress: 0,
      icon: Lock,
    },
    {
      id: "system-design",
      label: "System Design",
      status: "locked",
      progress: 0,
      icon: Network,
    },
    {
      id: "algo-mastery",
      label: "Algo Mastery",
      status: "locked",
      progress: 0,
      icon: Cpu,
    },
  ],
};

export function getSkillTreeSnapshot() {
  return skillTreeSnapshot;
}

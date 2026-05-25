import { BadgeCheck, Bot, MessageSquare } from "lucide-react";
import type { DashboardSnapshot } from "@/types/dashboard";

export const dashboardSnapshot: DashboardSnapshot = {
  user: {
    id: "user_alex",
    name: "Alex",
    coachName: "Coach Spark",
    level: 12,
    title: "Pathweaver",
    xp: 5420,
    nextLevelXp: 6000,
    streakDays: 14,
  },
  progress: {
    level: 12,
    title: "Pathweaver",
    currentXp: 5420,
    nextLevelXp: 6000,
    topSkills: [
      { id: "react", label: "React.js" },
      { id: "ui-design", label: "UI Design" },
      { id: "python", label: "Python" },
    ],
  },
  missions: [
    {
      id: "resume",
      title: "Update Resume in Skill Tree",
      xp: 50,
      completed: true,
    },
    {
      id: "internship",
      title: "Apply to 1 Internship",
      xp: 100,
      completed: false,
      coachNote: 'Coach Spark says: "You have 3 matches waiting!"',
    },
    {
      id: "mock-interview",
      title: "Complete Mock Interview (5 mins)",
      xp: 75,
      completed: false,
    },
  ],
  activities: [
    {
      id: "code-ninja",
      title: "Earned 'Code Ninja' Badge",
      description:
        "Completed the advanced algorithms module with a perfect score.",
      timestamp: "2 hours ago",
      icon: BadgeCheck,
    },
    {
      id: "mentor-session",
      title: "AI Mentor Session",
      description: "Discussed interview strategies for frontend roles.",
      timestamp: "Yesterday",
      icon: MessageSquare,
    },
  ],
  mentorInsight: {
    title: "AI Mentor Insight",
    body:
      "You're on fire! Consistency is your superpower. Keep that streak alive to unlock rare badges and new paths.",
    ctaLabel: "Chat with Coach Spark",
  },
};

export function getDashboardSnapshot() {
  return dashboardSnapshot;
}

export const mentorIcon = Bot;

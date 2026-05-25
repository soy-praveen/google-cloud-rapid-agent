import type { LucideIcon } from "lucide-react";
import { Badge, Bot } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { DoodleButton } from "@/components/ui/DoodleButton";
import { DoodlePanel } from "@/components/ui/DoodlePanel";
import { getDashboardSnapshot } from "@/data/dashboardData";
import type { AppSection } from "@/types/navigation";

const placeholderCopy: Record<
  Exclude<AppSection, "dashboard" | "skill-tree" | "interviews">,
  { title: string; body: string; icon: LucideIcon }
> = {
  mentor: {
    title: "AI Mentor",
    body: "Coach Spark's mentor workspace is queued for the next build phase.",
    icon: Bot,
  },
  badges: {
    title: "Badges",
    body: "Achievements and shareable badge cards are ready to become their own view.",
    icon: Badge,
  },
};

type PlaceholderPageProps = {
  section: Exclude<AppSection, "dashboard" | "skill-tree" | "interviews">;
  onNavigate: (section: AppSection) => void;
};

export function PlaceholderPage({ section, onNavigate }: PlaceholderPageProps) {
  const dashboard = getDashboardSnapshot();
  const copy = placeholderCopy[section];
  const Icon = copy.icon;

  return (
    <AppShell
      activeSection={section}
      onNavigate={onNavigate}
      user={dashboard.user}
    >
      <div className="mx-auto flex min-h-[calc(100vh-160px)] w-full max-w-4xl items-center px-5 sm:px-8 lg:px-10">
        <DoodlePanel className="w-full p-8 text-center sm:p-12">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-[4px] border-ink bg-neon shadow-hard">
            <Icon aria-hidden size={38} strokeWidth={3} />
          </span>
          <h1 className="mt-8 font-display text-5xl font-extrabold text-ink">
            {copy.title}
          </h1>
          <p className="mx-auto mt-4 max-w-xl font-body text-lg leading-8 text-muted-ink">
            {copy.body}
          </p>
          <DoodleButton
            className="mt-8"
            onClick={() => onNavigate("dashboard")}
          >
            Back to Dashboard
          </DoodleButton>
        </DoodlePanel>
      </div>
    </AppShell>
  );
}

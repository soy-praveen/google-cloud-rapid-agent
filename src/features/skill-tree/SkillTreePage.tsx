import { useMemo, useState } from "react";
import { Star } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { DoodlePanel } from "@/components/ui/DoodlePanel";
import { StatusPill } from "@/components/ui/StatusPill";
import { getDashboardSnapshot } from "@/data/dashboardData";
import { getSkillTreeSnapshot } from "@/data/skillTreeData";
import { SkillTreeCanvas } from "@/features/skill-tree/SkillTreeCanvas";
import type { AppSection } from "@/types/navigation";

type SkillTreePageProps = {
  onNavigate: (section: AppSection) => void;
};

export function SkillTreePage({ onNavigate }: SkillTreePageProps) {
  const dashboard = getDashboardSnapshot();
  const skillTree = getSkillTreeSnapshot();
  const [selectedNodeId, setSelectedNodeId] = useState(skillTree.active.id);

  const selectedNode = useMemo(() => {
    const nodes = [skillTree.root, skillTree.active, ...skillTree.locked];
    return nodes.find((node) => node.id === selectedNodeId) ?? skillTree.active;
  }, [selectedNodeId, skillTree]);

  return (
    <AppShell
      activeSection="skill-tree"
      onNavigate={onNavigate}
      user={dashboard.user}
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <DoodlePanel className="p-5 sm:p-8 lg:p-10">
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div>
              <h1 className="font-body text-2xl font-extrabold text-ink">
                {skillTree.title}
              </h1>
              <p className="mt-3 font-body text-lg leading-8 text-muted-ink">
                {skillTree.subtitle}
              </p>
            </div>
            <StatusPill icon={<Star aria-hidden size={22} strokeWidth={3} />}>
              {skillTree.completedSkills} / {skillTree.totalSkills} Skills
            </StatusPill>
          </div>

          <SkillTreeCanvas
            active={skillTree.active}
            coachNote={skillTree.coachNote}
            locked={skillTree.locked}
            onSelectNode={setSelectedNodeId}
            root={skillTree.root}
            selectedNodeId={selectedNodeId}
          />

          <div className="mt-6 rounded-doodle-sm border-[3px] border-ink bg-paper-dim p-4 shadow-hard md:hidden">
            <p className="font-body text-sm font-extrabold uppercase tracking-[0.08em] text-neon-dark">
              Selected Path
            </p>
            <p className="mt-2 font-display text-2xl font-extrabold text-ink">
              {selectedNode.label}
            </p>
            <p className="mt-1 font-body text-sm font-bold text-muted-ink">
              {selectedNode.status === "locked"
                ? "Locked until prerequisite missions are complete."
                : `${selectedNode.progress ?? 0}% complete`}
            </p>
          </div>
        </DoodlePanel>
      </div>
    </AppShell>
  );
}

import { ArrowUpRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { SkillTreeNode as SkillTreeNodeType } from "@/types/skillTree";
import { SkillTreeNode } from "@/features/skill-tree/SkillTreeNode";

type SkillTreeCanvasProps = {
  root: SkillTreeNodeType;
  active: SkillTreeNodeType;
  locked: SkillTreeNodeType[];
  coachNote: string;
  selectedNodeId: string;
  onSelectNode: (nodeId: string) => void;
};

export function SkillTreeCanvas({
  root,
  active,
  locked,
  coachNote,
  selectedNodeId,
  onSelectNode,
}: SkillTreeCanvasProps) {
  return (
    <>
    <div className="relative hidden min-h-[720px] overflow-hidden rounded-doodle-lg bg-panel-white md:block">
      <svg
        aria-hidden
        className="absolute left-1/2 top-[178px] h-[400px] w-[720px] max-w-[calc(100%-2rem)] -translate-x-1/2 overflow-visible"
        viewBox="0 0 720 400"
        fill="none"
      >
        <path d="M360 0V96" stroke="#1b1c12" strokeWidth="6" strokeLinecap="round" />
        <path d="M360 248V382" stroke="#1b1c12" strokeWidth="6" strokeLinecap="round" strokeDasharray="14 14" />
        <path d="M360 190L120 352" stroke="#1b1c12" strokeWidth="6" strokeLinecap="round" />
        <path d="M360 190L600 352" stroke="#1b1c12" strokeWidth="6" strokeLinecap="round" />
      </svg>

      <div className="absolute left-1/2 top-[88px] -translate-x-1/2">
        <SkillTreeNode
          node={root}
          onSelect={onSelectNode}
          selected={selectedNodeId === root.id}
        />
      </div>

      <div className="absolute left-1/2 top-[300px] -translate-x-1/2">
        <SkillTreeNode
          node={active}
          onSelect={onSelectNode}
          selected={selectedNodeId === active.id}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, x: -6 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute left-[calc(50%+88px)] top-[365px] flex items-center gap-2 font-display text-lg font-bold text-muted-ink"
      >
        <ArrowUpRight aria-hidden className="text-neon-dark" size={40} strokeWidth={3} />
        {coachNote}
      </motion.div>

      <div className="absolute bottom-12 left-1/2 grid w-full max-w-[760px] -translate-x-1/2 grid-cols-3 gap-7 px-8">
        {locked.map((node) => (
          <SkillTreeNode
            key={node.id}
            node={node}
            onSelect={onSelectNode}
            selected={selectedNodeId === node.id}
            size="sm"
          />
        ))}
      </div>

      <div className="pointer-events-none absolute right-10 top-12 hidden opacity-20 lg:block">
        <Star size={86} strokeWidth={1.6} />
      </div>
    </div>
    <div className="space-y-5 rounded-doodle-lg bg-panel-white py-5 md:hidden">
      <div className="flex justify-center">
        <SkillTreeNode
          node={root}
          onSelect={onSelectNode}
          selected={selectedNodeId === root.id}
          size="sm"
        />
      </div>
      <div className="mx-auto h-10 w-[4px] rounded-full bg-ink" />
      <div className="flex justify-center">
        <SkillTreeNode
          node={active}
          onSelect={onSelectNode}
          selected={selectedNodeId === active.id}
          size="sm"
        />
      </div>
      <div className="mx-auto flex w-fit items-center gap-2 font-display text-base font-bold text-muted-ink">
        <ArrowUpRight aria-hidden className="text-neon-dark" size={32} strokeWidth={3} />
        {coachNote}
      </div>
      <div className="mx-auto h-8 w-[4px] rounded-full bg-ink [background-image:linear-gradient(#1b1c12_50%,transparent_0)] [background-size:4px_16px]" />
      <div className="grid grid-cols-1 gap-5 px-8">
        {locked.map((node) => (
          <SkillTreeNode
            key={node.id}
            node={node}
            onSelect={onSelectNode}
            selected={selectedNodeId === node.id}
            size="sm"
          />
        ))}
      </div>
    </div>
    </>
  );
}

import { Gauge, ListChecks } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { InterviewSnapshot } from "@/types/interview";

type FeedbackPanelProps = {
  feedback: InterviewSnapshot["feedback"];
};

export function FeedbackPanel({ feedback }: FeedbackPanelProps) {
  return (
    <section className="relative rounded-doodle border-[3px] border-ink bg-panel-cream p-6 shadow-hard-lg">
      <div className="absolute -right-2 -top-2 text-neon">
        <ListChecks size={46} strokeWidth={3} />
      </div>
      <div className="mb-6 flex items-center gap-3">
        <Gauge aria-hidden size={30} strokeWidth={3} />
        <h2 className="font-display text-3xl font-extrabold text-ink">
          {feedback.title}
        </h2>
      </div>
      <div className="space-y-7">
        {feedback.metrics.map((metric) => (
          <ProgressBar
            key={metric.id}
            label={metric.label}
            max={100}
            showPercentage
            value={metric.value}
          />
        ))}
      </div>
      <p className="mt-5 font-body text-base font-semibold leading-7 text-muted-ink">
        {feedback.note}
      </p>
    </section>
  );
}

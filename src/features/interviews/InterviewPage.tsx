import { useMemo, useState } from "react";
import { Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { DoodleButton } from "@/components/ui/DoodleButton";
import { getDashboardSnapshot } from "@/data/dashboardData";
import { getInterviewSnapshot } from "@/data/interviewData";
import { FeedbackPanel } from "@/features/interviews/FeedbackPanel";
import { InterviewChat } from "@/features/interviews/InterviewChat";
import { VideoMock } from "@/features/interviews/VideoMock";
import type { AppSection } from "@/types/navigation";
import type { ChatMessage } from "@/types/interview";

type InterviewPageProps = {
  onNavigate: (section: AppSection) => void;
};

export function InterviewPage({ onNavigate }: InterviewPageProps) {
  const dashboard = getDashboardSnapshot();
  const interview = getInterviewSnapshot();
  const [messages, setMessages] = useState<ChatMessage[]>(() => interview.messages);
  const [draft, setDraft] = useState("");
  const [prepStarted, setPrepStarted] = useState(false);

  const ctaLabel = prepStarted ? "Prep Started" : interview.ctaLabel;

  const canSend = useMemo(() => draft.trim().length > 0, [draft]);

  const sendReply = () => {
    const body = draft.trim();
    if (!body) {
      return;
    }

    setMessages((current) => [
      ...current,
      {
        id: `student-${Date.now()}`,
        sender: "student",
        body,
      },
    ]);
    setDraft("");
  };

  return (
    <AppShell
      activeSection="interviews"
      onNavigate={onNavigate}
      user={dashboard.user}
    >
      <div className="mx-auto flex w-full max-w-[1540px] flex-col gap-7 px-5 sm:px-8 lg:px-10">
        <section className="flex flex-col gap-3">
          <h1 className="font-body text-2xl font-extrabold text-ink">
            {interview.title}
          </h1>
          <p className="max-w-3xl font-body text-lg leading-8 text-muted-ink">
            {interview.subtitle}
          </p>
        </section>

        <div className="grid grid-cols-1 gap-7 xl:grid-cols-[minmax(360px,0.85fr)_minmax(520px,1.15fr)]">
          <InterviewChat
            coachName={interview.coachName}
            draft={draft}
            messages={messages}
            onDraftChange={setDraft}
            onSend={sendReply}
            replyPlaceholder={interview.replyPlaceholder}
          />

          <div className="flex flex-col gap-7">
            <VideoMock recording={interview.recording || prepStarted} />
            <FeedbackPanel feedback={interview.feedback} />
            <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 font-body text-base font-extrabold text-neon-dark">
                <Sparkles aria-hidden size={22} strokeWidth={3} />
                {canSend
                  ? "Your answer is ready to send."
                  : "Coach Spark is listening for your next move."}
              </div>
              <DoodleButton
                className="sm:min-w-56"
                onClick={() => setPrepStarted(true)}
                variant={prepStarted ? "neutral" : "primary"}
              >
                <Play aria-hidden size={22} fill="currentColor" strokeWidth={3} />
                {ctaLabel}
              </DoodleButton>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

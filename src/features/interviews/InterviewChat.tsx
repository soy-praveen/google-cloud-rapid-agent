import { Bot, Send, UserRound } from "lucide-react";
import { DoodleButton } from "@/components/ui/DoodleButton";
import type { ChatMessage } from "@/types/interview";
import { cn } from "@/lib/cn";

type InterviewChatProps = {
  coachName: string;
  messages: ChatMessage[];
  replyPlaceholder: string;
  draft: string;
  onDraftChange: (value: string) => void;
  onSend: () => void;
};

export function InterviewChat({
  coachName,
  messages,
  replyPlaceholder,
  draft,
  onDraftChange,
  onSend,
}: InterviewChatProps) {
  return (
    <section className="flex min-h-[690px] flex-col overflow-hidden rounded-doodle border-[3px] border-ink bg-paper shadow-hard-lg">
      <header className="flex min-h-20 items-center gap-4 border-b-[3px] border-ink bg-paper-muted px-6">
        <Bot aria-hidden className="text-neon-dark" size={30} strokeWidth={3} />
        <h2 className="font-display text-3xl font-extrabold text-ink">
          {coachName}
        </h2>
      </header>

      <div className="flex-1 space-y-7 overflow-y-auto px-5 py-6">
        {messages.map((message) => {
          const isCoach = message.sender === "coach";

          return (
            <article
              key={message.id}
              className={cn(
                "flex items-start gap-3",
                isCoach ? "justify-start" : "justify-end",
              )}
            >
              {isCoach ? (
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-neon shadow-hard">
                  <Bot aria-hidden size={21} strokeWidth={3} />
                </span>
              ) : null}
              <div
                className={cn(
                  "max-w-[76%] rounded-doodle border-[3px] border-ink px-5 py-4 font-body text-base font-semibold leading-7 shadow-hard",
                  message.emphasis
                    ? "bg-neon text-ink"
                    : isCoach
                      ? "bg-panel-cream"
                      : "bg-panel-white",
                )}
              >
                {message.body}
              </div>
              {!isCoach ? (
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-panel-cream">
                  <UserRound aria-hidden size={21} strokeWidth={3} />
                </span>
              ) : null}
            </article>
          );
        })}
      </div>

      <form
        className="flex items-end gap-3 border-t-[3px] border-ink bg-paper px-5 py-4"
        onSubmit={(event) => {
          event.preventDefault();
          onSend();
        }}
      >
        <label className="relative flex-1">
          <span className="absolute -top-3 left-4 bg-paper px-2 font-body text-sm font-bold text-muted-ink">
            Reply
          </span>
          <textarea
            className="h-16 w-full resize-none rounded-doodle-sm border-[3px] border-ink bg-panel-white px-4 py-4 font-body text-base font-semibold text-ink outline-none focus:ring-4 focus:ring-neon/35"
            placeholder={replyPlaceholder}
            value={draft}
            onChange={(event) => onDraftChange(event.target.value)}
          />
        </label>
        <DoodleButton
          aria-label="Send reply"
          className="h-16 w-16"
          type="submit"
          variant="primary"
        >
          <Send aria-hidden size={26} strokeWidth={3} />
        </DoodleButton>
      </form>
    </section>
  );
}

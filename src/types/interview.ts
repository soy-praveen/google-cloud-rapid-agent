export type ChatMessage = {
  id: string;
  sender: "coach" | "student";
  body: string;
  emphasis?: boolean;
};

export type FeedbackMetric = {
  id: string;
  label: string;
  value: number;
};

export type InterviewSnapshot = {
  title: string;
  subtitle: string;
  coachName: string;
  recording: boolean;
  replyPlaceholder: string;
  ctaLabel: string;
  messages: ChatMessage[];
  feedback: {
    title: string;
    metrics: FeedbackMetric[];
    note: string;
  };
};
